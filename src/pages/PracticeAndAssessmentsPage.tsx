import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { EmptyState, SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { SAMPLE_ASSESSMENTS, SAMPLE_PRACTICE_CHALLENGES } from '../data/sampleData';
import { AssessmentModule, SkillLevel } from '../types/careerpilot';

type ActiveTab = 'practice' | 'assessments';

export function PracticeAndAssessmentsPage({
  initialTab = 'practice',
}: {
  initialTab?: ActiveTab;
}) {
  const {
    isAuthenticated,
    profile,
    domains,
    activeDomain,
    completedPracticeIds,
    markPracticeCompleted,
    assessmentResults,
    submitAssessmentAttempt,
    focusedPracticeId,
    setFocusedPracticeId,
    focusedAssessmentId,
    setFocusedAssessmentId,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    focusedAssessmentId ? 'assessments' : initialTab
  );
  const [domainScope, setDomainScope] = useState<'active' | 'all'>('active');
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');

  // Practice state
  const filteredDrills = useMemo(() => {
    const base = SAMPLE_PRACTICE_CHALLENGES.filter((drill) => {
      const matchesDomain = domainScope === 'all' || drill.domainId === activeDomain.id;
      const matchesLevel = levelFilter === 'All' || drill.level === levelFilter;
      return matchesDomain && matchesLevel;
    });
    return base.length > 0 ? base : SAMPLE_PRACTICE_CHALLENGES;
  }, [domainScope, levelFilter, activeDomain.id]);

  const [selectedDrillId, setSelectedDrillId] = useState<string>(
    () => focusedPracticeId ?? filteredDrills[0]?.id ?? SAMPLE_PRACTICE_CHALLENGES[0].id
  );
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [checkedDrill, setCheckedDrill] = useState(false);

  // Assessments state
  const filteredAssessments = useMemo(() => {
    const base = SAMPLE_ASSESSMENTS.filter((item) => {
      const matchesDomain = domainScope === 'all' || item.domainId === activeDomain.id;
      const matchesLevel = levelFilter === 'All' || item.level === levelFilter;
      return matchesDomain && matchesLevel;
    });
    return base.length > 0 ? base : SAMPLE_ASSESSMENTS;
  }, [domainScope, levelFilter, activeDomain.id]);

  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentModule | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedAssessment, setSubmittedAssessment] = useState(false);

  useEffect(() => {
    if (initialTab === 'assessments') {
      setActiveTab('assessments');
    }
  }, [initialTab]);

  useEffect(() => {
    if (focusedPracticeId) {
      const target = SAMPLE_PRACTICE_CHALLENGES.find((c) => c.id === focusedPracticeId);
      if (target) {
        setActiveTab('practice');
        if (target.domainId !== activeDomain.id) {
          setDomainScope('all');
        }
        setLevelFilter('All');
        setSelectedDrillId(target.id);
        setChosenOption(null);
        setCheckedDrill(false);
      }
      setFocusedPracticeId(null);
    }
  }, [focusedPracticeId, activeDomain.id, setFocusedPracticeId]);

  useEffect(() => {
    if (focusedAssessmentId) {
      const target = SAMPLE_ASSESSMENTS.find((a) => a.id === focusedAssessmentId);
      if (target) {
        setActiveTab('assessments');
        if (target.domainId !== activeDomain.id) {
          setDomainScope('all');
        }
        setLevelFilter('All');
        setSelectedAssessment(target);
        setAnswers({});
        setSubmittedAssessment(false);
      }
      setFocusedAssessmentId(null);
    }
  }, [focusedAssessmentId, activeDomain.id, setFocusedAssessmentId]);

  const activeDrill =
    filteredDrills.find((c) => c.id === selectedDrillId) ??
    SAMPLE_PRACTICE_CHALLENGES.find((c) => c.id === selectedDrillId) ??
    filteredDrills[0];

  const getDomainTitle = (id: string) =>
    domains.find((d) => d.id === id)?.title ?? 'Core Track';

  const handleSelectDrill = (id: string) => {
    setSelectedDrillId(id);
    setChosenOption(null);
    setCheckedDrill(false);
  };

  const handleCheckDrill = () => {
    if (chosenOption === null || !activeDrill) return;
    setCheckedDrill(true);
    if (chosenOption === activeDrill.sampleQuestion.correctIndex) {
      markPracticeCompleted(activeDrill.id);
    }
  };

  const startAssessment = (assessment: AssessmentModule) => {
    setSelectedAssessment(assessment);
    setAnswers({});
    setSubmittedAssessment(false);
  };

  const activeQuestions = selectedAssessment?.questions ?? [];
  const allAnswered =
    activeQuestions.length > 0 &&
    activeQuestions.every((q) => typeof answers[q.id] === 'number');

  const currentCorrectCount = activeQuestions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const currentScorePercent = Math.round(
    (currentCorrectCount / Math.max(1, activeQuestions.length)) * 100
  );

  const handleSubmitAssessment = () => {
    if (!selectedAssessment || !allAnswered) return;
    setSubmittedAssessment(true);
    submitAssessmentAttempt(
      selectedAssessment.id,
      currentCorrectCount,
      activeQuestions.length
    );
  };

  const completedDomainPracticeCount = SAMPLE_PRACTICE_CHALLENGES.filter(
    (p) => p.domainId === activeDomain.id && completedPracticeIds.includes(p.id)
  ).length;
  const totalDomainPracticeCount = SAMPLE_PRACTICE_CHALLENGES.filter(
    (p) => p.domainId === activeDomain.id
  ).length;

  const completedDomainAssessmentCount = SAMPLE_ASSESSMENTS.filter(
    (a) =>
      a.domainId === activeDomain.id && assessmentResults[a.id]?.status === 'completed'
  ).length;
  const totalDomainAssessmentCount = SAMPLE_ASSESSMENTS.filter(
    (a) => a.domainId === activeDomain.id
  ).length;

  return (
    <StudentLayout
      title="Practice & Assessments"
      subtitle={`Interactive concept exercises and stage checkpoints for ${activeDomain.title} (${profile.currentSkillLevel} Level).`}
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Guest Preview: Sign in to save completed practice exercises and stage assessment scores to Cloud Firestore."
          />
        )}

        {/* Primary Tab Switcher + Scope Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 self-start"
            role="tablist"
            aria-label="Practice and Assessments sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'practice'}
              onClick={() => setActiveTab('practice')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'practice'
                  ? 'bg-white text-[#172554] shadow-sm'
                  : 'text-slate-600 hover:text-[#172554]'
              }`}
            >
              Practice Exercises ({completedDomainPracticeCount}/{totalDomainPracticeCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'assessments'}
              onClick={() => setActiveTab('assessments')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'assessments'
                  ? 'bg-white text-[#172554] shadow-sm'
                  : 'text-slate-600 hover:text-[#172554]'
              }`}
            >
              Stage Assessments ({completedDomainAssessmentCount}/{totalDomainAssessmentCount})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDomainScope((s) => (s === 'active' ? 'all' : 'active'))}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                domainScope === 'active'
                  ? 'bg-[#172554] text-white border-[#172554]'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
              }`}
            >
              {domainScope === 'active' ? activeDomain.title : 'All Domains'}
            </button>

            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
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

        {/* Practice Tab */}
        {activeTab === 'practice' &&
          (!activeDrill ? (
            <EmptyState
              title="No practice drills match this filter"
              description="Reset the filters to view interactive practice exercises."
              actionLabel="Reset Filters"
              onAction={() => {
                setDomainScope('all');
                setLevelFilter('All');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
                          {getDomainTitle(drill.domainId)} · {drill.level}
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
                        if (checkedDrill && isCorrectOption) {
                          borderClass = 'border-[#16A34A] bg-green-50/60';
                        } else if (checkedDrill && isPicked && !isCorrectOption) {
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
                              setCheckedDrill(false);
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
                        onClick={handleCheckDrill}
                      >
                        Check Answer
                      </Button>
                      {checkedDrill && (
                        <Button
                          variant="ghost"
                          size="md"
                          onClick={() => {
                            setChosenOption(null);
                            setCheckedDrill(false);
                          }}
                        >
                          Try Again
                        </Button>
                      )}
                    </div>

                    {checkedDrill && (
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
                                Correct! {isAuthenticated ? 'Saved to Firestore.' : 'Marked complete.'}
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
          ))}

        {/* Assessments Tab */}
        {activeTab === 'assessments' && (
          <div className="space-y-6">
            {selectedAssessment && (
              <SurfaceCard padding="lg" className="border-[#4F46E5]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#4F46E5]">
                      Stage Assessment · {getDomainTitle(selectedAssessment.domainId)} ·{' '}
                      {selectedAssessment.level}
                    </p>
                    <h2 className="font-display text-lg font-bold text-[#172554]">
                      {selectedAssessment.title}
                    </h2>
                    <p className="text-xs text-slate-600">
                      Covers: {selectedAssessment.topicsCovered.join(' · ')} · Passing score: 60%
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedAssessment(null)}
                  >
                    Close
                  </Button>
                </div>

                {activeQuestions.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-600">
                    No questions authored for this checkpoint yet.
                  </p>
                ) : (
                  <div className="mt-5 space-y-6">
                    {activeQuestions.map((q, qIdx) => {
                      const picked = answers[q.id];
                      return (
                        <div key={q.id} className="space-y-2.5">
                          <p className="text-sm font-semibold text-[#1E293B]">
                            {qIdx + 1}. {q.question}
                          </p>
                          <div className="space-y-2">
                            {q.options.map((opt, optIdx) => {
                              const isPicked = picked === optIdx;
                              const isCorrect = optIdx === q.correctIndex;
                              let style = 'border-slate-200 hover:border-slate-300 bg-white';
                              if (submittedAssessment && isCorrect) {
                                style = 'border-[#16A34A] bg-green-50/60';
                              } else if (submittedAssessment && isPicked && !isCorrect) {
                                style = 'border-red-400 bg-red-50/50';
                              } else if (isPicked) {
                                style = 'border-[#4F46E5] bg-indigo-50/40';
                              }

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={submittedAssessment}
                                  onClick={() =>
                                    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                  }
                                  className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${style}`}
                                >
                                  <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  <span className="text-[#1E293B]">{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          {submittedAssessment && (
                            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2">
                              {picked === q.correctIndex ? (
                                <CheckCircle2
                                  className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <XCircle
                                  className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{q.explanation}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      {submittedAssessment ? (
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={`text-sm font-semibold ${
                              currentScorePercent >= 60
                                ? 'text-[#16A34A]'
                                : 'text-[#D97706]'
                            }`}
                          >
                            Score: {currentScorePercent}% ({currentCorrectCount}/
                            {activeQuestions.length}) —{' '}
                            {currentScorePercent >= 60
                              ? isAuthenticated
                                ? 'Passed & saved to Firestore'
                                : 'Passed'
                              : 'Below 60% passing score — review notes and retry'}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setAnswers({});
                              setSubmittedAssessment(false);
                            }}
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            Retake Assessment
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="primary"
                          size="md"
                          disabled={!allAnswered}
                          onClick={handleSubmitAssessment}
                        >
                          Submit Assessment ({Object.keys(answers).length}/
                          {activeQuestions.length})
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </SurfaceCard>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredAssessments.map((item) => {
                const saved = assessmentResults[item.id];
                const currentStatus = saved?.status ?? 'not_started';
                const totalQ = item.questions?.length ?? item.questionCount;

                return (
                  <SurfaceCard
                    key={item.id}
                    padding="md"
                    hoverable
                    className="flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-500">
                          {getDomainTitle(item.domainId)} · {item.level}
                        </span>
                        <StatusIndicator status={currentStatus} />
                      </div>

                      <h2 className="mt-2 font-display text-lg font-bold text-[#172554]">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-xs text-slate-600">
                        Topics: {item.topicsCovered.join(' · ')}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500 font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          {totalQ} questions
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.durationMinutes} min
                        </span>
                        {saved && (
                          <span
                            className={`font-semibold ${
                              saved.status === 'completed' ? 'text-[#16A34A]' : 'text-[#D97706]'
                            }`}
                          >
                            Saved score: {saved.scorePercent}% ({saved.correctCount}/
                            {saved.totalQuestions})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Button
                        variant={currentStatus === 'completed' ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => startAssessment(item)}
                      >
                        {currentStatus === 'completed'
                          ? 'Retake / Review'
                          : currentStatus === 'in_progress'
                            ? 'Retry Checkpoint'
                            : 'Start Assessment'}
                      </Button>
                    </div>
                  </SurfaceCard>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
