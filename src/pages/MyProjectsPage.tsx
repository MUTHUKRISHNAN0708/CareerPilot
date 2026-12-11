import React from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';

export function MyProjectsPage() {
  const { domains, projects, toggleProjectMilestone } = useAppState();

  const getDomainTitle = (id: string) =>
    domains.find((d) => d.id === id)?.title ?? 'General';

  return (
    <StudentLayout
      title="My Projects"
      subtitle="Apply roadmap concepts through milestone-based practical builds."
    >
      <div className="space-y-6">
        <SampleDataNotice
          compact
          text="Sample Guided Projects: Check or uncheck milestones below to test local progress tracking in Stage 1 preview."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => {
            const doneCount = project.milestones.filter((m) => m.completed).length;
            return (
              <SurfaceCard key={project.id} padding="lg" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      {getDomainTitle(project.domainId)} · {project.level}
                    </span>
                    <StatusIndicator status={project.status} />
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold text-[#172554]">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {project.learningOutcome}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>{project.skillsPracticed.join(' · ')}</span>
                  </div>

                  <div className="mt-5">
                    <ProgressBar
                      value={doneCount}
                      max={project.milestones.length}
                      label={`Milestones (${doneCount}/${project.milestones.length})`}
                      tone={doneCount === project.milestones.length ? 'success' : 'indigo'}
                    />
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-semibold text-slate-700">Project Milestones</p>
                    {project.milestones.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => toggleProjectMilestone(project.id, m.id)}
                        className="w-full flex items-start gap-2.5 py-1.5 text-left text-sm hover:bg-slate-50 rounded-md px-1.5 -mx-1.5 transition-colors cursor-pointer"
                      >
                        {m.completed ? (
                          <CheckSquare
                            className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            m.completed ? 'text-slate-400 line-through' : 'text-[#1E293B]'
                          }
                        >
                          {m.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </SurfaceCard>
            );
          })}
        </div>
      </div>
    </StudentLayout>
  );
}
