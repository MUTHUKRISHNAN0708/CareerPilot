import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  doc,
  enableNetwork,
  Firestore,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

function hasValidFirebaseConfig(): boolean {
  return Boolean(
    firebaseConfig &&
      typeof firebaseConfig.apiKey === 'string' &&
      firebaseConfig.apiKey.trim().length > 0 &&
      typeof firebaseConfig.projectId === 'string' &&
      firebaseConfig.projectId.trim().length > 0 &&
      typeof firebaseConfig.appId === 'string' &&
      firebaseConfig.appId.trim().length > 0 &&
      typeof firebaseConfig.firestoreDatabaseId === 'string' &&
      firebaseConfig.firestoreDatabaseId.trim().length > 0
  );
}

export const isFirebaseConfigured = hasValidFirebaseConfig();

const app: FirebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

function createFirestoreInstance(firebaseApp: FirebaseApp): Firestore {
  try {
    return initializeFirestore(
      firebaseApp,
      {
        experimentalAutoDetectLongPolling: true,
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
  }
}

export const db = createFirestoreInstance(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAPPED_ADMIN_EMAIL = 'mkrishnan0708@gmail.com';

// Blueprint validation constants (synchronized with firebase-blueprint.json & firestore.rules)
export const BLUEPRINT_LIMITS = {
  VALID_ID_REGEX: /^[a-zA-Z0-9_-]+$/,
  USERNAME_REGEX: /^[a-zA-Z0-9_.-]+$/,
  MAX_ID_LEN: 128,
  MAX_ENTITY_ID_LEN: 64,
  MAX_FULL_NAME_LEN: 100,
  MIN_USERNAME_LEN: 3,
  MAX_USERNAME_LEN: 30,
  MAX_EMAIL_LEN: 160,
  MAX_INSTITUTION_LEN: 120,
  MAX_ACADEMIC_BG_LEN: 120,
  MAX_GRADUATION_YEAR_LEN: 20,
  MAX_CURRENT_YEAR_LEN: 40,
  MAX_LEARNING_METHOD_LEN: 60,
  MAX_LEARNING_GOALS_LEN: 400,
  MIN_DAILY_HOURS: 0.5,
  MAX_DAILY_HOURS: 16,
  MAX_INTERESTS_COUNT: 10,
  MAX_INTEREST_LEN: 40,
  MAX_BOOKMARKS_COUNT: 50,
  MAX_PRACTICE_COUNT: 50,
  MAX_CHECKED_PLAN_COUNT: 50,
  MAX_MILESTONES_COUNT: 20,
  MAX_LOG_ACTION_LEN: 60,
  MAX_LOG_SUBJECT_LEN: 140,
  MIN_WEEKLY_HOURS: 1,
  MAX_WEEKLY_HOURS: 112,
} as const;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export type CloudSyncErrorCategory =
  | 'offline'
  | 'permission'
  | 'auth'
  | 'not_found'
  | 'config'
  | 'quota'
  | 'unknown';

export interface ClassifiedFirestoreError {
  category: CloudSyncErrorCategory;
  title: string;
  message: string;
  retryable: boolean;
  code?: string;
  path?: string | null;
  operationType?: OperationType;
}

function extractRawErrorDetails(error: unknown): {
  rawMessage: string;
  code?: string;
  operationType?: OperationType;
  path?: string | null;
} {
  const codeFromObject =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '')
      : '';
  const rawString = error instanceof Error ? error.message : String(error);

  try {
    const parsed = JSON.parse(rawString) as Partial<FirestoreErrorInfo>;
    if (parsed && typeof parsed.error === 'string') {
      const codeMatch = parsed.error.match(/^\[([a-z0-9/-]+)\]\s*/i);
      return {
        rawMessage: parsed.error,
        code: codeFromObject || codeMatch?.[1],
        operationType: parsed.operationType,
        path: parsed.path ?? null,
      };
    }
  } catch {
    // Plain error string
  }

  const codeMatch = rawString.match(/^\[([a-z0-9/-]+)\]\s*/i);
  return {
    rawMessage: rawString,
    code: codeFromObject || codeMatch?.[1],
  };
}

export function isTransientOfflineError(error: unknown): boolean {
  const { rawMessage, code } = extractRawErrorDetails(error);
  const lower = rawMessage.toLowerCase();
  const normalizedCode = (code ?? '').toLowerCase();

  if (
    normalizedCode === 'unavailable' ||
    normalizedCode === 'firestore/unavailable' ||
    normalizedCode === 'deadline-exceeded' ||
    normalizedCode === 'auth/network-request-failed'
  ) {
    return true;
  }

  return (
    lower.includes('client is offline') ||
    lower.includes('failed to get document because the client is offline') ||
    lower.includes('network-request-failed') ||
    lower.includes('could not reach cloud firestore backend')
  );
}

export function classifyFirestoreError(
  error: unknown,
  fallbackOp?: OperationType,
  fallbackPath?: string | null
): ClassifiedFirestoreError {
  const { rawMessage, code, operationType, path } = extractRawErrorDetails(error);
  const lower = rawMessage.toLowerCase();
  const normalizedCode = (code ?? '').toLowerCase();
  const resolvedOp = operationType ?? fallbackOp;
  const resolvedPath = path ?? fallbackPath ?? null;

  if (!isFirebaseConfigured || normalizedCode === 'invalid-argument' || lower.includes('invalid-api-key') || lower.includes('firestore database') && lower.includes('not found')) {
    return {
      category: 'config',
      title: 'Firebase configuration error',
      message:
        'Firebase project or Firestore database configuration appears invalid. Verify firebase-applet-config.json before retrying.',
      retryable: false,
      code,
      path: resolvedPath,
      operationType: resolvedOp,
    };
  }

  if (
    normalizedCode === 'resource-exhausted' ||
    lower.includes('quota exceeded')
  ) {
    return {
      category: 'quota',
      title: 'Firestore quota exceeded',
      message: rawMessage.replace(/^\[[^\]]+\]\s*/, ''),
      retryable: false,
      code,
      path: resolvedPath,
      operationType: resolvedOp,
    };
  }

  if (
    normalizedCode === 'permission-denied' ||
    normalizedCode === 'firestore/permission-denied' ||
    lower.includes('missing or insufficient permissions') ||
    lower.includes('permission_denied')
  ) {
    return {
      category: 'permission',
      title: 'Firestore permission denied',
      message: `Access was denied by Firestore security rules${
        resolvedPath ? ` for ${resolvedPath}` : ''
      }. Verify your account authorization and security rules.`,
      retryable: false,
      code: code || 'permission-denied',
      path: resolvedPath,
      operationType: resolvedOp,
    };
  }

  if (
    normalizedCode === 'unauthenticated' ||
    (normalizedCode.startsWith('auth/') && normalizedCode !== 'auth/network-request-failed') ||
    lower.includes('missing active authenticated session') ||
    lower.includes('unauthenticated') ||
    lower.includes('id token')
  ) {
    return {
      category: 'auth',
      title: 'Authentication session required',
      message:
        'Your authentication session needs to refresh before reading Cloud Firestore. Click Retry Sync or sign in again if needed.',
      retryable: true,
      code: code || 'unauthenticated',
      path: resolvedPath,
      operationType: resolvedOp,
    };
  }

  if (
    normalizedCode === 'not-found' ||
    lower.includes('no document to update') ||
    lower.includes('document does not exist')
  ) {
    return {
      category: 'not_found',
      title: 'Cloud profile document missing',
      message: `The requested Firestore record${
        resolvedPath ? ` (${resolvedPath})` : ''
      } could not be found.`,
      retryable: true,
      code: code || 'not-found',
      path: resolvedPath,
      operationType: resolvedOp,
    };
  }

  if (isTransientOfflineError(error) || (typeof navigator !== 'undefined' && !navigator.onLine)) {
    return {
      category: 'offline',
      title: 'Cloud connection temporarily offline',
      message:
        'Unable to reach Cloud Firestore right now. Your signed-in session and any saved progress remain intact, and sync will resume automatically when connectivity returns.',
      retryable: true,
      code: code || 'unavailable',
      path: resolvedPath,
      operationType: resolvedOp,
    };
  }

  return {
    category: 'unknown',
    title: 'Cloud sync error',
    message: rawMessage.replace(/^\[[^\]]+\]\s*/, '') || 'An unexpected Firestore error occurred.',
    retryable: true,
    code,
    path: resolvedPath,
    operationType: resolvedOp,
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const rawMessage = error instanceof Error ? error.message : String(error);
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '').trim()
      : '';
  const formattedError =
    code && !rawMessage.startsWith(`[${code}]`) ? `[${code}] ${rawMessage}` : rawMessage;

  const errInfo: FirestoreErrorInfo = {
    error: formattedError,
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let inFlightEnableNetwork: Promise<void> | null = null;
let firestoreNetworkNeedsReconnect = false;

export function markFirestoreNetworkNeedsReconnect(): void {
  firestoreNetworkNeedsReconnect = true;
}

export async function ensureFirestoreOnline(forceReconnect = false): Promise<void> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    firestoreNetworkNeedsReconnect = true;
    return;
  }
  if (!forceReconnect && !firestoreNetworkNeedsReconnect) {
    return;
  }
  if (!inFlightEnableNetwork) {
    inFlightEnableNetwork = enableNetwork(db)
      .then(() => {
        firestoreNetworkNeedsReconnect = false;
      })
      .catch(() => {
        // Ignore transient reconnect failures here; callers handle read/write errors
      })
      .finally(() => {
        inFlightEnableNetwork = null;
      });
  }
  await inFlightEnableNetwork;
}

async function testConnection() {
  if (!isFirebaseConfigured) {
    console.error('Firebase configuration is incomplete. Check firebase-applet-config.json.');
    return;
  }
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    const classified = classifyFirestoreError(error, OperationType.GET, 'test/connection');
    if (classified.category === 'config') {
      console.error('Please check your Firebase configuration.', classified.message);
    } else if (classified.category === 'offline') {
      console.warn('Firestore initial connection probe offline:', classified.message);
    } else if (classified.category === 'permission') {
      console.error('Firestore connection probe permission error:', classified.message);
    }
  }
}

void testConnection();
