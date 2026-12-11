import React, { useMemo, useState } from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/StateDisplay';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { SAMPLE_PROJECT_IDEAS } from '../data/sampleData';
import { SkillLevel } from '../types/careerpilot';

export function ProjectIdeasPage() {
  const { domains, activeDomain, profile, navigate } = useAppState();
  const [selectedDomainId, setSelectedDomainId] = useState<string>(activeDomain.id);
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | SkillLevel>('All');

  const filteredIdeas = useMemo(() => {
    return SAMPLE_PROJECT_IDEAS.filter((idea) => {
      const matchesDomain =
        selectedDomainId === 'all' || idea.domainId === selectedDomainId;
      const matchesDifficulty =
        difficultyFilter === 'All' || idea.difficulty === difficultyFilter;
      return matchesDomain && matchesDifficulty;
    });
  }, [selectedDomainId, difficultyFilter]);

  const getDomainTitle = (domainId: string) =>
    domains.find((d) => d.id === domainId)?.title ?? 'General Learning';

  return (
    <StudentLayout
      title="Project Ideas"
      subtitle={`Skill-building project suggestions for ${getDomainTitle(
        selectedDomainId === 'all' ? activeDomain.id : selectedDomainId
      )} (${profile.currentSkillLevel} Level).`}
      primaryAction={
        <Button variant="outline" size="sm" onClick={() => navigate('/roadmap')}>
          View My Roadmap
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Filter Controls */}
        <SurfaceCard padding="md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="project-idea-domain" className="text-xs font-medium text-slate-600">
                Career Domain:
              </label>
              <select
                id="project-idea-domain"
                value={selectedDomainId}
                onChange={(e) => setSelectedDomainId(e.target.value)}
                className="min-h-[38px] px-3 py-1.5 text-sm font-medium bg-white border border-slate-200 rounded-lg text-[#172554] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              >
                <option value={activeDomain.id}>
                  Active Track: {activeDomain.title}
                </option>
                <option value="all">All Career Domains</option>
                {domains
                  .filter((d) => d.id !== activeDomain.id)
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficultyFilter(lvl)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    difficultyFilter === lvl
                      ? 'bg-[#172554] text-white border-[#172554]'
                      : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </SurfaceCard>

        {filteredIdeas.length === 0 ? (
          <EmptyState
            title="No project ideas match this filter"
            description="Reset the difficulty filter or view all levels to inspect suggested learning projects."
            actionLabel="Show All Difficulties"
            onAction={() => setDifficultyFilter('All')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredIdeas.map((idea) => (
              <SurfaceCard
                key={idea.id}
                padding="md"
                hoverable
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {getDomainTitle(idea.domainId)} · {idea.difficulty}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-start gap-2.5">
                    <Lightbulb
                      className="w-4 h-4 text-[#4F46E5] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <h2 className="font-display text-base font-bold text-[#172554]">
                      {idea.title}
                    </h2>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {idea.description}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-3">
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-[#172554]">Skills practiced: </span>
                    {idea.skillsRequired.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate('/roadmap')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#4F46E5] hover:text-[#172554] cursor-pointer"
                  >
                    <span>Review matching roadmap skills</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </SurfaceCard>
            ))}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
