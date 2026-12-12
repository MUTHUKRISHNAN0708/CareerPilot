import React, { useMemo } from 'react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import {
  getDomainAssessmentHierarchy,
  getTopicAssessmentId,
} from '../services/assessmentEngine';
import {
  getModuleCompletionStats,
  getStageCompletionStats,
} from '../utils/learningPlan';

export function ProgressPage() {
  const {
    isAuthenticated,
    profile,
    activeDomain,
    activeDomainStages,
    progressSummary,
    assessmentResults,
    assessmentAttemptHistory,
    navigate,
    setFocusedTopicId,
    setFocusedAssessmentId,
  } = useAppState();

  const hasDistinctModules = progressSummary.totalModulesCount !== progressSummary.totalStagesCount;

  const domainAssessmentHierarchy = useMemo(
    () =>
      getDomainAssessmentHierarchy({
        domainId: activeDomain.id,
        roadmapStagesForDomain: activeDomainStages,
        assessmentResults,
        attemptHistory: assessmentAttemptHistory,
      }),
    [activeDomain.id, activeDomainStages, assessmentResults, assessmentAttemptHistory]
  );

  const topicAssessmentMap = useMemo(() => {
    const map = new Map<
      string,
      { status: 'completed' | 'in_progress' | 'not_started'; scorePercent: number | null }
    >();
    for (const stage of domainAssessmentHierarchy.stages) {
      for (const topic of stage.topics) {
        map.set(topic.topicId, {
          status:
            topic.assessmentStatus === 'completed' || topic.assessmentStatus === 'in_progress'
              ? topic.assessmentStatus
              : 'not_started',
          scorePercent: topic.bestScorePercent ?? topic.latestScorePercent,
        });
      }
    }
    return map;
  }, [domainAssessmentHierarchy]);

  return (
    <StudentLayout
      title="Roadmap Progress"
      subtitle={`Topic, module, stage, and level progress for ${activeDomain.title} (${profile.currentSkillLevel} priority).`}
      primaryAction={
        <Button variant="outline" size="sm" onClick={() => navigate('/roadmap')}>
          Open My Roadmap
        </Button>
      }
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Guest Progress Preview: Sign in to persist completed roadmap topics, modules, and stages in Cloud Firestore."
          />
        )}

        {/* Top KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <SurfaceCard padding="md">
            <p className="text-xs text-slate-500">Topics Completed</p>
            <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
              {progressSummary.completedTopicsCount} / {progressSummary.totalTopicsCount}
            </p>
            <div className="mt-3">
              <ProgressBar
                value={progressSummary.completedTopicsCount}
                max={Math.max(1, progressSummary.totalTopicsCount)}
                showValueText={false}
                tone="indigo"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 tabular-nums">
              {progressSummary.overallProgressPercent}% overall ·{' '}
              {progressSummary.inProgressTopicsCount} in progress
            </p>
          </SurfaceCard>

          <SurfaceCard padding="md">
            {hasDistinctModules ? (
              <>
                <p className="text-xs text-slate-500">Modules Completed</p>
                <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
                  {progressSummary.completedModulesCount} / {progressSummary.totalModulesCount}
                </p>
                <div className="mt-3">
                  <ProgressBar
                    value={progressSummary.completedModulesCount}
                    max={Math.max(1, progressSummary.totalModulesCount)}
                    showValueText={false}
                    tone="navy"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  All topics in a module complete it
                </p>
              </>
            ) : (
              (() => {
                const priorityLvl =
                  progressSummary.levelBreakdown.find(
                    (l) => l.level === profile.currentSkillLevel
                  ) ?? progressSummary.levelBreakdown[0];
                return (
                  <>
                    <p className="text-xs text-slate-500">{priorityLvl.level} Level Topics</p>
                    <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
                      {priorityLvl.completedTopics} / {priorityLvl.totalTopics}
                    </p>
                    <div className="mt-3">
                      <ProgressBar
                        value={priorityLvl.completedTopics}
                        max={Math.max(1, priorityLvl.totalTopics)}
                        showValueText={false}
                        tone="navy"
                      />
                    </div>
                    <p className="mt-2 text-xs text-slate-500 tabular-nums">
                      {priorityLvl.percent}% of {priorityLvl.level.toLowerCase()} track completed
                    </p>
                  </>
                );
              })()
            )}
          </SurfaceCard>

          <SurfaceCard padding="md">
            <p className="text-xs text-slate-500">Stages Completed</p>
            <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
              {progressSummary.completedStagesCount} / {progressSummary.totalStagesCount}
            </p>
            <div className="mt-3">
              <ProgressBar
                value={progressSummary.completedStagesCount}
                max={Math.max(1, progressSummary.totalStagesCount)}
                showValueText={false}
                tone="success"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Beginner, Intermediate &amp; Advanced
            </p>
          </SurfaceCard>
        </div>

        {/* Beginner / Intermediate / Advanced Level Progress */}
        <SurfaceCard padding="lg">
          <h2 className="font-display text-base font-semibold text-[#172554] pb-4 border-b border-slate-100">
            Skill Level Progression ({activeDomain.title})
          </h2>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-5">
            {progressSummary.levelBreakdown.map((lvl) => (
              <div
                key={lvl.level}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#172554]">{lvl.level}</span>
                  <span className="font-mono text-xs font-semibold text-[#4F46E5] tabular-nums">
                    {lvl.percent}%
                  </span>
                </div>
                <ProgressBar
                  value={lvl.completedTopics}
                  max={Math.max(1, lvl.totalTopics)}
                  showValueText={false}
                  tone={lvl.level === 'Beginner' ? 'indigo' : lvl.level === 'Intermediate' ? 'navy' : 'success'}
                />
                <p className="text-xs text-slate-600 tabular-nums">
                  {lvl.completedTopics}/{lvl.totalTopics} topics
                  {hasDistinctModules ? ` · ${lvl.completedModules}/${lvl.totalModules} modules` : ''}{' '}
                  · {lvl.completedStages}/{lvl.totalStages} stages
                </p>
              </div>
            ))}
          </div>
        </SurfaceCard>

        {/* Stage & Module Completion Overview */}
        <SurfaceCard padding="lg">
          <h2 className="font-display text-base font-semibold text-[#172554] pb-4 border-b border-slate-100">
            {hasDistinctModules ? 'Stage & Module Completion' : 'Stage Completion'} ({activeDomain.title})
          </h2>

          <div className="mt-4 space-y-4">
            {activeDomainStages.map((stage) => {
              const stageStats = getStageCompletionStats(stage);
              const isSingleModule =
                stage.modules.length === 1 && stage.modules[0].title === stage.title;

              return (
                <div
                  key={stage.id}
                  className="p-4 rounded-xl border border-slate-200 bg-white space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#4F46E5]">
                        {stage.level} · Stage {String(stage.orderIndex).padStart(2, '0')}
                      </p>
                      <h3 className="text-sm font-bold text-[#172554]">{stage.title}</h3>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        {stageStats.completedTopics}/{stageStats.totalTopics} topics
                        {!isSingleModule
                          ? ` · ${stageStats.completedModules}/${stageStats.totalModules} modules`
                          : ''}
                      </span>
                      <StatusIndicator status={stageStats.status} />
                    </div>
                  </div>

                  <ProgressBar
                    value={stageStats.completedTopics}
                    max={Math.max(1, stageStats.totalTopics)}
                    showValueText={false}
                    tone="indigo"
                  />

                  {!isSingleModule && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                      {stage.modules.map((mod) => {
                        const modStats = getModuleCompletionStats(mod);
                        return (
                          <div
                            key={mod.id}
                            className="px-3 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="font-semibold text-[#1E293B] truncate">{mod.title}</p>
                              <p className="text-slate-500 font-mono tabular-nums mt-0.5">
                                {modStats.completedCount}/{modStats.totalCount} topics (
                                {modStats.percent}%)
                              </p>
                            </div>
                            <StatusIndicator status={modStats.status} />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </SurfaceCard>

        {/* Detailed Topic Breakdown Table */}
        <SurfaceCard padding="lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <h2 className="font-display text-base font-semibold text-[#172554]">
              Topic-by-Topic Roadmap Status ({activeDomain.title})
            </h2>
            <p className="text-xs font-mono text-slate-500 tabular-nums">
              Topic assessments passed: {domainAssessmentHierarchy.passedTopicsCount} /{' '}
              {domainAssessmentHierarchy.totalTopicsCount}
            </p>
          </div>

          <div className="overflow-x-auto mt-2">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 pr-4 font-medium">Stage &amp; Topic</th>
                  <th className="py-3 px-4 font-medium">Level</th>
                  <th className="py-3 px-4 font-medium">Topic Assessment</th>
                  <th className="py-3 pl-4 font-medium text-right">Roadmap Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeDomainStages.flatMap((stage) =>
                  stage.modules.flatMap((mod) =>
                    mod.topics.map((topic) => {
                      const quizInfo = topicAssessmentMap.get(topic.id);
                      const score = quizInfo?.scorePercent ?? null;
                      const quizStatus = quizInfo?.status ?? 'not_started';

                      return (
                        <tr key={topic.id} className="hover:bg-slate-50/70">
                          <td className="py-3 pr-4">
                            <p className="text-[11px] font-medium text-[#4F46E5]">
                              {mod.title === stage.title
                                ? stage.title
                                : `Stage ${stage.orderIndex} · ${mod.title}`}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setFocusedTopicId(topic.id);
                                navigate('/roadmap');
                              }}
                              className="font-medium text-[#1E293B] hover:text-[#4F46E5] text-left cursor-pointer"
                            >
                              {topic.title}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-600">{stage.level}</td>
                          <td className="py-3 px-4 text-xs">
                            <div className="flex flex-wrap items-center gap-2">
                              {quizStatus === 'completed' ? (
                                <span className="font-semibold text-[#16A34A] font-mono tabular-nums">
                                  Passed{score !== null ? ` · ${score}%` : ''}
                                </span>
                              ) : quizStatus === 'in_progress' ? (
                                <span className="font-semibold text-[#D97706] font-mono tabular-nums">
                                  Needs Review{score !== null ? ` · ${score}%` : ''}
                                </span>
                              ) : (
                                <span className="text-slate-500">Not attempted</span>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  setFocusedAssessmentId(getTopicAssessmentId(topic.id));
                                  navigate('/assessments');
                                }}
                                className="text-[#4F46E5] hover:underline font-medium cursor-pointer"
                              >
                                {quizStatus === 'not_started' ? 'Take Quiz' : 'Retake'}
                              </button>
                            </div>
                          </td>
                          <td className="py-3 pl-4 text-right">
                            <div className="inline-flex justify-end">
                              <StatusIndicator status={topic.status} />
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )
                )}
              </tbody>
            </table>
          </div>
        </SurfaceCard>
      </div>
    </StudentLayout>
  );
}
