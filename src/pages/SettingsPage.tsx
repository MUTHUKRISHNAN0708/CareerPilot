import React, { useState } from 'react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';

export function SettingsPage() {
  const {
    isAuthenticated,
    simulatedViewState,
    setSimulatedViewState,
  } = useAppState();
  const [digestReminders, setDigestReminders] = useState(true);

  return (
    <StudentLayout
      title="Settings"
      subtitle="Workspace preferences and UI state inspection controls."
    >
      <div className="space-y-6 max-w-3xl">
        {!isAuthenticated && <SampleDataNotice compact />}

        <SurfaceCard padding="lg">
          <h2 className="font-display text-base font-semibold text-[#172554] pb-4 border-b border-slate-100">
            Learning Preferences
          </h2>

          <div className="mt-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#1E293B]">Roadmap Reminders</p>
              <p className="text-xs text-slate-500">
                Browser preference for roadmap reminder prompts
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={digestReminders}
              onClick={() => setDigestReminders((v) => !v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                digestReminders
                  ? 'bg-[#172554] text-white border-[#172554]'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {digestReminders ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </SurfaceCard>

        <SurfaceCard padding="lg">
          <h2 className="font-display text-base font-semibold text-[#172554] pb-3 border-b border-slate-100">
            UI State Inspection
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            Test the reusable loading skeleton and error recovery states across student workspace
            views.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(['normal', 'loading', 'error'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSimulatedViewState(mode)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border capitalize transition-colors cursor-pointer ${
                  simulatedViewState === mode
                    ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {mode} State
              </button>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </StudentLayout>
  );
}
