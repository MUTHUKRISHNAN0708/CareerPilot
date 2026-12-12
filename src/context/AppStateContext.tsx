import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile as updateFirebaseAuthProfile,
  User,
} from 'firebase/auth';
import {
  auth,
  ClassifiedFirestoreError,
  classifyFirestoreError,
  ensureFirestoreOnline,
  googleProvider,
  markFirestoreNetworkNeedsReconnect,
  OperationType,
} from '../firebase';
import {
  SAMPLE_ASSESSMENTS,
  SAMPLE_CAREER_DOMAINS,
  SAMPLE_GUIDED_PROJECTS,
  SAMPLE_PRACTICE_CHALLENGES,
  SAMPLE_RECENT_ACTIVITIES,
  SAMPLE_ROADMAP_STAGES,
  SAMPLE_STUDENT_PROFILE,
} from '../data/sampleData';
import {
  buildAttemptHistoryDocId,
  getTopicAssessmentId,
  getTopicIdsForDomain,
  gradeTopicAssessmentSubmission,
} from '../services/assessmentEngine';
import { getTopicPracticeExerciseById } from '../services/practiceEngine';
import {
  checkIsAdmin,
  createUserProfileFromRegistration,
  fetchUserLearningState,
  FullRegistrationPayload,
  saveAssessmentResult,
  saveLearningPreferences,
  savePracticeProgress,
  saveProjectProgress,
  saveRoadmapAssignment,
  saveTopicAssessmentAttempt,
  saveTopicPracticeProgress,
  saveTopicProgress,
  updateUserProfileDoc,
} from '../services/firestoreService';
import {
  AppRoute,
  AssessmentAttemptHistoryEntry,
  AssessmentAttemptRecord,
  CareerDomain,
  GuidedProject,
  LearningActivity,
  LearningStatus,
  PracticeProgressRecord,
  RoadmapStage,
  RoadmapTopic,
  StudentProfile,
  TodayPlanItem,
  TopicAssessmentSubmissionResult,
  TopicProgressRecord,
} from '../types/careerpilot';
import {
  buildDailyLearningPlan,
  computeRealProgressMetrics,
  getEffectiveStagesForDomain,
  getNextIncompleteTopic,
  normalizeDomainId,
  RealProgressSummary,
  resolveTopicStatusesWithLegacyCompatibility,
} from '../utils/learningPlan';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/login',
  '/register',
  '/dashboard',
  '/domains',
  '/roadmap',
  '/resources',
  '/practice',
  '/assessments',
  '/projects',
  '/progress',
  '/profile',
  '/settings',
  '/admin',
];

function normalizeRoute(pathname: string): AppRoute {
  if (VALID_ROUTES.includes(pathname as AppRoute)) {
    return pathname as AppRoute;
  }
  return '/';
}

function formatAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in or resetting your password.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please check your credentials and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment before trying again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not yet enabled in the Firebase Console for this project. Enable Email/Password under Authentication → Sign-in method.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completion.';
    default:
      return error instanceof Error ? error.message : 'Authentication error occurred.';
  }
}

function applyTopicOverrides(
  baseStages: RoadmapStage[],
  overrides: Record<string, LearningStatus>
): RoadmapStage[] {
  const resolvedOverrides = resolveTopicStatusesWithLegacyCompatibility(overrides);
  return baseStages.map((stage) => {
    const updatedModules = stage.modules.map((mod) => ({
      ...mod,
      topics: mod.topics.map((topic) => ({
        ...topic,
        status: resolvedOverrides[topic.id] ?? topic.status,
      })),
    }));
    return {
      ...stage,
      modules: updatedModules,
      topics: updatedModules.flatMap((m) => m.topics),
    };
  });
}

function applyProjectOverrides(
  baseProjects: GuidedProject[],
  overrides: Record<string, { completedMilestoneIds: string[]; status: LearningStatus }>
): GuidedProject[] {
  return baseProjects.map((project) => {
    const saved = overrides[project.id];
    if (!saved) return project;
    return {
      ...project,
      status: saved.status,
      milestones: project.milestones.map((m) => ({
        ...m,
        completed: saved.completedMilestoneIds.includes(m.id),
      })),
    };
  });
}

export type CloudSyncStatus = 'idle' | 'syncing' | 'synced' | 'cached' | 'offline' | 'error';

interface RegistrationDefaults {
  academicBackground?: string;
  activeDomainId?: string;
}

interface AppStateContextValue {
  route: AppRoute;
  navigate: (to: AppRoute, options?: { replace?: boolean }) => void;
  authReady: boolean;
  authUser: User | null;
  isAuthenticated: boolean;
  isAdminUser: boolean;
  authLoading: boolean;
  syncingData: boolean;
  isOnline: boolean;
  syncStatus: CloudSyncStatus;
  syncError: ClassifiedFirestoreError | null;
  hasLoadedCloudProfile: boolean;
  retryCloudSync: () => Promise<void>;
  clearSyncError: () => void;
  authError: string | null;
  clearAuthError: () => void;
  registerWithEmail: (
    password: string,
    payload: FullRegistrationPayload
  ) => Promise<boolean>;
  signInWithEmail: (email: string, password: string) => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  signInWithGoogle: (defaults?: RegistrationDefaults) => Promise<boolean>;
  signOutUser: () => Promise<void>;
  profile: StudentProfile;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  domains: CareerDomain[];
  activeDomain: CareerDomain;
  hasSelectedDomain: boolean;
  selectActiveDomain: (domainId: string) => void;
  roadmapStages: RoadmapStage[];
  activeDomainStages: RoadmapStage[];
  topicProgressMap: Record<string, TopicProgressRecord>;
  toggleTopicStatus: (topicId: string) => void;
  setTopicStatus: (topicId: string, status: LearningStatus) => void;
  focusedTopicId: string | null;
  setFocusedTopicId: (topicId: string | null) => void;
  resumeLesson: (topicId: string) => void;
  focusedPracticeId: string | null;
  setFocusedPracticeId: (challengeId: string | null) => void;
  focusedAssessmentId: string | null;
  setFocusedAssessmentId: (assessmentId: string | null) => void;
  openDailyPlanTask: (item: TodayPlanItem) => void;
  projects: GuidedProject[];
  toggleProjectMilestone: (projectId: string, milestoneId: string) => void;
  bookmarkedResourceIds: string[];
  toggleResourceBookmark: (resourceId: string) => void;
  completedPracticeIds: string[];
  markPracticeCompleted: (challengeId: string) => void;
  practiceProgressMap: Record<string, PracticeProgressRecord>;
  updateTopicPracticeProgress: (
    exerciseId: string,
    nextStatus: 'not_started' | 'in_progress' | 'completed'
  ) => void;
  assessmentResults: Record<string, AssessmentAttemptRecord>;
  assessmentAttemptHistory: Record<string, AssessmentAttemptHistoryEntry[]>;
  submitTopicAssessment: (
    domainId: string,
    topicId: string,
    answers: Record<string, number>
  ) => TopicAssessmentSubmissionResult | null;
  submitAssessmentAttempt: (
    assessmentId: string,
    correctCount: number,
    totalQuestions: number
  ) => void;
  checkedPlanIds: string[];
  toggleDailyPlanItem: (planId: string) => void;
  todayPlan: TodayPlanItem[];
  nextIncompleteTopic: { stage: RoadmapStage; topic: RoadmapTopic } | null;
  progressSummary: RealProgressSummary;
  recentActivities: LearningActivity[];
  simulatedViewState: 'normal' | 'loading' | 'empty' | 'error';
  setSimulatedViewState: (mode: 'normal' | 'loading' | 'empty' | 'error') => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [syncingData, setSyncingData] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('idle');
  const [syncError, setSyncError] = useState<ClassifiedFirestoreError | null>(null);
  const [hasLoadedCloudProfile, setHasLoadedCloudProfile] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const pendingRegistrationRef = useRef<RegistrationDefaults | undefined>(undefined);
  const activeRegistrationPromiseRef = useRef<Promise<void> | null>(null);
  const authEpochRef = useRef(0);
  const inFlightSyncRef = useRef<{
    uid: string;
    token: symbol;
    promise: Promise<void>;
  } | null>(null);
  const loadedUidRef = useRef<string | null>(null);
  const autoRetryTimerRef = useRef<number | null>(null);
  const autoRetryCountRef = useRef(0);
  const authUserRef = useRef<User | null>(null);
  const syncStatusRef = useRef<CloudSyncStatus>('idle');

  const [profile, setProfile] = useState<StudentProfile>(SAMPLE_STUDENT_PROFILE);
  const [roadmapStages, setRoadmapStages] = useState<RoadmapStage[]>(SAMPLE_ROADMAP_STAGES);
  const [topicProgressMap, setTopicProgressMap] = useState<Record<string, TopicProgressRecord>>(
    {}
  );
  const [projects, setProjects] = useState<GuidedProject[]>(SAMPLE_GUIDED_PROJECTS);
  const [bookmarkedResourceIds, setBookmarkedResourceIds] = useState<string[]>([]);
  const [completedPracticeIds, setCompletedPracticeIds] = useState<string[]>([]);
  const [practiceProgressMap, setPracticeProgressMap] = useState<
    Record<string, PracticeProgressRecord>
  >({});
  const practiceProgressMapRef = useRef<Record<string, PracticeProgressRecord>>({});
  const [assessmentResults, setAssessmentResults] = useState<
    Record<string, AssessmentAttemptRecord>
  >({});
  const [assessmentAttemptHistory, setAssessmentAttemptHistory] = useState<
    Record<string, AssessmentAttemptHistoryEntry[]>
  >({});
  const [checkedPlanIds, setCheckedPlanIds] = useState<string[]>([]);
  const [recentActivities, setRecentActivities] = useState<LearningActivity[]>(
    SAMPLE_RECENT_ACTIVITIES
  );
  const [focusedTopicId, setFocusedTopicId] = useState<string | null>(null);
  const [focusedPracticeId, setFocusedPracticeId] = useState<string | null>(null);
  const [focusedAssessmentId, setFocusedAssessmentId] = useState<string | null>(null);
  const [simulatedViewState, setSimulatedViewState] = useState<
    'normal' | 'loading' | 'empty' | 'error'
  >('normal');

  useEffect(() => {
    authUserRef.current = authUser;
  }, [authUser]);

  useEffect(() => {
    syncStatusRef.current = syncStatus;
  }, [syncStatus]);

  const clearAutoRetryTimer = () => {
    if (autoRetryTimerRef.current !== null) {
      window.clearTimeout(autoRetryTimerRef.current);
      autoRetryTimerRef.current = null;
    }
  };

  const handleWriteSyncSuccess = () => {
    autoRetryCountRef.current = 0;
    clearAutoRetryTimer();
    setSyncError(null);
    if (syncStatusRef.current === 'offline' || syncStatusRef.current === 'error') {
      setSyncStatus('synced');
    }
  };

  const handleWriteSyncFailure = (err: unknown, op: OperationType, path: string) => {
    const classified = classifyFirestoreError(err, op, path);
    if (classified.category === 'offline') {
      markFirestoreNetworkNeedsReconnect();
    }
    setSyncError(classified);
    setSyncStatus(classified.category === 'offline' ? 'offline' : 'error');
  };

  const syncUserCloudState = async (
    user: User,
    options?: {
      isManualRetry?: boolean;
      fromOnlineEvent?: boolean;
      defaults?: RegistrationDefaults;
    }
  ): Promise<void> => {
    if (options?.isManualRetry || options?.fromOnlineEvent) {
      autoRetryCountRef.current = 0;
      clearAutoRetryTimer();
      setSyncError(null);
    }

    if (inFlightSyncRef.current && inFlightSyncRef.current.uid === user.uid) {
      return inFlightSyncRef.current.promise;
    }

    const epoch = authEpochRef.current;
    const shouldForceReconnect =
      Boolean(options?.fromOnlineEvent) || syncStatusRef.current === 'offline';

    const syncToken = Symbol('sync');
    const syncPromise = (async () => {
      setSyncingData(true);
      setSyncStatus('syncing');

      try {
        if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          await ensureFirestoreOnline(shouldForceReconnect);
        }

        if (epoch !== authEpochRef.current || auth.currentUser?.uid !== user.uid) {
          return;
        }

        const [persisted, adminFlag] = await Promise.all([
          fetchUserLearningState(user, options?.defaults),
          checkIsAdmin(user.uid, user.email, user.emailVerified),
        ]);

        if (epoch !== authEpochRef.current || auth.currentUser?.uid !== user.uid) {
          return;
        }

        const isSameLoadedUser = loadedUidRef.current === user.uid;
        loadedUidRef.current = user.uid;
        setHasLoadedCloudProfile(true);
        setIsAdminUser(adminFlag);
        setProfile(persisted.profile);
        setTopicProgressMap((prev) => {
          const merged: Record<string, TopicProgressRecord> = {};
          for (const [id, rec] of Object.entries(persisted.topicProgressMap)) {
            merged[id] = {
              ...rec,
              updatedAtMs:
                rec.updatedAtMs ?? (isSameLoadedUser ? prev[id]?.updatedAtMs : undefined),
            };
          }
          return merged;
        });
        setRoadmapStages(
          applyTopicOverrides(
            SAMPLE_ROADMAP_STAGES.map((stage) => {
              const resetModules = stage.modules.map((mod) => ({
                ...mod,
                topics: mod.topics.map((t) => ({ ...t, status: 'not_started' as LearningStatus })),
              }));
              return {
                ...stage,
                modules: resetModules,
                topics: resetModules.flatMap((m) => m.topics),
              };
            }),
            persisted.topicStatuses
          )
        );
        setProjects(
          applyProjectOverrides(
            SAMPLE_GUIDED_PROJECTS.map((proj) => ({
              ...proj,
              status: 'not_started' as LearningStatus,
              milestones: proj.milestones.map((m) => ({ ...m, completed: false })),
            })),
            persisted.projectMilestones
          )
        );
        setBookmarkedResourceIds(persisted.bookmarkedResourceIds);
        setCompletedPracticeIds(persisted.completedPracticeIds);
        const mergedPracticeMap: Record<string, PracticeProgressRecord> = {};
        for (const [id, rec] of Object.entries(persisted.practiceProgressMap)) {
          mergedPracticeMap[id] = {
            ...rec,
            updatedAtMs:
              rec.updatedAtMs ??
              (isSameLoadedUser ? practiceProgressMapRef.current[id]?.updatedAtMs : undefined),
          };
        }
        practiceProgressMapRef.current = mergedPracticeMap;
        setPracticeProgressMap(mergedPracticeMap);
        setAssessmentResults(persisted.assessmentResults);
        setAssessmentAttemptHistory(persisted.assessmentAttemptHistory);
        setCheckedPlanIds(persisted.checkedPlanIds);
        setRecentActivities(persisted.recentActivities);

        autoRetryCountRef.current = 0;
        clearAutoRetryTimer();

        if (persisted.offlineDetected) {
          markFirestoreNetworkNeedsReconnect();
          setSyncStatus('offline');
          setSyncError(
            classifyFirestoreError(
              new Error('Failed to get document because the client is offline.'),
              OperationType.GET,
              `users/${user.uid}`
            )
          );
        } else if (persisted.syncedFromServer) {
          setSyncStatus('synced');
          setSyncError(null);
        } else {
          setSyncStatus('cached');
          setSyncError(null);
        }
      } catch (err) {
        if (epoch !== authEpochRef.current || auth.currentUser?.uid !== user.uid) {
          return;
        }

        const classified = classifyFirestoreError(
          err,
          OperationType.GET,
          `users/${user.uid}`
        );
        setSyncError(classified);

        if (classified.category === 'offline') {
          markFirestoreNetworkNeedsReconnect();
          setSyncStatus('offline');
          if (
            (typeof navigator === 'undefined' || navigator.onLine !== false) &&
            autoRetryCountRef.current < 2
          ) {
            const delayMs = autoRetryCountRef.current === 0 ? 3000 : 7000;
            autoRetryCountRef.current += 1;
            clearAutoRetryTimer();
            autoRetryTimerRef.current = window.setTimeout(() => {
              if (
                authEpochRef.current === epoch &&
                auth.currentUser?.uid === user.uid &&
                !inFlightSyncRef.current &&
                (typeof navigator === 'undefined' || navigator.onLine !== false)
              ) {
                void syncUserCloudState(user);
              }
            }, delayMs);
          }
        } else {
          clearAutoRetryTimer();
          setSyncStatus('error');
        }
      } finally {
        if (inFlightSyncRef.current?.token === syncToken) {
          inFlightSyncRef.current = null;
        }
        if (epoch === authEpochRef.current) {
          setSyncingData(false);
          setAuthReady(true);
        }
      }
    })();

    inFlightSyncRef.current = { uid: user.uid, token: syncToken, promise: syncPromise };
    return syncPromise;
  };

  const retryCloudSync = async (): Promise<void> => {
    const activeUser = auth.currentUser ?? authUserRef.current;
    if (!activeUser) return;
    await syncUserCloudState(activeUser, { isManualRetry: true });
  };

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const handleOffline = () => {
      setIsOnline(false);
      markFirestoreNetworkNeedsReconnect();
      clearAutoRetryTimer();
      const currentUser = authUserRef.current;
      if (currentUser) {
        setSyncStatus('offline');
        setSyncError((prev) =>
          prev ??
          classifyFirestoreError(
            new Error('Failed to get document because the client is offline.'),
            OperationType.GET,
            `users/${currentUser.uid}`
          )
        );
      }
    };

    const handleOnline = () => {
      setIsOnline(true);
      markFirestoreNetworkNeedsReconnect();
      const currentUser = authUserRef.current;
      if (
        currentUser &&
        (syncStatusRef.current === 'offline' ||
          syncStatusRef.current === 'error' ||
          syncStatusRef.current === 'cached' ||
          loadedUidRef.current !== currentUser.uid)
      ) {
        void syncUserCloudState(currentUser, {
          isManualRetry: true,
          fromOnlineEvent: true,
        });
      }
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      clearAutoRetryTimer();
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const epoch = ++authEpochRef.current;

      if (activeRegistrationPromiseRef.current) {
        try {
          await activeRegistrationPromiseRef.current;
        } catch {
          // Handled inside registerWithEmail
        }
      }

      if (epoch !== authEpochRef.current) {
        return;
      }

      if (!user) {
        clearAutoRetryTimer();
        inFlightSyncRef.current = null;
        loadedUidRef.current = null;
        autoRetryCountRef.current = 0;
        setHasLoadedCloudProfile(false);
        setAuthUser(null);
        setIsAdminUser(false);
        setProfile(SAMPLE_STUDENT_PROFILE);
        setRoadmapStages(SAMPLE_ROADMAP_STAGES);
        setTopicProgressMap({});
        setProjects(SAMPLE_GUIDED_PROJECTS);
        setBookmarkedResourceIds([]);
        setCompletedPracticeIds([]);
        practiceProgressMapRef.current = {};
        setPracticeProgressMap({});
        setAssessmentResults({});
        setAssessmentAttemptHistory({});
        setCheckedPlanIds([]);
        setRecentActivities(SAMPLE_RECENT_ACTIVITIES);
        setFocusedTopicId(null);
        setFocusedPracticeId(null);
        setFocusedAssessmentId(null);
        setSyncStatus('idle');
        setSyncError(null);
        setSyncingData(false);
        setAuthReady(true);
        return;
      }

      setAuthUser(user);
      if (loadedUidRef.current !== user.uid) {
        setHasLoadedCloudProfile(false);
      }

      const defaults = pendingRegistrationRef.current;
      pendingRegistrationRef.current = undefined;
      await syncUserCloudState(user, { defaults });
    });

    return () => unsubscribe();
  }, []);

  const navigate = (to: AppRoute, options?: { replace?: boolean }) => {
    if (to !== route) {
      if (options?.replace) {
        window.history.replaceState({}, '', to);
      } else {
        window.history.pushState({}, '', to);
      }
      setRoute(to);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const registerWithEmail = async (
    password: string,
    payload: FullRegistrationPayload
  ): Promise<boolean> => {
    setAuthError(null);
    setAuthLoading(true);

    let resolveReg!: () => void;
    activeRegistrationPromiseRef.current = new Promise<void>((res) => {
      resolveReg = res;
    });

    try {
      let currentUser = auth.currentUser;
      if (!currentUser || currentUser.email !== payload.email.trim()) {
        const cred = await createUserWithEmailAndPassword(
          auth,
          payload.email.trim(),
          password
        );
        currentUser = cred.user;
      }

      await updateFirebaseAuthProfile(currentUser, {
        displayName: payload.fullName.trim(),
      });
      await currentUser.getIdToken(true);

      const createdProfile = await createUserProfileFromRegistration(currentUser, payload);
      loadedUidRef.current = currentUser.uid;
      setHasLoadedCloudProfile(true);
      setProfile(createdProfile);
      setTopicProgressMap({});
      practiceProgressMapRef.current = {};
      setPracticeProgressMap({});
      setCompletedPracticeIds([]);
      setAssessmentResults({});
      setAssessmentAttemptHistory({});
      setAuthUser(currentUser);
      setSyncStatus('synced');
      setSyncError(null);
      resolveReg();
      activeRegistrationPromiseRef.current = null;
      return true;
    } catch (err) {
      resolveReg();
      activeRegistrationPromiseRef.current = null;
      setAuthError(formatAuthError(err));
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const signInWithEmail = async (email: string, password: string): Promise<boolean> => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return true;
    } catch (err) {
      setAuthError(formatAuthError(err));
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const sendPasswordReset = async (email: string): Promise<boolean> => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return true;
    } catch (err) {
      setAuthError(formatAuthError(err));
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const signInWithGoogle = async (defaults?: RegistrationDefaults): Promise<boolean> => {
    setAuthError(null);
    setAuthLoading(true);
    pendingRegistrationRef.current = defaults;
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (err) {
      pendingRegistrationRef.current = undefined;
      setAuthError(formatAuthError(err));
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  const signOutUser = async () => {
    setAuthLoading(true);
    authEpochRef.current += 1;
    pendingRegistrationRef.current = undefined;
    clearAutoRetryTimer();
    inFlightSyncRef.current = null;
    loadedUidRef.current = null;
    autoRetryCountRef.current = 0;
    try {
      await signOut(auth);
      setHasLoadedCloudProfile(false);
      setAuthUser(null);
      setIsAdminUser(false);
      setProfile(SAMPLE_STUDENT_PROFILE);
      setRoadmapStages(SAMPLE_ROADMAP_STAGES);
      setTopicProgressMap({});
      setProjects(SAMPLE_GUIDED_PROJECTS);
      setBookmarkedResourceIds([]);
      setCompletedPracticeIds([]);
      practiceProgressMapRef.current = {};
      setPracticeProgressMap({});
      setAssessmentResults({});
      setAssessmentAttemptHistory({});
      setCheckedPlanIds([]);
      setRecentActivities(SAMPLE_RECENT_ACTIVITIES);
      setFocusedTopicId(null);
      setFocusedPracticeId(null);
      setFocusedAssessmentId(null);
      setSyncStatus('idle');
      setSyncError(null);
      setSyncingData(false);
      setAuthError(null);
      navigate('/login', { replace: true });
    } catch (err) {
      setAuthError(formatAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const normalizedActiveDomainId = normalizeDomainId(profile.activeDomainId);
  const matchedActiveDomain = SAMPLE_CAREER_DOMAINS.find(
    (d) => d.id === normalizedActiveDomainId
  );
  const hasSelectedDomain = Boolean(matchedActiveDomain);
  const activeDomain = matchedActiveDomain ?? SAMPLE_CAREER_DOMAINS[0];

  const activeDomainStages = useMemo(
    () => getEffectiveStagesForDomain(roadmapStages, activeDomain.id),
    [roadmapStages, activeDomain.id]
  );

  const nextIncompleteTopic = useMemo(
    () => getNextIncompleteTopic(activeDomainStages, profile.currentSkillLevel),
    [activeDomainStages, profile.currentSkillLevel]
  );

  const todayPlan = useMemo(
    () =>
      buildDailyLearningPlan({
        stages: activeDomainStages,
        skillLevel: profile.currentSkillLevel,
        domainId: activeDomain.id,
        practices: SAMPLE_PRACTICE_CHALLENGES,
        assessments: SAMPLE_ASSESSMENTS,
        checkedPlanIds,
        completedPracticeIds,
        assessmentResults,
      }),
    [
      activeDomainStages,
      profile.currentSkillLevel,
      activeDomain.id,
      checkedPlanIds,
      completedPracticeIds,
      assessmentResults,
    ]
  );

  const activeDomainTopicIds = useMemo(
    () => getTopicIdsForDomain(activeDomain.id),
    [activeDomain.id]
  );

  const progressSummary = useMemo(
    () =>
      computeRealProgressMetrics({
        profile,
        stages: activeDomainStages,
        practices: SAMPLE_PRACTICE_CHALLENGES,
        assessments: SAMPLE_ASSESSMENTS,
        checkedPlanIds,
        completedPracticeIds,
        assessmentResults,
        assessmentAttemptHistory,
        domainTopicIds: activeDomainTopicIds,
        todayPlan,
      }),
    [
      profile,
      activeDomainStages,
      checkedPlanIds,
      completedPracticeIds,
      assessmentResults,
      assessmentAttemptHistory,
      activeDomainTopicIds,
      todayPlan,
    ]
  );

  const selectActiveDomain = (domainId: string) => {
    const normalizedId = normalizeDomainId(domainId);
    const chosenDomain =
      SAMPLE_CAREER_DOMAINS.find((d) => d.id === normalizedId) ?? SAMPLE_CAREER_DOMAINS[0];

    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      if (loadedUidRef.current !== authUser.uid) {
        setSyncError({
          category: isOnline ? 'unknown' : 'offline',
          title: 'Sync required before saving changes',
          message:
            'Your cloud profile has not finished loading yet. Click Retry Sync to load your saved account before switching domains.',
          retryable: true,
          path: `users/${authUser.uid}`,
          operationType: OperationType.UPDATE,
        });
        setSyncStatus(isOnline ? 'error' : 'offline');
        void syncUserCloudState(authUser, { isManualRetry: true });
        return;
      }

      setProfile((prev) => ({ ...prev, activeDomainId: chosenDomain.id }));
      setFocusedTopicId(null);

      void Promise.all([
        updateUserProfileDoc(authUser.uid, { activeDomainId: chosenDomain.id }),
        saveRoadmapAssignment(
          authUser.uid,
          chosenDomain.id,
          chosenDomain.title,
          profile.currentSkillLevel
        ),
      ])
        .then(() => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncSuccess();
          }
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(err, OperationType.UPDATE, `users/${authUser.uid}`);
          }
        });
      return;
    }

    setProfile((prev) => ({ ...prev, activeDomainId: chosenDomain.id }));
    setFocusedTopicId(null);
  };

  const updateProfile = (patch: Partial<StudentProfile>) => {
    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      if (loadedUidRef.current !== authUser.uid) {
        setSyncError({
          category: isOnline ? 'unknown' : 'offline',
          title: 'Sync required before saving profile updates',
          message:
            'Your cloud profile could not be loaded yet. Click Retry Sync before updating profile details so existing account data is preserved.',
          retryable: true,
          path: `users/${authUser.uid}`,
          operationType: OperationType.UPDATE,
        });
        setSyncStatus(isOnline ? 'error' : 'offline');
        void syncUserCloudState(authUser, { isManualRetry: true });
        return;
      }

      const merged = { ...profile, ...patch };
      setProfile(merged);

      const domainObj =
        SAMPLE_CAREER_DOMAINS.find((d) => d.id === normalizeDomainId(merged.activeDomainId)) ??
        activeDomain;
      void Promise.all([
        updateUserProfileDoc(authUser.uid, patch),
        saveRoadmapAssignment(
          authUser.uid,
          domainObj.id,
          domainObj.title,
          merged.currentSkillLevel
        ),
      ])
        .then(() => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncSuccess();
          }
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(err, OperationType.UPDATE, `users/${authUser.uid}`);
          }
        });
      return;
    }

    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const setTopicStatus = (topicId: string, nextStatus: LearningStatus) => {
    let matchedTopicTitle = topicId;
    let matchedDomainId = activeDomain.id;

    setRoadmapStages((prev) =>
      prev.map((stage) => {
        const updatedModules = stage.modules.map((mod) => ({
          ...mod,
          topics: mod.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            matchedTopicTitle = topic.title;
            matchedDomainId = stage.domainId;
            return { ...topic, status: nextStatus };
          }),
        }));
        return {
          ...stage,
          modules: updatedModules,
          topics: updatedModules.flatMap((m) => m.topics),
        };
      })
    );

    const nowMs = Date.now();
    setTopicProgressMap((prev) => ({
      ...prev,
      [topicId]: {
        topicId,
        domainId: matchedDomainId,
        status: nextStatus,
        updatedAtMs: nowMs,
      },
    }));

    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      void saveTopicProgress(
        authUser.uid,
        topicId,
        matchedDomainId,
        nextStatus,
        matchedTopicTitle
      )
        .then(() => {
          if (epoch !== authEpochRef.current) return;
          handleWriteSyncSuccess();
          setRecentActivities((prev) => [
            {
              id: `local-${Date.now()}`,
              action:
                nextStatus === 'completed'
                  ? 'Completed roadmap topic'
                  : nextStatus === 'in_progress'
                    ? 'Started roadmap topic'
                    : 'Updated roadmap topic',
              subject: matchedTopicTitle,
              timeLabel: 'Just now',
              status: nextStatus,
            },
            ...prev.slice(0, 11),
          ]);
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(
              err,
              OperationType.WRITE,
              `users/${authUser.uid}/topicProgress/${topicId}`
            );
          }
        });
    }
  };

  const toggleTopicStatus = (topicId: string) => {
    const nextOrder: Record<LearningStatus, LearningStatus> = {
      not_started: 'in_progress',
      pending: 'completed',
      in_progress: 'completed',
      completed: 'not_started',
    };

    const currentTopic = roadmapStages
      .flatMap((s) => s.topics)
      .find((t) => t.id === topicId);
    const nextStatus = currentTopic ? nextOrder[currentTopic.status] : 'in_progress';
    setTopicStatus(topicId, nextStatus);
  };

  const resumeLesson = (topicId: string) => {
    setFocusedTopicId(topicId);
    const target = roadmapStages.flatMap((s) => s.topics).find((t) => t.id === topicId);
    if (target && target.status === 'not_started') {
      setTopicStatus(topicId, 'in_progress');
    }
    navigate('/roadmap');
  };

  const openDailyPlanTask = (item: TodayPlanItem) => {
    if (item.topicId) {
      setFocusedTopicId(item.topicId);
    }
    if (item.practiceId) {
      setFocusedPracticeId(item.practiceId);
    }
    if (item.assessmentId) {
      setFocusedAssessmentId(item.assessmentId);
    }
    navigate(item.targetRoute);
  };

  const toggleProjectMilestone = (projectId: string, milestoneId: string) => {
    let updatedIds: string[] = [];
    let updatedStatus: LearningStatus = 'not_started';
    let projectTitle = projectId;

    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) return project;
        projectTitle = project.title;
        const updatedMilestones = project.milestones.map((m) =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        updatedIds = updatedMilestones.filter((m) => m.completed).map((m) => m.id);
        updatedStatus =
          updatedIds.length === updatedMilestones.length
            ? 'completed'
            : updatedIds.length > 0
              ? 'in_progress'
              : 'not_started';
        return {
          ...project,
          milestones: updatedMilestones,
          status: updatedStatus,
        };
      })
    );

    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      void saveProjectProgress(
        authUser.uid,
        projectId,
        updatedIds,
        updatedStatus,
        projectTitle
      )
        .then(() => {
          if (epoch !== authEpochRef.current) return;
          handleWriteSyncSuccess();
          setRecentActivities((prev) => [
            {
              id: `local-${Date.now()}`,
              action: 'Updated project milestone',
              subject: projectTitle,
              timeLabel: 'Just now',
              status: updatedStatus,
            },
            ...prev.slice(0, 11),
          ]);
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(
              err,
              OperationType.WRITE,
              `users/${authUser.uid}/projectProgress/${projectId}`
            );
          }
        });
    }
  };

  const persistPreferences = (next: {
    bookmarkedResourceIds: string[];
    completedPracticeIds: string[];
    checkedPlanIds: string[];
  }) => {
    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      void saveLearningPreferences(authUser.uid, next)
        .then(() => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncSuccess();
          }
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(
              err,
              OperationType.WRITE,
              `users/${authUser.uid}/learningPreferences/default`
            );
          }
        });
    }
  };

  const toggleResourceBookmark = (resourceId: string) => {
    setBookmarkedResourceIds((prev) => {
      const next = prev.includes(resourceId)
        ? prev.filter((id) => id !== resourceId)
        : [...prev, resourceId];
      persistPreferences({
        bookmarkedResourceIds: next,
        completedPracticeIds,
        checkedPlanIds,
      });
      return next;
    });
  };

  const markPracticeCompleted = (challengeId: string) => {
    const challenge = SAMPLE_PRACTICE_CHALLENGES.find((c) => c.id === challengeId);
    setCompletedPracticeIds((prev) => {
      if (prev.includes(challengeId)) return prev;
      const next = [...prev, challengeId];
      persistPreferences({
        bookmarkedResourceIds,
        completedPracticeIds: next,
        checkedPlanIds,
      });
      return next;
    });

    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid && challenge) {
      void savePracticeProgress(
        authUser.uid,
        challenge.id,
        challenge.domainId,
        challenge.estimatedMinutes,
        challenge.title
      )
        .then(() => {
          if (epoch !== authEpochRef.current) return;
          handleWriteSyncSuccess();
          setRecentActivities((prev) => [
            {
              id: `local-${Date.now()}`,
              action: 'Completed practice exercise',
              subject: challenge.title,
              timeLabel: 'Just now',
              status: 'completed',
            },
            ...prev.slice(0, 11),
          ]);
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(
              err,
              OperationType.WRITE,
              `users/${authUser.uid}/practiceProgress/${challenge.id}`
            );
          }
        });
    }
  };

  const updateTopicPracticeProgress = (
    exerciseId: string,
    nextStatus: 'not_started' | 'in_progress' | 'completed'
  ) => {
    const exercise = getTopicPracticeExerciseById(exerciseId);
    if (!exercise) return;

    const prevRecord = practiceProgressMapRef.current[exercise.id];
    const nextAttempts = Math.min(1000, Math.max(1, (prevRecord?.attempts ?? 0) + 1));
    const nextRecord: PracticeProgressRecord = {
      challengeId: exercise.id,
      domainId: exercise.domainId,
      status: nextStatus,
      estimatedMinutes: Math.min(240, Math.max(1, Math.round(exercise.estimatedMinutes))),
      attempts: nextAttempts,
      updatedAtMs: Date.now(),
    };

    const nextMap = {
      ...practiceProgressMapRef.current,
      [exercise.id]: nextRecord,
    };
    practiceProgressMapRef.current = nextMap;
    setPracticeProgressMap(nextMap);

    // Keep local completedPracticeIds UI state synced without overflowing learningPreferences/default (max 50)
    setCompletedPracticeIds((prev) => {
      if (nextStatus === 'completed') {
        return prev.includes(exercise.id) ? prev : [...prev, exercise.id];
      }
      return prev.includes(exercise.id) ? prev.filter((id) => id !== exercise.id) : prev;
    });

    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      void saveTopicPracticeProgress(authUser.uid, {
        exerciseId: exercise.id,
        domainId: exercise.domainId,
        status: nextStatus,
        estimatedMinutes: nextRecord.estimatedMinutes,
        attempts: nextAttempts,
        exerciseTitle: exercise.title,
      })
        .then(() => {
          if (epoch !== authEpochRef.current) return;
          handleWriteSyncSuccess();
          if (nextStatus === 'completed' || nextStatus === 'in_progress') {
            setRecentActivities((prev) => [
              {
                id: `local-${Date.now()}`,
                action:
                  nextStatus === 'completed'
                    ? 'Completed practice exercise'
                    : 'Saved practice progress',
                subject: exercise.title,
                timeLabel: 'Just now',
                status: nextStatus,
              },
              ...prev.slice(0, 11),
            ]);
          }
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(
              err,
              OperationType.WRITE,
              `users/${authUser.uid}/practiceProgress/${exercise.id}`
            );
          }
        });
    }
  };

  const submitTopicAssessment = (
    domainId: string,
    topicId: string,
    answers: Record<string, number>
  ): TopicAssessmentSubmissionResult | null => {
    let graded: TopicAssessmentSubmissionResult;
    try {
      graded = gradeTopicAssessmentSubmission({ domainId, topicId, answers });
    } catch {
      return null;
    }

    const nowMs = Date.now();
    const summaryId = getTopicAssessmentId(graded.topicId);
    const attemptDocId = buildAttemptHistoryDocId(graded.topicId, nowMs);
    const attemptedAtLabel = new Date(nowMs).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const summaryRecord: AssessmentAttemptRecord = {
      assessmentId: summaryId,
      domainId: graded.domainId,
      status: graded.status,
      scorePercent: graded.scorePercent,
      correctCount: graded.correctCount,
      totalQuestions: graded.totalQuestions,
      durationMinutes: graded.durationMinutes,
      updatedAtMs: nowMs,
    };

    const historyEntry: AssessmentAttemptHistoryEntry = {
      attemptDocId,
      topicId: graded.topicId,
      domainId: graded.domainId,
      status: graded.status,
      passed: graded.passed,
      scorePercent: graded.scorePercent,
      correctCount: graded.correctCount,
      totalQuestions: graded.totalQuestions,
      durationMinutes: graded.durationMinutes,
      attemptedAtMs: nowMs,
      attemptedAtLabel,
    };

    // Update assessment state only — roadmap topicProgress is intentionally untouched
    setAssessmentResults((prev) => ({
      ...prev,
      [summaryId]: summaryRecord,
    }));
    setAssessmentAttemptHistory((prev) => ({
      ...prev,
      [graded.topicId]: [historyEntry, ...(prev[graded.topicId] ?? [])],
    }));

    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      void saveTopicAssessmentAttempt(authUser.uid, graded, nowMs)
        .then(() => {
          if (epoch !== authEpochRef.current) return;
          handleWriteSyncSuccess();
          setRecentActivities((prev) => [
            {
              id: `local-${nowMs}`,
              action: `Topic quiz (${graded.scorePercent}%)`,
              subject: graded.topicTitle,
              timeLabel: 'Just now',
              status: graded.status,
            },
            ...prev.slice(0, 11),
          ]);
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(
              err,
              OperationType.WRITE,
              `users/${authUser.uid}/assessmentResults/${summaryId}`
            );
          }
        });
    }

    return graded;
  };

  const submitAssessmentAttempt = (
    assessmentId: string,
    correctCount: number,
    totalQuestions: number
  ) => {
    const assessment = SAMPLE_ASSESSMENTS.find((a) => a.id === assessmentId);
    if (!assessment) return;

    const scorePercent = Math.round((correctCount / Math.max(1, totalQuestions)) * 100);
    const status: LearningStatus = scorePercent >= 60 ? 'completed' : 'in_progress';
    const record: AssessmentAttemptRecord = {
      assessmentId: assessment.id,
      domainId: assessment.domainId,
      status,
      scorePercent,
      correctCount,
      totalQuestions,
      durationMinutes: assessment.durationMinutes,
    };

    setAssessmentResults((prev) => ({
      ...prev,
      [assessment.id]: record,
    }));

    const epoch = authEpochRef.current;
    if (authUser && auth.currentUser?.uid === authUser.uid) {
      void saveAssessmentResult(authUser.uid, record, assessment.title)
        .then(() => {
          if (epoch !== authEpochRef.current) return;
          handleWriteSyncSuccess();
          setRecentActivities((prev) => [
            {
              id: `local-${Date.now()}`,
              action: `Completed assessment (${scorePercent}%)`,
              subject: assessment.title,
              timeLabel: 'Just now',
              status,
            },
            ...prev.slice(0, 11),
          ]);
        })
        .catch((err) => {
          if (epoch === authEpochRef.current && auth.currentUser?.uid === authUser.uid) {
            handleWriteSyncFailure(
              err,
              OperationType.WRITE,
              `users/${authUser.uid}/assessmentResults/${assessment.id}`
            );
          }
        });
    }
  };

  const toggleDailyPlanItem = (planId: string) => {
    const planItem = todayPlan.find((item) => item.id === planId);
    const wasChecked = checkedPlanIds.includes(planId) || planItem?.status === 'completed';
    const next = wasChecked
      ? checkedPlanIds.filter((id) => id !== planId)
      : [...checkedPlanIds, planId];

    setCheckedPlanIds(next);
    persistPreferences({
      bookmarkedResourceIds,
      completedPracticeIds,
      checkedPlanIds: next,
    });

    // Keep daily roadmap plan toggle synced directly with the roadmap topic's saved status
    if (planItem?.topicId) {
      setTopicStatus(planItem.topicId, wasChecked ? 'not_started' : 'completed');
    }

    if (!wasChecked && planItem?.practiceId && !completedPracticeIds.includes(planItem.practiceId)) {
      markPracticeCompleted(planItem.practiceId);
    }
  };

  return (
    <AppStateContext.Provider
      value={{
        route,
        navigate,
        authReady,
        authUser,
        isAuthenticated: !!authUser,
        isAdminUser,
        authLoading,
        syncingData,
        isOnline,
        syncStatus,
        syncError,
        hasLoadedCloudProfile,
        retryCloudSync,
        clearSyncError: () => setSyncError(null),
        authError,
        clearAuthError: () => setAuthError(null),
        registerWithEmail,
        signInWithEmail,
        sendPasswordReset,
        signInWithGoogle,
        signOutUser,
        profile,
        updateProfile,
        domains: SAMPLE_CAREER_DOMAINS,
        activeDomain,
        hasSelectedDomain,
        selectActiveDomain,
        roadmapStages,
        activeDomainStages,
        topicProgressMap,
        toggleTopicStatus,
        setTopicStatus,
        focusedTopicId,
        setFocusedTopicId,
        resumeLesson,
        focusedPracticeId,
        setFocusedPracticeId,
        focusedAssessmentId,
        setFocusedAssessmentId,
        openDailyPlanTask,
        projects,
        toggleProjectMilestone,
        bookmarkedResourceIds,
        toggleResourceBookmark,
        completedPracticeIds,
        markPracticeCompleted,
        practiceProgressMap,
        updateTopicPracticeProgress,
        assessmentResults,
        assessmentAttemptHistory,
        submitTopicAssessment,
        submitAssessmentAttempt,
        checkedPlanIds,
        toggleDailyPlanItem,
        todayPlan,
        nextIncompleteTopic,
        progressSummary,
        recentActivities,
        simulatedViewState,
        setSimulatedViewState,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
