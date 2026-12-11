import React, { useState } from 'react';
import {
  BarChart3,
  ClipboardCheck,
  Compass,
  LayoutDashboard,
  LogIn,
  LogOut,
  Map,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Settings,
  ShieldCheck,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { AppRoute } from '../../types/careerpilot';
import { BrandLogo } from '../ui/BrandLogo';
import { ErrorState, LoadingSkeleton } from '../ui/StateDisplay';
import { VisualAsset } from '../ui/VisualAsset';

interface NavItem {
  label: string;
  route: AppRoute;
  matchRoutes?: AppRoute[];
  icon: React.ComponentType<{ className?: string }>;
}

const STUDENT_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', route: '/dashboard', icon: LayoutDashboard },
  { label: 'Domains', route: '/domains', icon: Compass },
  { label: 'My Roadmap', route: '/roadmap', icon: Map },
  { label: 'Progress', route: '/progress', icon: BarChart3 },
  {
    label: 'Practice & Assessments',
    route: '/practice',
    matchRoutes: ['/practice', '/assessments'],
    icon: ClipboardCheck,
  },
  { label: 'Profile', route: '/profile', icon: User },
  { label: 'Settings', route: '/settings', icon: Settings },
];

interface StudentLayoutProps {
  title: string;
  breadcrumbLabel?: string;
  subtitle?: string;
  primaryAction?: React.ReactNode;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function StudentLayout({
  title,
  breadcrumbLabel,
  subtitle,
  primaryAction,
  headerAction,
  children,
}: StudentLayoutProps) {
  const {
    route,
    navigate,
    profile,
    activeDomain,
    isAuthenticated,
    isAdminUser,
    authReady,
    authLoading,
    syncingData,
    isOnline,
    syncError,
    hasLoadedCloudProfile,
    retryCloudSync,
    clearSyncError,
    authError,
    clearAuthError,
    signInWithGoogle,
    signOutUser,
    simulatedViewState,
    setSimulatedViewState,
  } = useAppState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleNav = (to: AppRoute) => {
    navigate(to);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = (isMobileDrawer: boolean) => {
    const isCollapsed = !isMobileDrawer && sidebarCollapsed;

    return (
      <div className="flex flex-col h-full bg-white border-r border-slate-200">
        {/* Sidebar Top Brand & Collapse Toggle */}
        <div
          className={`h-16 flex items-center border-b border-slate-200 shrink-0 ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          {!isCollapsed && <BrandLogo onClick={() => handleNav('/')} />}

          {!isMobileDrawer && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed((v) => !v)}
              className="hidden lg:inline-flex p-2 rounded-lg text-slate-500 hover:text-[#172554] hover:bg-slate-100 transition-colors cursor-pointer"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}

          {isMobileDrawer && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-[#172554] hover:bg-slate-100 cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Active Track Indicator (hidden when collapsed) */}
        {!isCollapsed && (
          <div className="px-4 py-3.5 border-b border-slate-100">
            <p className="text-xs text-slate-500 mb-0.5">Active Track</p>
            <p className="text-sm font-semibold text-[#172554] truncate">{activeDomain.title}</p>
          </div>
        )}

        {/* Exact 9-Item Student Navigation */}
        <nav
          className="flex-1 overflow-y-auto px-2.5 py-4 space-y-1"
          aria-label="Student navigation"
        >
          {STUDENT_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.matchRoutes
              ? item.matchRoutes.includes(route)
              : route === item.route;

            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                title={isCollapsed ? item.label : undefined}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
                } ${
                  isActive
                    ? 'bg-[#172554] text-white'
                    : 'text-slate-600 hover:text-[#172554] hover:bg-slate-100/80'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`}
                  aria-hidden="true"
                />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}

          {/* Item 9: Logout */}
          {isAuthenticated ? (
            <button
              type="button"
              disabled={authLoading}
              onClick={() => {
                setMobileMenuOpen(false);
                void signOutUser();
              }}
              title={isCollapsed ? 'Logout' : undefined}
              aria-label="Logout"
              className={`w-full flex items-center rounded-lg text-sm font-medium text-slate-600 hover:text-[#172554] hover:bg-slate-100/80 transition-colors duration-150 whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
              }`}
            >
              <LogOut className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
              {!isCollapsed && (
                <span>{authLoading ? 'Logging out...' : 'Logout'}</span>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('/login')}
              title={isCollapsed ? 'Sign In' : undefined}
              aria-label="Sign In"
              className={`w-full flex items-center rounded-lg text-sm font-medium text-[#4F46E5] hover:bg-indigo-50 transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
              }`}
            >
              <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
              {!isCollapsed && <span>Sign In</span>}
            </button>
          )}
        </nav>

        {/* Bottom Footer: Admin Workspace (admins only) + Compact Profile Summary */}
        <div className="p-2.5 border-t border-slate-200 space-y-2 shrink-0">
          {isAuthenticated && isAdminUser && (
            <button
              type="button"
              onClick={() => handleNav('/admin')}
              title={isCollapsed ? 'Admin Workspace' : undefined}
              aria-label="Admin Workspace"
              className={`w-full flex items-center rounded-lg text-xs font-medium text-slate-600 hover:text-[#172554] hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer ${
                isCollapsed ? 'justify-center px-2 py-2' : 'gap-2.5 px-3 py-2'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#4F46E5] shrink-0" aria-hidden="true" />
              {!isCollapsed && <span>Admin Workspace</span>}
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNav('/profile')}
            title={isCollapsed ? profile.fullName : undefined}
            className={`w-full flex items-center rounded-lg bg-slate-50/80 hover:bg-slate-100/80 transition-colors cursor-pointer ${
              isCollapsed ? 'justify-center p-2' : 'gap-2.5 p-2 text-left'
            }`}
          >
            <VisualAsset
              src={profile.avatarUrl}
              alt={`${profile.fullName} avatar`}
              fallbackTitle={profile.fullName}
              className="w-8 h-8 rounded-full shrink-0"
            />
            {!isCollapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#172554] truncate">
                  {isAuthenticated ? profile.fullName : 'Guest Preview'}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {profile.currentSkillLevel} Level
                </p>
              </div>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Collapsible Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 h-screen transition-all duration-150 ${
          sidebarCollapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:text-[#172554] hover:bg-slate-100 cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="text-slate-500 hover:text-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
              >
                CareerPilot
              </button>
              <span className="text-slate-300" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-[#172554] truncate">
                {breadcrumbLabel ?? title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!isAuthenticated && authReady && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#4F46E5] hover:text-[#172554] whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign in with Google</span>
              </button>
            )}
            {primaryAction}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-6xl w-full mx-auto">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172554]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-2xl">
                  {subtitle}
                </p>
              )}
            </div>
            {headerAction && <div className="shrink-0">{headerAction}</div>}
          </div>

          {syncError && (
            <div
              role="alert"
              className={`mb-6 p-4 rounded-lg border text-xs sm:text-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                syncError.category === 'offline' || !isOnline
                  ? 'bg-amber-50 border-amber-200 text-amber-900'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 font-semibold">
                  {syncError.category === 'offline' || !isOnline ? (
                    <WifiOff className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                  ) : null}
                  <span>{syncError.title}</span>
                </div>
                <p className="break-words">{syncError.message}</p>
                {syncError.category === 'quota' && (
                  <p>
                    Daily free-tier quota resets at midnight Pacific.{' '}
                    <a
                      href="https://console.firebase.google.com/project/elaborate-cocoa-1c43l/firestore/databases/ai-studio-careerpilot-6925a291-9c76-4b09-9a91-e8fe814e4858/data?openUpgradeDialog=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium"
                    >
                      View Firestore quota details
                    </a>
                  </p>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {(syncError.retryable || syncError.category === 'offline') && isAuthenticated && (
                  <button
                    type="button"
                    disabled={syncingData}
                    onClick={() => void retryCloudSync()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-300 text-xs font-medium text-[#172554] hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${syncingData ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{syncingData ? 'Retrying...' : 'Retry Sync'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearSyncError}
                  className="text-xs font-medium underline shrink-0 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {!syncError && isAuthenticated && !isOnline && (
            <div
              role="status"
              className="mb-6 p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2">
                <WifiOff className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>
                  Your browser appears offline. Cloud sync will resume automatically when your connection returns.
                </span>
              </div>
              <button
                type="button"
                disabled={syncingData}
                onClick={() => void retryCloudSync()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-300 text-xs font-medium text-[#172554] hover:bg-slate-50 disabled:opacity-50 shrink-0 cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${syncingData ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{syncingData ? 'Retrying...' : 'Retry Sync'}</span>
              </button>
            </div>
          )}

          {authError && (
            <div
              role="alert"
              className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="font-semibold">Authentication notice</p>
                <p className="break-words">{authError}</p>
              </div>
              <button
                type="button"
                onClick={clearAuthError}
                className="text-xs font-medium underline shrink-0 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {!authReady || (syncingData && !hasLoadedCloudProfile) || simulatedViewState === 'loading' ? (
            <LoadingSkeleton rows={4} />
          ) : simulatedViewState === 'error' ? (
            <ErrorState onRetry={() => setSimulatedViewState('normal')} />
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}
