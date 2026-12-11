import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ListChecks,
  Target,
} from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { getStageCompletionStats } from '../utils/learningPlan';

export function StudentDashboardPage() {
  const {
    navigate,
    isAuthenticated,
    profile,
    activeDomain,
    activeDomainStages,
    todayPlan,
    nextIncompleteTopic,
    progressSummary,
    toggleDailyPlanItem,
    resumeLesson,
    openDailyPlanTask,
    recentActivities,
  } = useAppState();

  const completedTodayCount = todayPlan.filter((item) => item.status === 'completed').length;

  const currentStage = progressSummary.currentStage ?? activeDomainStages[0];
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
  const hasDistinctModules = progressSummary.totalModulesCount !== progressSummary.totalStagesCount;

  const weeklyGoals = [
    {
      id: 'wg-topics',
      title: 'Roadmap Topics Completed',
      currentValue: progressSummary.completedTopicsCount,
      targetValue: Math.max(1, progressSummary.totalTopicsCount),
      unit: 'topics',
    },
  ];

  const handleHeaderContinue = () => {
    if (nextIncompleteTopic) {
      resumeLesson(nextIncompleteTopic.topic.id);
    } else {
      navigate('/roadmap');
    }
  };

  return (
    <StudentLayout
      title={`Welcome back, ${profile.fullName}`}
      breadcrumbLabel="Dashboard"
      subtitle={`${activeDomain.title} · ${profile.currentSkillLevel} Level`}
      headerAction={
        <Button variant="primary" size="md" onClick={handleHeaderContinue}>
          Open Next Topic
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      }
    >
      <div className="space-y-8">
        {!isAuthenticated && <SampleDataNotice />}

        {/* B. LEARNING OVERVIEW */}
        <section
          aria-label="Learning overview"
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <SurfaceCard padding="md">
            <p className="text-xs font-medium text-slate-500">Overall Roadmap Progress</p>
            <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
              {progressSummary.overallProgressPercent}%
            </p>
            <div className="mt-3">
              <ProgressBar
                value={progressSummary.overallProgressPercent}
                showValueText={false}
                tone="indigo"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 tabular-nums">
              {progressSummary.completedTopicsCount} of {progressSummary.totalTopicsCount} topics
              completed
            </p>
          </SurfaceCard>

          <SurfaceCard padding="md">
            <p className="text-xs font-medium text-slate-500">
              {hasDistinctModules ? 'Modules & Stages' : 'Stages Completed'}
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-[#172554] tabular-nums">
              {hasDistinctModules
                ? progressSummary.completedModulesCount
                : progressSummary.completedStagesCount}{' '}
              <span className="text-sm font-normal text-slate-500">
                / {hasDistinctModules ? `${progressSummary.totalModulesCount} modules` : `${progressSummary.totalStagesCount} stages`}
              </span>
            </p>
            <p className="mt-2 text-xs text-slate-600 tabular-nums">
              {hasDistinctModules
                ? `${progressSummary.completedStagesCount} of ${progressSummary.totalStagesCount} stages completed`
                : `${progressSummary.completedTopicsCount} of ${progressSummary.totalTopicsCount} topics completed`}
            </p>
          </SurfaceCard>

          <SurfaceCard padding="md">
            <p className="text-xs font-medium text-slate-500">Current Roadmap Stage</p>
            <p className="mt-2 font-display text-lg font-bold text-[#172554] truncate">
              {currentStage
                ? `Stage ${currentStage.orderIndex} · ${currentStage.level}`
                : activeDomain.title}
            </p>
            <p className="mt-2 text-xs text-slate-600 truncate tabular-nums">
              {progressSummary.pendingStageTopicsCount}{' '}
              {profile.currentSkillLevel.toLowerCase()}{' '}
              {progressSummary.pendingStageTopicsCount === 1 ? 'topic' : 'topics'} pending
            </p>
          </SurfaceCard>
        </section>

        {/* C, D, E: Main Learning Workspace */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (7 cols): Next Roadmap Topic + Today's Roadmap Schedule */}
          <div className="lg:col-span-7 space-y-6">
            {/* D. NEXT ROADMAP TOPIC */}
            {nextIncompleteTopic ? (
              <SurfaceCard padding="lg">
                <p className="text-xs font-medium text-[#4F46E5]">
                  Next Roadmap Topic · {nextIncompleteTopic.stage.level} ·{' '}
                  {nextIncompleteTopic.stage.title}
                  {nextModule && nextModule.title !== nextIncompleteTopic.stage.title
                    ? ` · ${nextModule.title}`
                    : ''}
                </p>
                <h2 className="mt-1.5 font-display text-xl font-bold text-[#172554]">
                  {nextIncompleteTopic.topic.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {nextIncompleteTopic.topic.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                      {nextIncompleteTopic.topic.subtopics?.length ?? 0} subtopics
                    </span>
                    <StatusIndicator status={nextIncompleteTopic.topic.status} />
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
                <p className="text-xs font-medium text-[#16A34A]">Roadmap Completed</p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#172554]">
                  All skill topics in {activeDomain.title} are completed
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Review your Beginner, Intermediate, and Advanced progression or explore another
                  domain track.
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

            {/* C. TODAY'S ROADMAP SCHEDULE */}
            <SurfaceCard padding="md">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#172554]">
                    Today&apos;s Roadmap Schedule
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Sequential topic queue from {activeDomain.title}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-slate-600 tabular-nums shrink-0">
                  {completedTodayCount}/{todayPlan.length} completed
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
                        className="py-3.5 flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => toggleDailyPlanItem(item.id)}
                          className="flex items-start gap-3 text-left min-w-0 cursor-pointer group"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 transition-colors ${
                              isChecked
                                ? 'text-[#16A34A]'
                                : 'text-slate-300 group-hover:text-slate-400'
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
                              <p className="text-xs text-slate-500 mt-0.5">{item.stageLabel}</p>
                            )}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => openDailyPlanTask(item)}
                          className="text-xs font-medium text-[#4F46E5] hover:text-[#172554] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Open
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </SurfaceCard>
          </div>

          {/* Right Column (5 cols): E. MY SKILL ROADMAP PREVIEW */}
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

              {currentStage && (
                <div className="mt-4 pb-4 border-b border-slate-100 space-y-2.5">
                  {(() => {
                    const stats = getStageCompletionStats(currentStage);
                    return (
                      <>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-[#4F46E5]">
                            Current Stage · {currentStage.level}
                          </span>
                          <span className="font-mono text-slate-500 tabular-nums">
                            {stats.completedTopics}/{stats.totalTopics} topics
                            {hasDistinctModules
                              ? ` · ${stats.completedModules}/${stats.totalModules} modules`
                              : ''}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#172554]">
                          {currentStage.title}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {currentStage.objective}
                        </p>
                        <ProgressBar
                          value={stats.completedTopics}
                          max={Math.max(1, stats.totalTopics)}
                          showValueText={false}
                          tone="indigo"
                        />
                      </>
                    );
                  })()}
                </div>
              )}

              {/* Level Summary */}
              <div className="mt-4 pb-4 border-b border-slate-100 space-y-2.5">
                <p className="text-xs font-medium text-slate-500">Levels Overview</p>
                <div className="space-y-2">
                  {progressSummary.levelBreakdown.map((lvl) => (
                    <div key={lvl.level} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#1E293B]">{lvl.level}</span>
                        <span className="font-mono text-slate-500 tabular-nums">
                          {lvl.completedTopics}/{lvl.totalTopics} topics · {lvl.completedStages}/
                          {lvl.totalStages} stages
                        </span>
                      </div>
                      <ProgressBar
                        value={lvl.completedTopics}
                        max={Math.max(1, lvl.totalTopics)}
                        showValueText={false}
                        tone="navy"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {upcomingStages.length > 0 && (
                <div className="mt-4 space-y-3">
                  <p className="text-xs font-medium text-slate-500">Upcoming Stages</p>
                  <div className="divide-y divide-slate-100">
                    {upcomingStages.map((stage) => {
                      const stats = getStageCompletionStats(stage);
                      return (
                        <div
                          key={stage.id}
                          className="py-2.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#1E293B] truncate">
                              {stage.title}
                            </p>
                            <p className="text-[11px] text-slate-500 tabular-nums">
                              {stage.level}
                              {stage.modules.length > 1 ? ` · ${stage.modules.length} modules` : ''} ·{' '}
                              {stage.topics.length} topics
                            </p>
                          </div>
                          <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                            {stats.completedTopics}/{stats.totalTopics}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </SurfaceCard>
          </div>
        </section>

        {/* G. WEEKLY GOALS AND RECENT ACTIVITY (Compact, visually secondary) */}
        <section
          aria-label="Weekly goals and recent activity"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 border-t border-slate-200/80"
        >
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 className="font-display text-sm font-semibold text-[#172554]">Weekly Goals</h2>
              <Target className="w-4 h-4 text-slate-400" aria-hidden="true" />
            </div>

            <div className="mt-3.5 space-y-3.5">
              {weeklyGoals.map((goal) => (
                <div key={goal.id}>
                  <div className="flex items-center justify-between text-xs mb-1 gap-2">
                    <span className="text-slate-600">{goal.title}</span>
                    <span className="font-mono tabular-nums text-slate-600 shrink-0">
                      {goal.currentValue} / {goal.targetValue} {goal.unit}
                    </span>
                  </div>
                  <ProgressBar
                    value={goal.currentValue}
                    max={goal.targetValue}
                    showValueText={false}
                    tone="navy"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 className="font-display text-sm font-semibold text-[#172554]">Recent Activity</h2>
              <button
                type="button"
                onClick={() => navigate('/progress')}
                className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
              >
                View Progress
              </button>
            </div>

            {recentActivities.length === 0 ? (
              <p className="py-6 text-xs text-slate-500 text-center">
                No completed roadmap topics yet. Mark a roadmap topic or daily schedule item as
                completed to track your activity.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 mt-1">
                {recentActivities.slice(0, 4).map((act) => (
                  <div
                    key={act.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#1E293B] truncate">{act.subject}</p>
                      <p className="text-slate-500">
                        {act.action} · {act.timeLabel}
                      </p>
                    </div>
                    <StatusIndicator status={act.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </StudentLayout>
  );
}
