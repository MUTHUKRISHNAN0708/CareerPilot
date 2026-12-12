import React, { useState } from 'react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';

export function SettingsPage() {
  const { isAuthenticated } = useAppState();
  const [digestReminders, setDigestReminders] = useState(true);

  return (
    <StudentLayout
      title="Settings"
      subtitle="Manage your student learning preferences."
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
      </div>
    </StudentLayout>
  );
}
