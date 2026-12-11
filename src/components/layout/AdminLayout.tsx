import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  FolderTree,
  LayoutGrid,
  LogOut,
  Menu,
  Route,
  Users,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

export type AdminSection =
  | 'overview'
  | 'domains'
  | 'roadmaps'
  | 'resources'
  | 'cohorts';

const ADMIN_NAV: {
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Admin Overview', icon: LayoutGrid },
  { id: 'domains', label: 'Domain Catalog', icon: FolderTree },
  { id: 'roadmaps', label: 'Roadmap Templates', icon: Route },
  { id: 'resources', label: 'Learning Hub Curation', icon: BookOpenCheck },
  { id: 'cohorts', label: 'Learner Cohorts', icon: Users },
];

interface AdminLayoutProps {
  activeSection: AdminSection;
  onSelectSection: (section: AdminSection) => void;
  children: React.ReactNode;
}

export function AdminLayout({
  activeSection,
  onSelectSection,
  children,
}: AdminLayoutProps) {
  const { navigate, isAuthenticated, authLoading, signOutUser } = useAppState();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#172554] text-white">
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <BrandLogo inverted onClick={() => navigate('/')} />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
          aria-label="Close admin menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 py-4 border-b border-white/10">
        <p className="text-xs text-indigo-200">Separate Workspace</p>
        <p className="text-sm font-semibold text-white mt-0.5">Curriculum Administration</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Admin navigation">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectSection(item.id);
                setMobileOpen(false);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-1 shrink-0">
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to Student App</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:text-[#172554] hover:bg-slate-100"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-500 whitespace-nowrap">Admin Portal</span>
              <span className="text-slate-300" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-[#172554] truncate">
                {ADMIN_NAV.find((n) => n.id === activeSection)?.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-sm font-medium text-slate-600 hover:text-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Public Site
            </button>
            {isAuthenticated && (
              <Button
                variant="outline"
                size="sm"
                disabled={authLoading}
                onClick={() => void signOutUser()}
                aria-label="Logout"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{authLoading ? 'Logging out...' : 'Logout'}</span>
              </Button>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
