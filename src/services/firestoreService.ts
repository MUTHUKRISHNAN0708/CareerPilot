import { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  DocumentData,
  DocumentReference,
  DocumentSnapshot,
  getDoc,
  getDocFromCache,
  getDocFromServer,
  getDocs,
  getDocsFromCache,
  limit,
  orderBy,
  Query,
  query,
  QuerySnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  BLUEPRINT_LIMITS,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  ensureFirestoreOnline,
  handleFirestoreError,
  isTransientOfflineError,
  markFirestoreNetworkNeedsReconnect,
  OperationType,
} from '../firebase';
import { SAMPLE_CAREER_DOMAINS } from '../data/sampleData';
import {
  AdminDomainSummary,
  AssessmentAttemptHistoryEntry,
  AssessmentAttemptRecord,
  LearningActivity,
  LearningStatus,
  PracticeProgressRecord,
  SkillLevel,
  StudentProfile,
  TopicAssessmentSubmissionResult,
  TopicProgressRecord,
} from '../types/careerpilot';
import {
  buildAttemptHistoryDocId,
  getTopicAssessmentId,
  parseAttemptHistoryDocId,
  TOPIC_ASSESSMENT_PASS_PERCENT,
} from './assessmentEngine';
import { normalizeDomainId } from '../utils/learningPlan';

function sanitizeString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function sanitizeId(value: string, fallback: string): string {
  const trimmed = value.trim().slice(0, BLUEPRINT_LIMITS.MAX_ENTITY_ID_LEN);
  return BLUEPRINT_LIMITS.VALID_ID_REGEX.test(trimmed) ? trimmed : fallback;
}

function sanitizeUsername(value: string, fallbackUid: string): string {
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_.-]/g, '')
    .slice(0, BLUEPRINT_LIMITS.MAX_USERNAME_LEN);
  if (cleaned.length >= BLUEPRINT_LIMITS.MIN_USERNAME_LEN) {
    return cleaned;
  }
  return `learner_${fallbackUid.slice(0, 8)}`;
}

function sanitizeSkillLevel(value?: string): SkillLevel {
  if (value === 'Beginner' || value === 'Intermediate' || value === 'Advanced') {
    return value;
  }
  return 'Beginner';
}

function clampDailyHours(hours?: number): number {
  const numeric = typeof hours === 'number' && Number.isFinite(hours) ? hours : 1.5;
  return Math.min(
    BLUEPRINT_LIMITS.MAX_DAILY_HOURS,
    Math.max(BLUEPRINT_LIMITS.MIN_DAILY_HOURS, Math.round(numeric * 2) / 2)
  );
}

function sanitizeStringArray(values: string[], maxItems: number, maxItemLen: number): string[] {
  return values
    .map((v) => v.trim().slice(0, maxItemLen))
    .filter((v) => v.length > 0)
    .slice(0, maxItems);
}

export interface FullRegistrationPayload {
  fullName: string;
  username: string;
  email: string;
  academicBackground: string;
  institution?: string;
  graduationYear: string;
  activeDomainId: string;
  currentSkillLevel: SkillLevel;
  dailyLearningHours?: number;
  preferredLearningMethod: string;
  learningGoals: string;
}

export interface PersistedUserState {
  profile: StudentProfile;
  syncedFromServer: boolean;
  offlineDetected: boolean;
  topicStatuses: Record<string, LearningStatus>;
  topicProgressMap: Record<string, TopicProgressRecord>;
  projectMilestones: Record<string, { completedMilestoneIds: string[]; status: LearningStatus }>;
  bookmarkedResourceIds: string[];
  completedPracticeIds: string[];
  practiceProgressMap: Record<string, PracticeProgressRecord>;
  assessmentResults: Record<string, AssessmentAttemptRecord>;
  assessmentAttemptHistory: Record<string, AssessmentAttemptHistoryEntry[]>;
  checkedPlanIds: string[];
  recentActivities: LearningActivity[];
}

function mapDocToProfile(user: User, data: Record<string, unknown>): StudentProfile {
  const dailyHours = clampDailyHours(
    typeof data.dailyLearningHours === 'number' ? data.dailyLearningHours : 1.5
  );
  const weeklyHours =
    typeof data.weeklyStudyTargetHours === 'number'
      ? data.weeklyStudyTargetHours
      : Number((dailyHours * 7).toFixed(1));

  return {
    id: user.uid,
    fullName: String(data.fullName ?? user.displayName ?? 'Student Learner'),
    username: String(
      data.username ?? sanitizeUsername(user.email?.split('@')[0] ?? 'learner', user.uid)
    ),
    email: String(data.email ?? user.email ?? ''),
    institution: String(data.institution ?? ''),
    academicBackground: String(data.academicBackground ?? 'Undergraduate Student'),
    graduationYear: String(data.graduationYear ?? '2027'),
    currentYear: String(data.currentYear ?? data.graduationYear ?? 'Active Learner'),
    activeDomainId: normalizeDomainId(String(data.activeDomainId ?? 'full-stack-web')),
    currentSkillLevel: sanitizeSkillLevel(
      typeof data.currentSkillLevel === 'string' ? data.currentSkillLevel : 'Beginner'
    ),
    dailyLearningHours: dailyHours,
    weeklyStudyTargetHours: weeklyHours,
    preferredLearningMethod: String(data.preferredLearningMethod ?? 'Mixed Structured Plan'),
    learningGoals: String(data.learningGoals ?? ''),
    avatarUrl: user.photoURL ?? '/src/assets/images/avatar_student_sample_1796925627616.jpg',
    interests: Array.isArray(data.interests) ? data.interests.map(String) : ['Structured Roadmaps'],
    joinedLabel: 'Cloud Account · Synced',
  };
}

export async function createUserProfileFromRegistration(
  user: User,
  payload: FullRegistrationPayload
): Promise<StudentProfile> {
  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);

  const safeName =
    sanitizeString(payload.fullName, BLUEPRINT_LIMITS.MAX_FULL_NAME_LEN) || 'Student Learner';
  const safeUsername = sanitizeUsername(payload.username, user.uid);
  const safeEmail =
    sanitizeString(payload.email || user.email || '', BLUEPRINT_LIMITS.MAX_EMAIL_LEN) ||
    'student@example.edu';
  const safeInstitution = sanitizeString(
    payload.institution ?? '',
    BLUEPRINT_LIMITS.MAX_INSTITUTION_LEN
  );
  const safeBackground =
    sanitizeString(payload.academicBackground, BLUEPRINT_LIMITS.MAX_ACADEMIC_BG_LEN) ||
    'Undergraduate Student';
  const safeGradYear =
    sanitizeString(payload.graduationYear, BLUEPRINT_LIMITS.MAX_GRADUATION_YEAR_LEN) || '2027';
  const safeDomainId = sanitizeId(normalizeDomainId(payload.activeDomainId), 'full-stack-web');
  const safeSkill = sanitizeSkillLevel(payload.currentSkillLevel);
  const safeDailyHours = clampDailyHours(payload.dailyLearningHours);
  const safeWeeklyHours = Math.min(
    BLUEPRINT_LIMITS.MAX_WEEKLY_HOURS,
    Math.max(BLUEPRINT_LIMITS.MIN_WEEKLY_HOURS, Number((safeDailyHours * 7).toFixed(1)))
  );
  const safeMethod =
    sanitizeString(payload.preferredLearningMethod, BLUEPRINT_LIMITS.MAX_LEARNING_METHOD_LEN) ||
    'Mixed Structured Plan';
  const safeGoals = sanitizeString(payload.learningGoals, BLUEPRINT_LIMITS.MAX_LEARNING_GOALS_LEN);

  const docData = {
    uid: user.uid,
    fullName: safeName,
    username: safeUsername,
    email: safeEmail,
    institution: safeInstitution,
    academicBackground: safeBackground,
    graduationYear: safeGradYear,
    currentYear: safeGradYear,
    activeDomainId: safeDomainId,
    currentSkillLevel: safeSkill,
    dailyLearningHours: safeDailyHours,
    weeklyStudyTargetHours: safeWeeklyHours,
    preferredLearningMethod: safeMethod,
    learningGoals: safeGoals,
    interests: [safeMethod, `${safeSkill} Track`],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(userRef, docData);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, userPath);
  }

  const prefsPath = `users/${user.uid}/learningPreferences/default`;
  try {
    await setDoc(doc(db, 'users', user.uid, 'learningPreferences', 'default'), {
      uid: user.uid,
      bookmarkedResourceIds: [],
      completedPracticeIds: [],
      checkedPlanIds: [],
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, prefsPath);
  }

  const matchedDomainTitle =
    SAMPLE_CAREER_DOMAINS.find((d) => d.id === safeDomainId)?.title ?? safeDomainId;

  await saveRoadmapAssignment(
    user.uid,
    safeDomainId,
    matchedDomainTitle,
    safeSkill,
    safeDailyHours
  );

  return {
    id: user.uid,
    fullName: safeName,
    username: safeUsername,
    email: safeEmail,
    institution: safeInstitution,
    academicBackground: safeBackground,
    graduationYear: safeGradYear,
    currentYear: safeGradYear,
    activeDomainId: safeDomainId,
    currentSkillLevel: safeSkill,
    dailyLearningHours: safeDailyHours,
    weeklyStudyTargetHours: safeWeeklyHours,
    preferredLearningMethod: safeMethod,
    learningGoals: safeGoals,
    avatarUrl: user.photoURL ?? '/src/assets/images/avatar_student_sample_1796925627616.jpg',
    interests: docData.interests,
    joinedLabel: 'Cloud Account · Synced',
  };
}

function assertActiveAuthSession(
  expectedUid: string,
  operationType: OperationType,
  path: string
): User {
  const currentUser = auth.currentUser;
  if (!currentUser || currentUser.uid !== expectedUid) {
    handleFirestoreError(
      new Error('Missing active authenticated session for Firestore operation.'),
      operationType,
      path
    );
  }
  return currentUser;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isBrowserOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

async function readUserDocResilient(
  userRef: DocumentReference<DocumentData>,
  userPath: string
): Promise<{
  snap: DocumentSnapshot<DocumentData>;
  fromCache: boolean;
  offlineFallback: boolean;
}> {
  if (isBrowserOffline()) {
    try {
      const cachedSnap = await getDocFromCache(userRef);
      if (cachedSnap.exists()) {
        return { snap: cachedSnap, fromCache: true, offlineFallback: true };
      }
    } catch {
      // Cache miss while offline
    }
    handleFirestoreError(
      new Error('Failed to get document because the client is offline.'),
      OperationType.GET,
      userPath
    );
  }

  let lastOfflineError: unknown = null;
  let cachedCandidate: DocumentSnapshot<DocumentData> | null = null;
  const retryDelaysMs = [450, 900];

  for (let attempt = 0; attempt <= retryDelaysMs.length; attempt += 1) {
    try {
      const snap = await getDoc(userRef);
      if (snap.exists() && !snap.metadata.fromCache) {
        return { snap, fromCache: false, offlineFallback: false };
      }

      if (snap.exists()) {
        cachedCandidate = snap;
      }

      // If getDoc returned from local cache (exists or cache miss), verify with server once online
      if (snap.metadata.fromCache) {
        if (isBrowserOffline()) {
          lastOfflineError = new Error('Failed to get document because the client is offline.');
          break;
        }
        const serverSnap = await getDocFromServer(userRef);
        return { snap: serverSnap, fromCache: false, offlineFallback: false };
      }

      return { snap, fromCache: false, offlineFallback: false };
    } catch (error) {
      if (!isTransientOfflineError(error)) {
        handleFirestoreError(error, OperationType.GET, userPath);
      }
      lastOfflineError = error;
      markFirestoreNetworkNeedsReconnect();

      if (isBrowserOffline()) {
        break;
      }

      if (attempt < retryDelaysMs.length) {
        await ensureFirestoreOnline(true);
        await sleep(retryDelaysMs[attempt]);
      }
    }
  }

  if (cachedCandidate && cachedCandidate.exists()) {
    return { snap: cachedCandidate, fromCache: true, offlineFallback: true };
  }

  try {
    const cachedSnap = await getDocFromCache(userRef);
    if (cachedSnap.exists()) {
      return { snap: cachedSnap, fromCache: true, offlineFallback: true };
    }
  } catch {
    // No cached profile document available
  }

  handleFirestoreError(
    lastOfflineError ?? new Error('Failed to get document because the client is offline.'),
    OperationType.GET,
    userPath
  );
}

export async function fetchOrCreateUserProfile(
  user: User,
  registrationDefaults?: {
    academicBackground?: string;
    activeDomainId?: string;
  }
): Promise<{ profile: StudentProfile; syncedFromServer: boolean; offlineDetected: boolean }> {
  const userPath = `users/${user.uid}`;
  assertActiveAuthSession(user.uid, OperationType.GET, userPath);

  const userRef = doc(db, 'users', user.uid);

  try {
    await user.getIdToken();
  } catch (tokenError) {
    if (!isTransientOfflineError(tokenError)) {
      handleFirestoreError(tokenError, OperationType.GET, userPath);
    }
    try {
      const cachedSnap = await getDocFromCache(userRef);
      if (cachedSnap.exists()) {
        return {
          profile: mapDocToProfile(user, cachedSnap.data() as Record<string, unknown>),
          syncedFromServer: false,
          offlineDetected: true,
        };
      }
    } catch {
      // Fall through to report offline token/connection error cleanly
    }
    handleFirestoreError(tokenError, OperationType.GET, userPath);
  }

  assertActiveAuthSession(user.uid, OperationType.GET, userPath);

  const { snap, fromCache, offlineFallback } = await readUserDocResilient(userRef, userPath);

  if (snap.exists()) {
    return {
      profile: mapDocToProfile(user, snap.data() as Record<string, unknown>),
      syncedFromServer: !fromCache && !offlineFallback,
      offlineDetected: offlineFallback || isBrowserOffline(),
    };
  }

  // Only reached when server explicitly confirmed users/{uid} does not exist
  const createdProfile = await createUserProfileFromRegistration(user, {
    fullName: user.displayName || user.email?.split('@')[0] || 'Student Learner',
    username: sanitizeUsername(user.email?.split('@')[0] ?? 'learner', user.uid),
    email: user.email || 'student@example.edu',
    academicBackground: registrationDefaults?.academicBackground ?? 'Undergraduate / Fresher',
    institution: '',
    graduationYear: '2027',
    activeDomainId: registrationDefaults?.activeDomainId ?? 'full-stack-web',
    currentSkillLevel: 'Beginner',
    dailyLearningHours: 1.5,
    preferredLearningMethod: 'Mixed Structured Plan',
    learningGoals: '',
  });

  return {
    profile: createdProfile,
    syncedFromServer: true,
    offlineDetected: false,
  };
}

export async function updateUserProfileDoc(
  uid: string,
  patch: Partial<
    Pick<
      StudentProfile,
      | 'fullName'
      | 'username'
      | 'institution'
      | 'academicBackground'
      | 'graduationYear'
      | 'currentYear'
      | 'activeDomainId'
      | 'currentSkillLevel'
      | 'dailyLearningHours'
      | 'weeklyStudyTargetHours'
      | 'preferredLearningMethod'
      | 'learningGoals'
      | 'interests'
    >
  >
): Promise<void> {
  const userPath = `users/${uid}`;
  assertActiveAuthSession(uid, OperationType.UPDATE, userPath);
  const updatePayload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (patch.fullName !== undefined) {
    const cleaned = sanitizeString(patch.fullName, BLUEPRINT_LIMITS.MAX_FULL_NAME_LEN);
    if (cleaned.length >= 1) updatePayload.fullName = cleaned;
  }
  if (patch.username !== undefined) {
    updatePayload.username = sanitizeUsername(patch.username, uid);
  }
  if (patch.institution !== undefined) {
    updatePayload.institution = sanitizeString(patch.institution, BLUEPRINT_LIMITS.MAX_INSTITUTION_LEN);
  }
  if (patch.academicBackground !== undefined) {
    updatePayload.academicBackground = sanitizeString(
      patch.academicBackground,
      BLUEPRINT_LIMITS.MAX_ACADEMIC_BG_LEN
    );
  }
  if (patch.graduationYear !== undefined) {
    updatePayload.graduationYear = sanitizeString(
      patch.graduationYear,
      BLUEPRINT_LIMITS.MAX_GRADUATION_YEAR_LEN
    );
  }
  if (patch.currentYear !== undefined) {
    updatePayload.currentYear = sanitizeString(patch.currentYear, BLUEPRINT_LIMITS.MAX_CURRENT_YEAR_LEN);
  }
  if (patch.activeDomainId !== undefined) {
    updatePayload.activeDomainId = sanitizeId(patch.activeDomainId, 'full-stack-web');
  }
  if (patch.currentSkillLevel !== undefined) {
    updatePayload.currentSkillLevel = sanitizeSkillLevel(patch.currentSkillLevel);
  }
  if (patch.dailyLearningHours !== undefined) {
    updatePayload.dailyLearningHours = clampDailyHours(patch.dailyLearningHours);
  }
  if (patch.weeklyStudyTargetHours !== undefined) {
    const clamped = Math.min(
      BLUEPRINT_LIMITS.MAX_WEEKLY_HOURS,
      Math.max(BLUEPRINT_LIMITS.MIN_WEEKLY_HOURS, Math.round(patch.weeklyStudyTargetHours))
    );
    updatePayload.weeklyStudyTargetHours = clamped;
  }
  if (patch.preferredLearningMethod !== undefined) {
    updatePayload.preferredLearningMethod = sanitizeString(
      patch.preferredLearningMethod,
      BLUEPRINT_LIMITS.MAX_LEARNING_METHOD_LEN
    );
  }
  if (patch.learningGoals !== undefined) {
    updatePayload.learningGoals = sanitizeString(
      patch.learningGoals,
      BLUEPRINT_LIMITS.MAX_LEARNING_GOALS_LEN
    );
  }
  if (patch.interests !== undefined) {
    updatePayload.interests = sanitizeStringArray(
      patch.interests,
      BLUEPRINT_LIMITS.MAX_INTERESTS_COUNT,
      BLUEPRINT_LIMITS.MAX_INTEREST_LEN
    );
  }

  try {
    await updateDoc(doc(db, 'users', uid), updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

function extractTimestampMillis(ts: unknown): number | undefined {
  if (ts instanceof Timestamp) {
    return ts.toMillis();
  }
  return undefined;
}

function formatLogTime(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return 'Just now';
}

async function readQueryWithOfflineFallback(
  q: Query<DocumentData>,
  path: string,
  allowOfflineEmpty: boolean
): Promise<{
  snap: QuerySnapshot<DocumentData> | null;
  fromCache: boolean;
  offlineFallback: boolean;
}> {
  if (isBrowserOffline()) {
    try {
      const cachedSnap = await getDocsFromCache(q);
      return { snap: cachedSnap, fromCache: true, offlineFallback: true };
    } catch {
      if (allowOfflineEmpty) {
        return { snap: null, fromCache: true, offlineFallback: true };
      }
      handleFirestoreError(
        new Error('Failed to get document because the client is offline.'),
        OperationType.LIST,
        path
      );
    }
  }

  try {
    const snap = await getDocs(q);
    return { snap, fromCache: snap.metadata.fromCache, offlineFallback: false };
  } catch (error) {
    if (!isTransientOfflineError(error)) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    markFirestoreNetworkNeedsReconnect();
    try {
      const cachedSnap = await getDocsFromCache(q);
      return { snap: cachedSnap, fromCache: true, offlineFallback: true };
    } catch {
      if (allowOfflineEmpty) {
        return { snap: null, fromCache: true, offlineFallback: true };
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }
}

export async function fetchUserLearningState(
  user: User,
  registrationDefaults?: { academicBackground?: string; activeDomainId?: string }
): Promise<PersistedUserState> {
  const {
    profile,
    syncedFromServer: profileSyncedFromServer,
    offlineDetected: profileOfflineDetected,
  } = await fetchOrCreateUserProfile(user, registrationDefaults);
  assertActiveAuthSession(user.uid, OperationType.GET, `users/${user.uid}`);

  let syncedFromServer = profileSyncedFromServer;
  let offlineDetected = profileOfflineDetected || isBrowserOffline();
  const allowOfflineFallback = !profileSyncedFromServer || isBrowserOffline();

  const topicStatuses: Record<string, LearningStatus> = {};
  const topicProgressMap: Record<string, TopicProgressRecord> = {};
  const topicPath = `users/${user.uid}/topicProgress`;
  const topicResult = await readQueryWithOfflineFallback(
    query(
      collection(db, 'users', user.uid, 'topicProgress'),
      where('uid', '==', user.uid),
      limit(300)
    ),
    topicPath,
    allowOfflineFallback
  );
  if (topicResult.fromCache) syncedFromServer = false;
  if (topicResult.offlineFallback) offlineDetected = true;
  topicResult.snap?.forEach((docSnap) => {
    const d = docSnap.data();
    if (d.topicId && d.status) {
      const topicId = String(d.topicId);
      const status = d.status as LearningStatus;
      const domainId = d.domainId
        ? normalizeDomainId(String(d.domainId))
        : profile.activeDomainId;
      topicStatuses[topicId] = status;
      topicProgressMap[topicId] = {
        topicId,
        domainId,
        status,
        updatedAtMs: extractTimestampMillis(d.updatedAt),
      };
    }
  });

  const projectMilestones: Record<
    string,
    { completedMilestoneIds: string[]; status: LearningStatus }
  > = {};
  const projPath = `users/${user.uid}/projectProgress`;
  const projResult = await readQueryWithOfflineFallback(
    query(
      collection(db, 'users', user.uid, 'projectProgress'),
      where('uid', '==', user.uid),
      limit(50)
    ),
    projPath,
    allowOfflineFallback
  );
  if (projResult.fromCache) syncedFromServer = false;
  if (projResult.offlineFallback) offlineDetected = true;
  projResult.snap?.forEach((docSnap) => {
    const d = docSnap.data();
    if (d.projectId) {
      projectMilestones[String(d.projectId)] = {
        completedMilestoneIds: Array.isArray(d.completedMilestoneIds)
          ? d.completedMilestoneIds.map(String)
          : [],
        status: (d.status as LearningStatus) ?? 'not_started',
      };
    }
  });

  let bookmarkedResourceIds: string[] = [];
  let completedPracticeIds: string[] = [];
  let checkedPlanIds: string[] = [];
  const prefsPath = `users/${user.uid}/learningPreferences/default`;
  const prefsRef = doc(db, 'users', user.uid, 'learningPreferences', 'default');
  try {
    const prefSnap = await getDoc(prefsRef);
    if (prefSnap.metadata.fromCache) {
      syncedFromServer = false;
    }
    if (prefSnap.exists()) {
      const d = prefSnap.data();
      bookmarkedResourceIds = Array.isArray(d.bookmarkedResourceIds)
        ? d.bookmarkedResourceIds.map(String)
        : [];
      completedPracticeIds = Array.isArray(d.completedPracticeIds)
        ? d.completedPracticeIds.map(String)
        : [];
      checkedPlanIds = Array.isArray(d.checkedPlanIds) ? d.checkedPlanIds.map(String) : [];
    }
  } catch (error) {
    if (!isTransientOfflineError(error)) {
      handleFirestoreError(error, OperationType.GET, prefsPath);
    }
    markFirestoreNetworkNeedsReconnect();
    syncedFromServer = false;
    offlineDetected = true;
    try {
      const cachedPref = await getDocFromCache(prefsRef);
      if (cachedPref.exists()) {
        const d = cachedPref.data();
        bookmarkedResourceIds = Array.isArray(d.bookmarkedResourceIds)
          ? d.bookmarkedResourceIds.map(String)
          : [];
        completedPracticeIds = Array.isArray(d.completedPracticeIds)
          ? d.completedPracticeIds.map(String)
          : [];
        checkedPlanIds = Array.isArray(d.checkedPlanIds) ? d.checkedPlanIds.map(String) : [];
      }
    } catch {
      // Default preferences stay empty if not yet cached while offline
    }
  }

  const practiceIdSet = new Set<string>(completedPracticeIds);
  const practiceProgressMap: Record<string, PracticeProgressRecord> = {};
  const practicePath = `users/${user.uid}/practiceProgress`;
  const practiceResult = await readQueryWithOfflineFallback(
    query(
      collection(db, 'users', user.uid, 'practiceProgress'),
      where('uid', '==', user.uid),
      limit(500)
    ),
    practicePath,
    allowOfflineFallback
  );
  if (practiceResult.fromCache) syncedFromServer = false;
  if (practiceResult.offlineFallback) offlineDetected = true;
  practiceResult.snap?.forEach((docSnap) => {
    const d = docSnap.data();
    const challengeId = d.challengeId ? String(d.challengeId) : docSnap.id;
    const domainId = d.domainId
      ? normalizeDomainId(String(d.domainId))
      : profile.activeDomainId;
    const status = (d.status as LearningStatus) ?? 'not_started';
    const estimatedMinutes =
      typeof d.estimatedMinutes === 'number' && Number.isFinite(d.estimatedMinutes)
        ? Math.min(240, Math.max(1, Math.round(d.estimatedMinutes)))
        : 10;
    const attempts =
      typeof d.attempts === 'number' && Number.isFinite(d.attempts)
        ? Math.min(1000, Math.max(1, Math.round(d.attempts)))
        : 1;

    practiceProgressMap[challengeId] = {
      challengeId,
      domainId,
      status,
      estimatedMinutes,
      attempts,
      updatedAtMs: extractTimestampMillis(d.updatedAt),
    };

    if (status === 'completed' && challengeId) {
      practiceIdSet.add(challengeId);
    }
  });

  const assessmentResults: Record<string, AssessmentAttemptRecord> = {};
  const assessmentAttemptHistory: Record<string, AssessmentAttemptHistoryEntry[]> = {};
  const assessmentPath = `users/${user.uid}/assessmentResults`;
  const assessmentResult = await readQueryWithOfflineFallback(
    query(
      collection(db, 'users', user.uid, 'assessmentResults'),
      where('uid', '==', user.uid),
      limit(500)
    ),
    assessmentPath,
    allowOfflineFallback
  );
  if (assessmentResult.fromCache) syncedFromServer = false;
  if (assessmentResult.offlineFallback) offlineDetected = true;
  assessmentResult.snap?.forEach((docSnap) => {
    const d = docSnap.data();
    if (d.assessmentId) {
      const id = String(d.assessmentId);
      const parsedAttempt = parseAttemptHistoryDocId(id);
      const domainId = String(d.domainId ?? profile.activeDomainId);
      const scorePercent = typeof d.scorePercent === 'number' ? d.scorePercent : 0;
      const correctCount = typeof d.correctCount === 'number' ? d.correctCount : 0;
      const totalQuestions = typeof d.totalQuestions === 'number' ? d.totalQuestions : 1;
      const durationMinutes = typeof d.durationMinutes === 'number' ? d.durationMinutes : 10;
      const status = (d.status as LearningStatus) ?? 'completed';

      if (parsedAttempt) {
        const updatedAtMs =
          d.updatedAt instanceof Timestamp
            ? d.updatedAt.toMillis()
            : parsedAttempt.attemptedAtMs;
        const attemptedAtLabel = new Date(updatedAtMs).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
        const list = assessmentAttemptHistory[parsedAttempt.topicId] ?? [];
        list.push({
          attemptDocId: id,
          topicId: parsedAttempt.topicId,
          domainId,
          status,
          passed: scorePercent >= TOPIC_ASSESSMENT_PASS_PERCENT || status === 'completed',
          scorePercent,
          correctCount,
          totalQuestions,
          durationMinutes,
          attemptedAtMs: updatedAtMs,
          attemptedAtLabel,
        });
        assessmentAttemptHistory[parsedAttempt.topicId] = list;
      } else {
        assessmentResults[id] = {
          assessmentId: id,
          domainId,
          status,
          scorePercent,
          correctCount,
          totalQuestions,
          durationMinutes,
          updatedAtMs: extractTimestampMillis(d.updatedAt),
        };
      }
    }
  });

  Object.keys(assessmentAttemptHistory).forEach((topicId) => {
    assessmentAttemptHistory[topicId].sort((a, b) => b.attemptedAtMs - a.attemptedAtMs);
  });

  const recentActivities: LearningActivity[] = [];
  const logsPath = `users/${user.uid}/studyLogs`;
  const logsResult = await readQueryWithOfflineFallback(
    query(
      collection(db, 'users', user.uid, 'studyLogs'),
      where('uid', '==', user.uid),
      orderBy('createdAt', 'desc'),
      limit(12)
    ),
    logsPath,
    allowOfflineFallback
  );
  if (logsResult.fromCache) syncedFromServer = false;
  if (logsResult.offlineFallback) offlineDetected = true;
  logsResult.snap?.forEach((docSnap) => {
    const d = docSnap.data();
    recentActivities.push({
      id: docSnap.id,
      action: String(d.action ?? 'Updated study item'),
      subject: String(d.subject ?? ''),
      timeLabel: formatLogTime(d.createdAt),
      status: (d.status as LearningStatus) ?? 'in_progress',
      createdAtMs: extractTimestampMillis(d.createdAt),
    });
  });

  return {
    profile,
    syncedFromServer: syncedFromServer && !offlineDetected,
    offlineDetected,
    topicStatuses,
    topicProgressMap,
    projectMilestones,
    bookmarkedResourceIds,
    completedPracticeIds: Array.from(practiceIdSet),
    practiceProgressMap,
    assessmentResults,
    assessmentAttemptHistory,
    checkedPlanIds,
    recentActivities,
  };
}

export async function saveTopicProgress(
  uid: string,
  topicId: string,
  domainId: string,
  status: LearningStatus,
  topicTitle: string
): Promise<void> {
  const safeTopicId = sanitizeId(topicId, 'topic');
  const safeDomainId = sanitizeId(normalizeDomainId(domainId), 'full-stack-web');
  const path = `users/${uid}/topicProgress/${safeTopicId}`;
  assertActiveAuthSession(uid, OperationType.WRITE, path);
  try {
    await setDoc(doc(db, 'users', uid, 'topicProgress', safeTopicId), {
      uid,
      topicId: safeTopicId,
      domainId: safeDomainId,
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  await appendStudyLog(uid, 'Updated roadmap topic', topicTitle, status);
}

export async function savePracticeProgress(
  uid: string,
  challengeId: string,
  domainId: string,
  estimatedMinutes: number,
  challengeTitle: string
): Promise<void> {
  const safeChallengeId = sanitizeId(challengeId, 'practice');
  const safeDomainId = sanitizeId(normalizeDomainId(domainId), 'full-stack-web');
  const path = `users/${uid}/practiceProgress/${safeChallengeId}`;
  assertActiveAuthSession(uid, OperationType.WRITE, path);

  const safeMinutes = Math.min(240, Math.max(1, Math.round(estimatedMinutes)));
  try {
    await setDoc(doc(db, 'users', uid, 'practiceProgress', safeChallengeId), {
      uid,
      challengeId: safeChallengeId,
      domainId: safeDomainId,
      status: 'completed',
      estimatedMinutes: safeMinutes,
      attempts: 1,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  await appendStudyLog(uid, 'Completed practice exercise', challengeTitle, 'completed');
}

export async function saveTopicPracticeProgress(
  uid: string,
  params: {
    exerciseId: string;
    domainId: string;
    status: 'not_started' | 'in_progress' | 'completed';
    estimatedMinutes: number;
    attempts: number;
    exerciseTitle: string;
  }
): Promise<void> {
  const safeChallengeId = sanitizeId(params.exerciseId, 'practice');
  const safeDomainId = sanitizeId(normalizeDomainId(params.domainId), 'full-stack-web');
  const path = `users/${uid}/practiceProgress/${safeChallengeId}`;
  assertActiveAuthSession(uid, OperationType.WRITE, path);

  const safeMinutes = Math.min(240, Math.max(1, Math.round(params.estimatedMinutes)));
  const safeAttempts = Math.min(1000, Math.max(1, Math.round(params.attempts)));
  try {
    await setDoc(doc(db, 'users', uid, 'practiceProgress', safeChallengeId), {
      uid,
      challengeId: safeChallengeId,
      domainId: safeDomainId,
      status: params.status,
      estimatedMinutes: safeMinutes,
      attempts: safeAttempts,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  if (params.status === 'completed' || params.status === 'in_progress') {
    const actionLabel =
      params.status === 'completed'
        ? 'Completed practice exercise'
        : 'Saved practice progress';
    await appendStudyLog(uid, actionLabel, params.exerciseTitle, params.status);
  }
}

export async function saveAssessmentResult(
  uid: string,
  record: AssessmentAttemptRecord,
  assessmentTitle: string
): Promise<void> {
  const safeAssessmentId = sanitizeId(record.assessmentId, 'assessment');
  const safeDomainId = sanitizeId(normalizeDomainId(record.domainId), 'full-stack-web');
  const path = `users/${uid}/assessmentResults/${safeAssessmentId}`;
  assertActiveAuthSession(uid, OperationType.WRITE, path);

  const totalQ = Math.min(100, Math.max(1, Math.round(record.totalQuestions)));
  const correctQ = Math.min(totalQ, Math.max(0, Math.round(record.correctCount)));
  const score = Math.min(100, Math.max(0, Math.round(record.scorePercent)));
  const duration = Math.min(240, Math.max(1, Math.round(record.durationMinutes)));

  try {
    await setDoc(doc(db, 'users', uid, 'assessmentResults', safeAssessmentId), {
      uid,
      assessmentId: safeAssessmentId,
      domainId: safeDomainId,
      status: record.status,
      scorePercent: score,
      correctCount: correctQ,
      totalQuestions: totalQ,
      durationMinutes: duration,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  await appendStudyLog(
    uid,
    `Completed assessment (${score}%)`,
    assessmentTitle,
    record.status
  );
}

export async function saveTopicAssessmentAttempt(
  uid: string,
  result: TopicAssessmentSubmissionResult,
  attemptTimestampMs = Date.now()
): Promise<string> {
  const safeTopicId = sanitizeId(result.topicId, 'topic');
  const safeDomainId = sanitizeId(normalizeDomainId(result.domainId), 'full-stack-web');
  const summaryId = sanitizeId(getTopicAssessmentId(safeTopicId), 'topic');
  const attemptDocId = sanitizeId(
    buildAttemptHistoryDocId(safeTopicId, attemptTimestampMs),
    `att-${Date.now()}`
  );

  const summaryPath = `users/${uid}/assessmentResults/${summaryId}`;
  assertActiveAuthSession(uid, OperationType.WRITE, summaryPath);

  const totalQ = Math.min(100, Math.max(1, Math.round(result.totalQuestions)));
  const correctQ = Math.min(totalQ, Math.max(0, Math.round(result.correctCount)));
  const score = Math.min(100, Math.max(0, Math.round(result.scorePercent)));
  const duration = Math.min(240, Math.max(1, Math.round(result.durationMinutes)));

  try {
    await Promise.all([
      setDoc(doc(db, 'users', uid, 'assessmentResults', summaryId), {
        uid,
        assessmentId: summaryId,
        domainId: safeDomainId,
        status: result.status,
        scorePercent: score,
        correctCount: correctQ,
        totalQuestions: totalQ,
        durationMinutes: duration,
        updatedAt: serverTimestamp(),
      }),
      setDoc(doc(db, 'users', uid, 'assessmentResults', attemptDocId), {
        uid,
        assessmentId: attemptDocId,
        domainId: safeDomainId,
        status: result.status,
        scorePercent: score,
        correctCount: correctQ,
        totalQuestions: totalQ,
        durationMinutes: duration,
        updatedAt: serverTimestamp(),
      }),
    ]);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, summaryPath);
  }

  await appendStudyLog(
    uid,
    `Topic quiz (${score}%)`,
    result.topicTitle,
    result.status
  );

  return attemptDocId;
}

export async function saveRoadmapAssignment(
  uid: string,
  domainId: string,
  trackTitle: string,
  skillLevel: SkillLevel,
  dailyLearningHours = 1.5
): Promise<void> {
  const safeDomainId = sanitizeId(normalizeDomainId(domainId), 'full-stack-web');
  const path = `users/${uid}/roadmapAssignments/${safeDomainId}`;
  assertActiveAuthSession(uid, OperationType.WRITE, path);

  try {
    await setDoc(doc(db, 'users', uid, 'roadmapAssignments', safeDomainId), {
      uid,
      domainId: safeDomainId,
      trackTitle: sanitizeString(trackTitle, 100) || 'Full Stack Web Development',
      skillLevel: sanitizeSkillLevel(skillLevel),
      dailyLearningHours: clampDailyHours(dailyLearningHours),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveProjectProgress(
  uid: string,
  projectId: string,
  completedMilestoneIds: string[],
  status: LearningStatus,
  projectTitle: string
): Promise<void> {
  const safeProjectId = sanitizeId(projectId, 'project');
  const safeIds = sanitizeStringArray(
    completedMilestoneIds,
    BLUEPRINT_LIMITS.MAX_MILESTONES_COUNT,
    BLUEPRINT_LIMITS.MAX_ENTITY_ID_LEN
  );
  const path = `users/${uid}/projectProgress/${safeProjectId}`;
  assertActiveAuthSession(uid, OperationType.WRITE, path);
  try {
    await setDoc(doc(db, 'users', uid, 'projectProgress', safeProjectId), {
      uid,
      projectId: safeProjectId,
      completedMilestoneIds: safeIds,
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  await appendStudyLog(uid, 'Updated project milestone', projectTitle, status);
}

export async function saveLearningPreferences(
  uid: string,
  prefs: {
    bookmarkedResourceIds: string[];
    completedPracticeIds: string[];
    checkedPlanIds: string[];
  }
): Promise<void> {
  const path = `users/${uid}/learningPreferences/default`;
  assertActiveAuthSession(uid, OperationType.WRITE, path);
  try {
    await setDoc(doc(db, 'users', uid, 'learningPreferences', 'default'), {
      uid,
      bookmarkedResourceIds: sanitizeStringArray(
        prefs.bookmarkedResourceIds,
        BLUEPRINT_LIMITS.MAX_BOOKMARKS_COUNT,
        BLUEPRINT_LIMITS.MAX_ENTITY_ID_LEN
      ),
      completedPracticeIds: sanitizeStringArray(
        prefs.completedPracticeIds,
        BLUEPRINT_LIMITS.MAX_PRACTICE_COUNT,
        BLUEPRINT_LIMITS.MAX_ENTITY_ID_LEN
      ),
      checkedPlanIds: sanitizeStringArray(
        prefs.checkedPlanIds,
        BLUEPRINT_LIMITS.MAX_CHECKED_PLAN_COUNT,
        BLUEPRINT_LIMITS.MAX_ENTITY_ID_LEN
      ),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function appendStudyLog(
  uid: string,
  action: string,
  subject: string,
  status: LearningStatus
): Promise<void> {
  const path = `users/${uid}/studyLogs`;
  assertActiveAuthSession(uid, OperationType.CREATE, path);
  try {
    await addDoc(collection(db, 'users', uid, 'studyLogs'), {
      uid,
      action: sanitizeString(action, BLUEPRINT_LIMITS.MAX_LOG_ACTION_LEN) || 'Activity',
      subject: sanitizeString(subject, BLUEPRINT_LIMITS.MAX_LOG_SUBJECT_LEN) || 'Study item',
      status,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function checkIsAdmin(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (email === BOOTSTRAPPED_ADMIN_EMAIL && emailVerified) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchCurriculumReviews(
  isAdminUser: boolean
): Promise<Record<string, 'Published' | 'Draft Review'>> {
  if (!auth.currentUser) {
    return {};
  }
  const path = 'curriculumReviews';
  const result: Record<string, 'Published' | 'Draft Review'> = {};
  try {
    const q = isAdminUser
      ? query(collection(db, path), limit(25))
      : query(collection(db, path), where('reviewStatus', '==', 'Published'), limit(25));
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (d.reviewStatus === 'Published' || d.reviewStatus === 'Draft Review') {
        result[docSnap.id] = d.reviewStatus;
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
  return result;
}

export async function saveCurriculumReviewStatus(
  uid: string,
  summary: AdminDomainSummary,
  nextStatus: 'Published' | 'Draft Review'
): Promise<void> {
  const safeId = sanitizeId(summary.id, 'domain');
  const path = `curriculumReviews/${safeId}`;
  try {
    await setDoc(doc(db, 'curriculumReviews', safeId), {
      domainId: safeId,
      domainTitle: sanitizeString(summary.domainTitle, 100),
      category: sanitizeString(summary.category, 60),
      reviewStatus: nextStatus,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
