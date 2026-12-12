import React, { useMemo } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ListChecks,
  PlayCircle,
  XCircle,
} from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState, SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import {
  buildDashboardRecentActivities,
  computeWeeklyLearningSummary,
  DashboardActivityStatus,
} from '../utils/dashboardMetrics';
import { getStageCompletionStats } from '../utils/learningPlan';

function formatStageHeading(orderIndex: number, title: string): string {
  return /^Stage\s+\d+/i.test(title) ? title : `Stage ${orderIndex}: ${title}`;
}

function ActivityStatusDisplay({ status }: { status: DashboardActivityStatus }) {
  if (status === 'passed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16A34A] whitespace-nowrap shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Passed</span>
      </span>
    );
  }
  if (status === 'failed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DC2626] whitespace-nowrap shrink-0">
        <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Failed</span>
      </span>
    );
  }
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16A34A] whitespace-nowrap shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Completed</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4F46E5] whitespace-nowrap shrink-0">
      <PlayCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>In Progress</span>
    </span>
  );
}

export function StudentDashboardPage() {
  const {
    navigate,
    isAuthenticated,
    profile,
    activeDomain,
    activeDomainStages,
    topicProgressMap,
    practiceProgressMap,
    assessmentResults,
    assessmentAttemptHistory,
    todayPlan,
    nextIncompleteTopic,
    progressSummary,
    toggleDailyPlanItem,
    resumeLesson,
    openDailyPlanTask,
    simulatedViewState,
    setSimulatedViewState,
  } = useAppState();

  const allTopicsCompleted = nextIncompleteTopic === null && progressSummary.totalTopicsCount > 0;

  const currentStage =
    nextIncompleteTopic?.stage ??
    progressSummary.currentStage ??
    activeDomainStages[activeDomainStages.length - 1];

  const currentStageStats = useMemo(
    () => (currentStage ? getStageCompletionStats(currentStage) : null),
    [currentStage]
  );

  const currentStageRemaining = currentStageStats
    ? Math.max(0, currentStageStats.totalTopics - currentStageStats.completedTopics)
    : 0;

  const currentStageNextTopic = useMemo(() => {
    if (!currentStage) return null;
    return (
      currentStage.topics.find((t) => t.status === 'in_progress') ??
      currentStage.topics.find((t) => t.status !== 'completed') ??
      null
    );
  }, [currentStage]);

  const currentStageIndex = currentStage
    ? activeDomainStages.findIndex((s) => s.id === currentStage.id)
    : 0;

  const upcomingStages = activeDomainStages.slice(
    Math.max(0, currentStageIndex + 1),
    Math.max(0, currentStageIndex + 4)
  );

  const nextModule = nextIncompleteTopic
    ? nextIncompleteTopic.stage.modules.find(
        (m) => m.id === nextIncompleteTopic.topic.moduleId
      )
    : undefined;

  const weeklySummary = useMemo(
    () =>
      computeWeeklyLearningSummary({
        topicProgressMap,
        practiceProgressMap,
        assessmentResults,
        assessmentAttemptHistory,
      }),
    [topicProgressMap, practiceProgressMap, assessmentResults, assessmentAttemptHistory]
  );

  const dashboardRecentActivities = useMemo(
    () =>
      buildDashboardRecentActivities({
        topicProgressMap,
        practiceProgressMap,
        assessmentResults,
        assessmentAttemptHistory,
        maxItems: 8,
      }),
    [topicProgressMap, practiceProgressMap, assessmentResults, assessmentAttemptHistory]
  );

  const handleHeaderContinue = () => {
    if (nextIncompleteTopic) {
      resumeLesson(nextIncompleteTopic.topic.id);
    } else {
      navigate('/roadmap');
    }
  };

  const handleContinueCurrentStage = () => {
    if (currentStageNextTopic) {
      resumeLesson(currentStageNextTopic.id);
    } else if (nextIncompleteTopic) {
      resumeLesson(nextIncompleteTopic.topic.id);
    } else {
      navigate('/roadmap');
    }
  };

  const inProgressQueueCount = todayPlan.filter((item) => item.status === 'in_progress').length;

  return (
    <StudentLayout
      title={`Welcome back, ${profile.fullName}`}
      breadcrumbLabel="Dashboard"
      subtitle={`${activeDomain.title} · ${profile.currentSkillLevel} Level`}
      headerAction={
        nextIncompleteTopic ? (
          <Button variant="secondary" size="lg" onClick={handleHeaderContinue}>
            Open Next Topic
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#16A34A]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>All roadmap topics completed</span>
            </span>
            <Button variant="outline" size="md" onClick={() => navigate('/roadmap')}>
              Review Roadmap
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        )
      }
    >
      <div className="space-y-8">
        {!isAuthenticated && <SampleDataNotice />}

        {simulatedViewState === 'empty' ? (
          <EmptyState
            title="No dashboard activity recorded yet"
            description="Start your first roadmap topic or practice exercise to see your progress and activity history here."
            actionLabel="Open My Roadmap"
            onAction={() => {
              setSimulatedViewState('normal');
              navigate('/roadmap');
            }}
          />
        ) : (
          <>
            {/* 2 & 3. Overall Roadmap Progress + Current Roadmap Stage */}
            <section
              aria-label="Learning overview"
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              <SurfaceCard padding="md" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500">
                      Overall Roadmap Progress
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-[#172554] tabular-nums">
                      {progressSummary.overallProgressPercent}%
                    </p>
                  </div>

                  <div className="mt-3">
                    <ProgressBar
                      value={progressSummary.completedTopicsCount}
                      max={Math.max(1, progressSummary.totalTopicsCount)}
                      label={`${activeDomain.title} completion`}
                      showValueText={false}
                      tone={allTopicsCompleted ? 'success' : 'indigo'}
                    />
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-slate-500">Roadmap Topics</p>
                    <p className="mt-0.5 font-mono font-semibold text-[#172554] tabular-nums">
                      {progressSummary.completedTopicsCount} / {progressSummary.totalTopicsCount}{' '}
                      completed
                    </p>
                    {progressSummary.inProgressTopicsCount > 0 && (
                      <p className="mt-0.5 text-[11px] text-[#4F46E5] tabular-nums">
                        {progressSummary.inProgressTopicsCount} in progress
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-slate-500">Roadmap Stages</p>
                    <p className="mt-0.5 font-mono font-semibold text-[#172554] tabular-nums">
                      {progressSummary.completedStagesCount} / {progressSummary.totalStagesCount}{' '}
                      completed
                    </p>
                  </div>
                </div>
              </SurfaceCard>

              <SurfaceCard padding="md" className="flex flex-col justify-between">
                {currentStage && currentStageStats ? (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-500">
                          Current Roadmap Stage
                        </span>
                        <span className="font-medium text-[#4F46E5]">
                          {currentStage.level} Level
                        </span>
                      </div>

                      <h2 className="mt-1.5 font-display text-lg font-bold text-[#172554]">
                        {formatStageHeading(currentStage.orderIndex, currentStage.title)}
                      </h2>

                      <div className="mt-3">
                        <ProgressBar
                          value={currentStageStats.completedTopics}
                          max={Math.max(1, currentStageStats.totalTopics)}
                          label={`Stage ${currentStage.orderIndex} topic completion`}
                          showValueText={false}
                          tone={allTopicsCompleted ? 'success' : 'navy'}
                        />
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-slate-600 tabular-nums space-y-0.5">
                        <p className="font-mono font-semibold text-[#172554]">
                          {currentStageStats.completedTopics} / {currentStageStats.totalTopics}{' '}
                          topics completed
                        </p>
                        <p className="text-slate-500">
                          {currentStageRemaining === 0
                            ? 'Stage completed'
                            : `${currentStageRemaining} ${
                                currentStageRemaining === 1 ? 'topic' : 'topics'
                              } remaining`}
                        </p>
                      </div>

                      <Button
                        variant={allTopicsCompleted ? 'outline' : 'primary'}
                        size="sm"
                        onClick={handleContinueCurrentStage}
                      >
                        {allTopicsCompleted ? 'Review Roadmap' : 'Continue Learning'}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-slate-500">
                    Select a career domain to view your current roadmap stage.
                  </p>
                )}
              </SurfaceCard>
            </section>

            {/* 4, 5, 6: Main Learning Workspace */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column (7 cols): Next Roadmap Topic + Today's Roadmap Schedule */}
              <div className="lg:col-span-7 space-y-6">
                {/* 4. Next Roadmap Topic */}
                {nextIncompleteTopic ? (
                  <SurfaceCard padding="lg">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#4F46E5]">Next Roadmap Topic</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {formatStageHeading(
                          nextIncompleteTopic.stage.orderIndex,
                          nextIncompleteTopic.stage.title
                        )}
                      </span>
                      {nextModule && nextModule.title !== nextIncompleteTopic.stage.title && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{nextModule.title}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>
                        {nextIncompleteTopic.topic.level ?? nextIncompleteTopic.stage.level} Level
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-bold text-[#172554]">
                      {nextIncompleteTopic.topic.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {nextIncompleteTopic.topic.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        {(nextIncompleteTopic.topic.subtopics?.length ?? 0) > 0 && (
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                            {nextIncompleteTopic.topic.subtopics?.length} subtopics
                          </span>
                        )}
                        <StatusIndicator
                          status={
                            nextIncompleteTopic.topic.status === 'in_progress'
                              ? 'in_progress'
                              : 'not_started'
                          }
                        />
                      </div>

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => resumeLesson(nextIncompleteTopic.topic.id)}
                      >
                        Open in Roadmap
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </SurfaceCard>
                ) : (
                  <SurfaceCard padding="lg">
                    <p className="text-xs font-semibold text-[#16A34A]">Roadmap Completed</p>
                    <h2 className="mt-1 font-display text-xl font-bold text-[#172554]">
                      All skill topics in {activeDomain.title} are completed
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Every Beginner, Intermediate, and Advanced topic in your current track is
                      marked completed. Review your progress breakdown or explore another domain.
                    </p>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                      <Button variant="outline" size="sm" onClick={() => navigate('/domains')}>
                        Explore Domains
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => navigate('/progress')}>
                        View Progress
                      </Button>
                    </div>
                  </SurfaceCard>
                )}

                {/* 5. Today's Roadmap Schedule */}
                <SurfaceCard padding="md">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h2 className="font-display text-base font-semibold text-[#172554]">
                        Today&apos;s Roadmap Schedule
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Sequential unfinished topics from {activeDomain.title}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-600 tabular-nums shrink-0">
                      {todayPlan.length === 0
                        ? 'Queue complete'
                        : `${todayPlan.length} ${todayPlan.length === 1 ? 'topic' : 'topics'}${
                            inProgressQueueCount > 0 ? ` · ${inProgressQueueCount} active` : ''
                          }`}
                    </span>
                  </div>

                  {todayPlan.length === 0 ? (
                    <p className="py-6 text-xs text-slate-500 text-center">
                      All topics in this domain roadmap are completed.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {todayPlan.map((item) => {
                        const isChecked = item.status === 'completed';
                        return (
                          <div
                            key={item.id}
                            className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <button
                              type="button"
                              onClick={() => toggleDailyPlanItem(item.id)}
                              aria-label={`Mark ${item.title} as ${
                                isChecked ? 'not started' : 'completed'
                              }`}
                              className="flex items-start gap-3 text-left min-w-0 cursor-pointer group flex-1"
                            >
                              <CheckCircle2
                                className={`w-4 h-4 mt-0.5 shrink-0 transition-colors ${
                                  isChecked
                                    ? 'text-[#16A34A]'
                                    : 'text-slate-300 group-hover:text-[#16A34A]'
                                }`}
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p
                                  className={`text-sm font-medium ${
                                    isChecked ? 'line-through text-slate-400' : 'text-[#1E293B]'
                                  }`}
                                >
                                  {item.title}
                                </p>
                                {item.stageLabel && (
                                  <p className="text-xs text-slate-500 mt-0.5">
                                    {item.stageLabel}
                                  </p>
                                )}
                              </div>
                            </button>

                            <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0 shrink-0">
                              <StatusIndicator
                                status={
                                  item.status === 'completed'
                                    ? 'completed'
                                    : item.status === 'in_progress'
                                      ? 'in_progress'
                                      : 'not_started'
                                }
                              />
                              <button
                                type="button"
                                onClick={() => openDailyPlanTask(item)}
                                className="text-xs font-medium text-[#4F46E5] hover:text-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Open
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </SurfaceCard>
              </div>

              {/* Right Column (5 cols): 6. My Skill Roadmap Overview */}
              <div className="lg:col-span-5">
                <SurfaceCard padding="md">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h2 className="font-display text-base font-semibold text-[#172554]">
                        My Skill Roadmap
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">{activeDomain.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/roadmap')}
                      className="text-xs font-medium text-[#4F46E5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Full Roadmap
                    </button>
                  </div>

                  {/* Current Stage Visibility (concise, non-duplicative) */}
                  {currentStage && (
                    <div className="mt-4 pb-4 border-b border-slate-100 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#4F46E5]">
                          {allTopicsCompleted ? 'Final Stage Completed' : 'Active Stage'} ·{' '}
                          {currentStage.level}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#172554] truncate">
                          {formatStageHeading(currentStage.orderIndex, currentStage.title)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('/roadmap')}
                        className="text-xs font-medium text-slate-600 hover:text-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect
                      </button>
                    </div>
                  )}

                  {/* Beginner, Intermediate and Advanced Summaries */}
                  <div className="mt-4 pb-4 border-b border-slate-100 space-y-3">
                    <p className="text-xs font-medium text-slate-500">Skill Level Summary</p>
                    <div className="space-y-2.5">
                      {progressSummary.levelBreakdown.map((lvl) => (
                        <div key={lvl.level} className="space-y-1">
                          <div className="flex items-center justify-between text-xs gap-2">
                            <span className="font-medium text-[#1E293B]">{lvl.level}</span>
                            <span className="font-mono text-slate-500 tabular-nums">
                              {lvl.completedTopics}/{lvl.totalTopics} topics · {lvl.completedStages}
                              /{lvl.totalStages} stages
                            </span>
                          </div>
                          <ProgressBar
                            value={lvl.completedTopics}
                            max={Math.max(1, lvl.totalTopics)}
                            showValueText={false}
                            tone={
                              lvl.level === 'Beginner'
                                ? 'indigo'
                                : lvl.level === 'Intermediate'
                                  ? 'navy'
                                  : 'success'
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Upcoming Stage Cards */}
                  <div className="mt-4 space-y-3">
                    <p className="text-xs font-medium text-slate-500">Upcoming Stages</p>
                    {upcomingStages.length > 0 ? (
                      <div className="space-y-2">
                        {upcomingStages.map((stage) => {
                          const stats = getStageCompletionStats(stage);
                          return (
                            <button
                              key={stage.id}
                              type="button"
                              onClick={() => {
                                if (stage.topics[0]) {
                                  resumeLesson(stage.topics[0].id);
                                } else {
                                  navigate('/roadmap');
                                }
                              }}
                              className="w-full text-left p-3 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-slate-300 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[#172554] truncate">
                                  {formatStageHeading(stage.orderIndex, stage.title)}
                                </p>
                                <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                                  {stage.level} Level · {stage.topics.length} topics
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                                  {stats.completedTopics}/{stats.totalTopics}
                                </span>
                                <p className="text-[11px] text-[#4F46E5]">
                                  {stats.status === 'completed'
                                    ? 'Done'
                                    : stats.status === 'in_progress'
                                      ? 'Active'
                                      : 'Up next'}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 py-2">
                        {allTopicsCompleted
                          ? 'All roadmap stages in this domain are completed.'
                          : 'You are on the final stage of this domain roadmap.'}
                      </p>
                    )}
                  </div>
                </SurfaceCard>
              </div>
            </section>

            {/* 7 & 8: Weekly Learning Summary and Recent Activity */}
            <section
              aria-label="Weekly summary and recent activity"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2 border-t border-slate-200/80"
            >
              {/* 7. Weekly Learning Summary */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="font-display text-sm font-semibold text-[#172554]">
                      Weekly Summary
                    </h2>
                    <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                      Current week · {weeklySummary.weekRangeLabel}
                    </p>
                  </div>
                  <CalendarDays className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                  <div className="flex items-center justify-between gap-3 py-1.5">
                    <div>
                      <p className="text-xs font-medium text-[#1E293B]">
                        Topics Completed This Week
                      </p>
                      <p className="text-[11px] text-slate-500">Roadmap milestones</p>
                    </div>
                    <span className="font-mono text-base font-bold text-[#172554] tabular-nums shrink-0">
                      {weeklySummary.topicsCompletedThisWeek}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 py-1.5 border-t border-slate-100 sm:border-t-0 lg:border-t">
                    <div>
                      <p className="text-xs font-medium text-[#1E293B]">
                        Practice Completed This Week
                      </p>
                      <p className="text-[11px] text-slate-500">Hands-on exercises</p>
                    </div>
                    <span className="font-mono text-base font-bold text-[#172554] tabular-nums shrink-0">
                      {weeklySummary.practiceCompletedThisWeek}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 py-1.5 border-t border-slate-100 sm:border-t-0 lg:border-t">
                    <div>
                      <p className="text-xs font-medium text-[#1E293B]">
                        Assessments Completed This Week
                      </p>
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        {weeklySummary.assessmentAttemptsThisWeek > 0
                          ? `${weeklySummary.assessmentAttemptsThisWeek} ${
                              weeklySummary.assessmentAttemptsThisWeek === 1
                                ? 'attempt'
                                : 'attempts'
                            } this week`
                          : 'Passed topic quizzes'}
                      </p>
                    </div>
                    <span className="font-mono text-base font-bold text-[#172554] tabular-nums shrink-0">
                      {weeklySummary.assessmentsCompletedThisWeek}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-medium text-slate-600">Weekly Study Hours</p>
                    <p className="text-[11px] text-slate-500">
                      Not tracked — progress is measured by completed work.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap shrink-0">
                    Not tracked
                  </span>
                </div>

                {!weeklySummary.hasAnyWeeklyActivity && (
                  <p className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    No completed topics, practice exercises, or assessments recorded yet for{' '}
                    {weeklySummary.weekRangeLabel}.
                  </p>
                )}
              </div>

              {/* 8. Recent Activity */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="font-display text-sm font-semibold text-[#172554]">
                      Recent Activity
                    </h2>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Latest roadmap topics, practice exercises, and assessment attempts
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/progress')}
                    className="text-xs font-medium text-[#4F46E5] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View Progress
                  </button>
                </div>

                {dashboardRecentActivities.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <p className="text-xs text-slate-500">
                      No learning activity recorded yet. Complete a roadmap topic, practice
                      exercise, or topic quiz to see your timeline here.
                    </p>
                    <div className="flex items-center justify-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => navigate('/roadmap')}
                        className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                      >
                        Open My Roadmap
                      </button>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('/practice')}
                        className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                      >
                        Practice &amp; Assessments
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 mt-1">
                    {dashboardRecentActivities.map((act) => (
                      <div
                        key={act.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#1E293B] truncate">{act.title}</p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-slate-500">
                            <span>{act.activityType}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{act.dateTimeLabel}</span>
                            {act.scoreText && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono font-medium text-[#172554] tabular-nums">
                                  Score: {act.scoreText}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <ActivityStatusDisplay status={act.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </div>
    </StudentLayout>
  );
}
