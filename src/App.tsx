import React, { useEffect } from 'react';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LoadingSkeleton } from './components/ui/StateDisplay';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { ExploreDomainsPage } from './pages/ExploreDomainsPage';
import { LandingPage } from './pages/LandingPage';
import { LearningResourcesPage } from './pages/LearningResourcesPage';
import { MyRoadmapPage } from './pages/MyRoadmapPage';
import { PracticeAndAssessmentsPage } from './pages/PracticeAndAssessmentsPage';
import { ProfilePage } from './pages/ProfilePage';
import { ProgressPage } from './pages/ProgressPage';
import { SettingsPage } from './pages/SettingsPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { AppRoute } from './types/careerpilot';

const PROTECTED_ROUTES: AppRoute[] = [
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

function CareerPilotRouter() {
  const {
    route,
    navigate,
    authReady,
    syncingData,
    isAuthenticated,
    isAdminUser,
  } = useAppState();
  const isProtected = PROTECTED_ROUTES.includes(route);
  const isAdminRoute = route === '/admin';

  useEffect(() => {
    if (authReady && isProtected && !isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }
    if (authReady && !syncingData && isAdminRoute && isAuthenticated && !isAdminUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [
    authReady,
    syncingData,
    isProtected,
    isAdminRoute,
    isAuthenticated,
    isAdminUser,
    navigate,
  ]);

  if ((isProtected && !authReady) || (isAdminRoute && (!authReady || syncingData))) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <LoadingSkeleton rows={3} />
        </div>
      </div>
    );
  }

  if (isProtected && !isAuthenticated) {
    return <LoginPage />;
  }

  if (isAdminRoute && !isAdminUser) {
    return <StudentDashboardPage />;
  }

  switch (route) {
    case '/':
      return <LandingPage />;
    case '/login':
      return <LoginPage />;
    case '/register':
      return <RegisterPage />;
    case '/dashboard':
      return <StudentDashboardPage />;
    case '/domains':
      return <ExploreDomainsPage />;
    case '/roadmap':
      return <MyRoadmapPage />;
    case '/resources':
      return <LearningResourcesPage />;
    case '/practice':
      return <PracticeAndAssessmentsPage />;
    case '/assessments':
      return <PracticeAndAssessmentsPage initialTab="assessments" />;
    case '/projects':
      return <StudentDashboardPage />;
    case '/progress':
      return <ProgressPage />;
    case '/profile':
      return <ProfilePage />;
    case '/settings':
      return <SettingsPage />;
    case '/admin':
      return <AdminDashboardPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppStateProvider>
        <CareerPilotRouter />
      </AppStateProvider>
    </ErrorBoundary>
  );
}
