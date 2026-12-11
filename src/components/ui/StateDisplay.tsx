import React from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, Info, RefreshCw, WifiOff } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { Button } from './Button';
import { SurfaceCard } from './SurfaceCard';

export function SampleDataNotice({
  text,
  compact = false,
}: {
  text?: string;
  compact?: boolean;
}) {
  const {
    isAuthenticated,
    authUser,
    profile,
    signInWithGoogle,
    syncStatus,
    syncingData,
    hasLoadedCloudProfile,
    isOnline,
    retryCloudSync,
  } = useAppState();

  if (isAuthenticated) {
    const accountLabel = hasLoadedCloudProfile
      ? profile.email
      : authUser?.email || 'your account';

    if (syncStatus === 'syncing' || syncingData) {
      return (
        <div
          className={`flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-lg text-slate-600 ${
            compact ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <RefreshCw className="w-4 h-4 text-[#4F46E5] animate-spin shrink-0" aria-hidden="true" />
            <p className="truncate">
              Syncing Cloud Firestore profile for{' '}
              <span className="font-medium text-[#172554]">{accountLabel}</span>...
            </p>
          </div>
        </div>
      );
    }

    if (syncStatus === 'offline' || !isOnline) {
      return (
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-amber-50/80 border border-amber-200 rounded-lg text-amber-900 ${
            compact ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <WifiOff className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
            <p className="truncate">
              Offline mode · Signed in as{' '}
              <span className="font-medium">{accountLabel}</span>
              {hasLoadedCloudProfile ? ' (showing cached progress)' : ''}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void retryCloudSync()}
            className="shrink-0 bg-white"
          >
            Retry Sync
          </Button>
        </div>
      );
    }

    if (syncStatus === 'error') {
      return (
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-red-50/80 border border-red-200 rounded-lg text-red-800 ${
            compact ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
            <p className="truncate">
              Cloud sync paused · Signed in as{' '}
              <span className="font-medium">{accountLabel}</span>
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void retryCloudSync()}
            className="shrink-0 bg-white"
          >
            Retry Sync
          </Button>
        </div>
      );
    }

    if (hasLoadedCloudProfile && syncStatus === 'synced') {
      return (
        <div
          className={`flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-lg text-slate-600 ${
            compact ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
            <p className="truncate">
              Cloud Synced to Firestore · Signed in as{' '}
              <span className="font-medium text-[#172554]">{profile.email}</span>
            </p>
          </div>
        </div>
      );
    }
  }

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-100/80 border border-slate-200 rounded-lg text-slate-600 ${
        compact ? 'px-3 py-2 text-xs' : 'px-4 py-3 text-xs sm:text-sm'
      }`}
    >
      <div className="flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          {text ??
            'Guest Sample Preview: Sign in with Google to save your personal learning roadmap, projects, and topic progress to Cloud Firestore.'}
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => void signInWithGoogle()}
        className="shrink-0"
      >
        Sign in to Save
      </Button>
    </div>
  );
}

export function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, index) => (
        <SurfaceCard key={index} padding="md">
          <div className="animate-pulse space-y-3">
            <div className="h-4 w-1/3 bg-slate-200 rounded" />
            <div className="h-3 w-4/5 bg-slate-100 rounded" />
            <div className="h-3 w-2/3 bg-slate-100 rounded" />
          </div>
        </SurfaceCard>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <SurfaceCard padding="lg" className="text-center">
      <div className="max-w-md mx-auto space-y-3">
        <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#172554] flex items-center justify-center mx-auto">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>
        <h3 className="font-display text-base font-semibold text-[#172554]">{title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
        {actionLabel && onAction && (
          <div className="pt-2">
            <Button variant="outline" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          </div>
        )}
      </div>
    </SurfaceCard>
  );
}

export function ErrorState({
  title = 'Unable to load preview section',
  description = 'Something interrupted loading this sample view. You can reset the preview state below.',
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <SurfaceCard padding="lg" className="text-center border-red-200 bg-red-50/30">
      <div className="max-w-md mx-auto space-y-3">
        <div className="w-10 h-10 rounded-lg bg-red-100 text-red-700 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </div>
        <h3 className="font-display text-base font-semibold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
        {onRetry && (
          <div className="pt-2">
            <Button variant="primary" size="sm" onClick={onRetry}>
              Retry View
            </Button>
          </div>
        )}
      </div>
    </SurfaceCard>
  );
}
