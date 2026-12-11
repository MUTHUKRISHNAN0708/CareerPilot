import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Clock, RotateCcw, XCircle } from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { SAMPLE_ASSESSMENTS } from '../data/sampleData';
import { AssessmentModule, SkillLevel } from '../types/careerpilot';

export function AssessmentsPage() {
  const {
    isAuthenticated,
    domains,
    activeDomain,
    assessmentResults,
    submitAssessmentAttempt,
    focusedAssessmentId,
    setFocusedAssessmentId,
  } = useAppState();

  const [domainScope, setDomainScope] = useState<'active' | 'all'>('active');
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');
  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentModule | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (focusedAssessmentId) {
      const target = SAMPLE_ASSESSMENTS.find((a) => a.id === focusedAssessmentId);
      if (target) {
        if (target.domainId !== activeDomain.id) {
          setDomainScope('all');
        }
        setLevelFilter('All');
        setSelectedAssessment(target);
        setAnswers({});
        setSubmitted(false);
      }
      setFocusedAssessmentId(null);
    }
  }, [focusedAssessmentId, activeDomain.id, setFocusedAssessmentId]);

  const filteredAssessments = useMemo(() => {
    const base = SAMPLE_ASSESSMENTS.filter((item) => {
      const matchesDomain = domainScope === 'all' || item.domainId === activeDomain.id;
      const matchesLevel = levelFilter === 'All' || item.level === levelFilter;
      return matchesDomain && matchesLevel;
    });
    return base.length > 0 ? base : SAMPLE_ASSESSMENTS;
  }, [domainScope, levelFilter, activeDomain.id]);

  const getDomainTitle = (id: string) =>
    domains.find((d) => d.id === id)?.title ?? 'Core Track';

  const startAssessment = (assessment: AssessmentModule) => {
    setSelectedAssessment(assessment);
    setAnswers({});
    setSubmitted(false);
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

  const handleSubmit = () => {
    if (!selectedAssessment || !allAnswered) return;
    setSubmitted(true);
    submitAssessmentAttempt(
      selectedAssessment.id,
      currentCorrectCount,
      activeQuestions.length
    );
  };

  return (
    <StudentLayout
      title="Assessments"
      subtitle={`Stage checkpoints for ${activeDomain.title} to verify mastery before advancing.`}
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Guest Checkpoint Preview: Sign in to save assessment scores and mastery status to Cloud Firestore."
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

        {/* Interactive Assessment Runner */}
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
                  Covers: {selectedAssessment.topicsCovered.join(' · ')} · Passing threshold: 60%
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSelectedAssessment(null)}>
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
                          if (submitted && isCorrect) {
                            style = 'border-[#16A34A] bg-green-50/60';
                          } else if (submitted && isPicked && !isCorrect) {
                            style = 'border-red-400 bg-red-50/50';
                          } else if (isPicked) {
                            style = 'border-[#4F46E5] bg-indigo-50/40';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={submitted}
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

                      {submitted && (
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
                  {submitted ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`text-sm font-semibold ${
                          currentScorePercent >= 60 ? 'text-[#16A34A]' : 'text-[#D97706]'
                        }`}
                      >
                        Score: {currentScorePercent}% ({currentCorrectCount}/{activeQuestions.length}) —{' '}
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
                          setSubmitted(false);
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
                      onClick={handleSubmit}
                    >
                      Submit Assessment ({Object.keys(answers).length}/{activeQuestions.length})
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
    </StudentLayout>
  );
}
