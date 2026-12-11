import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { EmptyState, SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { SAMPLE_PRACTICE_CHALLENGES } from '../data/sampleData';
import { SkillLevel } from '../types/careerpilot';

export function PracticeZonePage() {
  const {
    isAuthenticated,
    profile,
    domains,
    activeDomain,
    completedPracticeIds,
    markPracticeCompleted,
    focusedPracticeId,
    setFocusedPracticeId,
  } = useAppState();

  const [domainScope, setDomainScope] = useState<'active' | 'all'>('active');
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');

  const filteredDrills = useMemo(() => {
    const base = SAMPLE_PRACTICE_CHALLENGES.filter((drill) => {
      const matchesDomain = domainScope === 'all' || drill.domainId === activeDomain.id;
      const matchesLevel = levelFilter === 'All' || drill.level === levelFilter;
      return matchesDomain && matchesLevel;
    });
    return base.length > 0 ? base : SAMPLE_PRACTICE_CHALLENGES;
  }, [domainScope, levelFilter, activeDomain.id]);

  const [selectedId, setSelectedId] = useState<string>(
    () => focusedPracticeId ?? filteredDrills[0]?.id ?? SAMPLE_PRACTICE_CHALLENGES[0].id
  );
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (focusedPracticeId) {
      const target = SAMPLE_PRACTICE_CHALLENGES.find((c) => c.id === focusedPracticeId);
      if (target) {
        if (target.domainId !== activeDomain.id) {
          setDomainScope('all');
        }
        setLevelFilter('All');
        setSelectedId(target.id);
        setChosenOption(null);
        setChecked(false);
      }
      setFocusedPracticeId(null);
    }
  }, [focusedPracticeId, activeDomain.id, setFocusedPracticeId]);

  const activeDrill =
    filteredDrills.find((c) => c.id === selectedId) ??
    SAMPLE_PRACTICE_CHALLENGES.find((c) => c.id === selectedId) ??
    filteredDrills[0];

  const handleSelectDrill = (id: string) => {
    setSelectedId(id);
    setChosenOption(null);
    setChecked(false);
  };

  const handleCheckAnswer = () => {
    if (chosenOption === null || !activeDrill) return;
    setChecked(true);
    if (chosenOption === activeDrill.sampleQuestion.correctIndex) {
      markPracticeCompleted(activeDrill.id);
    }
  };

  const getDomainName = (id: string) =>
    domains.find((d) => d.id === id)?.title ?? 'General';

  return (
    <StudentLayout
      title="Practice Zone"
      subtitle={`Reinforce ${activeDomain.title} (${profile.currentSkillLevel} track) through interactive exercises.`}
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Practice Zone Preview: Sign in to save completed practice exercises to Cloud Firestore."
          />
        )}

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDomainScope('active')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                domainScope === 'active'
                  ? 'bg-[#172554] text-white border-[#172554]'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
              }`}
            >
              {activeDomain.title}
            </button>
            <button
              type="button"
              onClick={() => setDomainScope('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                domainScope === 'all'
                  ? 'bg-[#172554] text-white border-[#172554]'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
              }`}
            >
              All Domains
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                    : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {!activeDrill ? (
          <EmptyState
            title="No practice drills match this filter"
            description="Reset the domain or level filters to practice exercises."
            actionLabel="Show All Drills"
            onAction={() => {
              setDomainScope('all');
              setLevelFilter('All');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Drill Selector List */}
            <div className="lg:col-span-5 space-y-3">
              {filteredDrills.map((drill) => {
                const isSelected = drill.id === activeDrill.id;
                const isDone = completedPracticeIds.includes(drill.id);
                return (
                  <button
                    key={drill.id}
                    type="button"
                    onClick={() => handleSelectDrill(drill.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#4F46E5] ring-1 ring-[#4F46E5]/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        {getDomainName(drill.domainId)} · {drill.level}
                      </span>
                      <StatusIndicator status={isDone ? 'completed' : 'not_started'} />
                    </div>
                    <p className="mt-1.5 font-display text-sm font-semibold text-[#172554]">
                      {drill.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {drill.promptSummary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Drill Stage */}
            <div className="lg:col-span-7">
              <SurfaceCard padding="lg">
                <div className="pb-4 border-b border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#4F46E5]">
                      {activeDrill.conceptFocus} ·{' '}
                      <span className="font-mono tabular-nums">
                        {activeDrill.estimatedMinutes} min
                      </span>
                    </p>
                    <StatusIndicator
                      status={
                        completedPracticeIds.includes(activeDrill.id)
                          ? 'completed'
                          : 'not_started'
                      }
                    />
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#172554]">
                    {activeDrill.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{activeDrill.promptSummary}</p>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-2.5">
                    <HelpCircle
                      className="w-5 h-5 text-[#172554] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm sm:text-base font-medium text-[#1E293B] leading-relaxed">
                      {activeDrill.sampleQuestion.question}
                    </p>
                  </div>

                  <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
                    {activeDrill.sampleQuestion.options.map((opt, idx) => {
                      const isPicked = chosenOption === idx;
                      const isCorrectOption = idx === activeDrill.sampleQuestion.correctIndex;
                      let borderClass = 'border-slate-200 hover:border-slate-300 bg-white';
                      if (checked && isCorrectOption) {
                        borderClass = 'border-[#16A34A] bg-green-50/60';
                      } else if (checked && isPicked && !isCorrectOption) {
                        borderClass = 'border-red-400 bg-red-50/50';
                      } else if (isPicked) {
                        borderClass = 'border-[#4F46E5] bg-indigo-50/40';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setChosenOption(idx);
                            setChecked(false);
                          }}
                          className={`w-full text-left p-3.5 rounded-lg border text-sm transition-colors cursor-pointer flex items-start gap-3 ${borderClass}`}
                        >
                          <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span className="text-[#1E293B] leading-relaxed">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Button
                      variant="primary"
                      size="md"
                      disabled={chosenOption === null}
                      onClick={handleCheckAnswer}
                    >
                      Check Answer
                    </Button>
                    {checked && (
                      <Button
                        variant="ghost"
                        size="md"
                        onClick={() => {
                          setChosenOption(null);
                          setChecked(false);
                        }}
                      >
                        Try Again
                      </Button>
                    )}
                  </div>

                  {checked && (
                    <div
                      className={`p-4 rounded-lg border text-sm ${
                        chosenOption === activeDrill.sampleQuestion.correctIndex
                          ? 'bg-green-50/60 border-green-200 text-slate-800'
                          : 'bg-amber-50/60 border-amber-200 text-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        {chosenOption === activeDrill.sampleQuestion.correctIndex ? (
                          <>
                            <CheckCircle2
                              className="w-4 h-4 text-[#16A34A]"
                              aria-hidden="true"
                            />
                            <span className="text-[#16A34A]">
                              Correct! {isAuthenticated ? 'Saved to Firestore progress.' : 'Marked complete.'}
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                            <span className="text-[#D97706]">Review the concept note below</span>
                          </>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {activeDrill.sampleQuestion.explanation}
                      </p>
                    </div>
                  )}
                </div>
              </SurfaceCard>
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
