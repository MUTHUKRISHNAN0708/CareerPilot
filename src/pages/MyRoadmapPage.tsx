import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Circle,
  ClipboardCheck,
} from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState, SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { TOPIC_ASSESSMENT_MAP } from '../data/assessments';
import {
  getTopicAssessmentId,
  TOPIC_ASSESSMENT_PASS_PERCENT,
} from '../services/assessmentEngine';
import { LearningStatus, RoadmapStage, SkillLevel } from '../types/careerpilot';
import {
  getModuleCompletionStats,
  getStageCompletionStats,
} from '../utils/learningPlan';

const LEVELS: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export function MyRoadmapPage() {
  const {
    isAuthenticated,
    profile,
    domains,
    activeDomain,
    activeDomainStages,
    selectActiveDomain,
    setTopicStatus,
    focusedTopicId,
    setFocusedTopicId,
    setFocusedAssessmentId,
    assessmentResults,
    assessmentAttemptHistory,
    nextIncompleteTopic,
    progressSummary,
    navigate,
  } = useAppState();

  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');

  // Track expanded stages; start with the active/first stage expanded for clarity
  const [expandedStageIds, setExpandedStageIds] = useState<string[]>(() => {
    const initialStageId =
      nextIncompleteTopic?.stage.id ??
      progressSummary.currentStage?.id ??
      activeDomainStages[0]?.id;
    return initialStageId ? [initialStageId] : [];
  });

  // Track expanded topics; start with the next topic expanded
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>(() => {
    const initialTopicId = focusedTopicId ?? nextIncompleteTopic?.topic.id;
    return initialTopicId ? [initialTopicId] : [];
  });

  const topicRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // When switching active domain, expand its first/current stage cleanly
  useEffect(() => {
    if (focusedTopicId) return;
    const defaultStage =
      nextIncompleteTopic?.stage.id ??
      progressSummary.currentStage?.id ??
      activeDomainStages[0]?.id;
    if (defaultStage) {
      setExpandedStageIds((prev) =>
        prev.some((id) => activeDomainStages.some((s) => s.id === id)) ? prev : [defaultStage]
      );
    }
  }, [activeDomain.id, activeDomainStages, focusedTopicId, nextIncompleteTopic, progressSummary.currentStage]);

  // When navigating to a focused topic from Dashboard or Progress, auto-expand its stage & topic
  useEffect(() => {
    if (!focusedTopicId) return;

    setLevelFilter('All');
    const containingStage = activeDomainStages.find((s) =>
      s.topics.some((t) => t.id === focusedTopicId)
    );
    if (containingStage) {
      setExpandedStageIds((prev) =>
        prev.includes(containingStage.id) ? prev : [...prev, containingStage.id]
      );
    }
    setExpandedTopicIds((prev) =>
      prev.includes(focusedTopicId) ? prev : [...prev, focusedTopicId]
    );

    const timer = window.setTimeout(() => {
      const el = topicRefs.current[focusedTopicId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [focusedTopicId, activeDomainStages]);

  const filteredLevels = useMemo(
    () => (levelFilter === 'All' ? LEVELS : [levelFilter]),
    [levelFilter]
  );

  const stagesByLevel = useMemo(() => {
    const grouped: Record<SkillLevel, RoadmapStage[]> = {
      Beginner: [],
      Intermediate: [],
      Advanced: [],
    };
    for (const stage of activeDomainStages) {
      grouped[stage.level].push(stage);
    }
    return grouped;
  }, [activeDomainStages]);

  const visibleStages = useMemo(
    () =>
      levelFilter === 'All'
        ? activeDomainStages
        : activeDomainStages.filter((s) => s.level === levelFilter),
    [activeDomainStages, levelFilter]
  );

  const allVisibleExpanded =
    visibleStages.length > 0 && visibleStages.every((s) => expandedStageIds.includes(s.id));

  const toggleStageExpanded = (stageId: string) => {
    setExpandedStageIds((prev) =>
      prev.includes(stageId) ? prev.filter((id) => id !== stageId) : [...prev, stageId]
    );
  };

  const toggleTopicExpanded = (topicId: string) => {
    const isCurrentlyExpanded = expandedTopicIds.includes(topicId);
    setExpandedTopicIds((prev) =>
      isCurrentlyExpanded ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
    if (focusedTopicId === topicId && isCurrentlyExpanded) {
      setFocusedTopicId(null);
    }
  };

  const toggleExpandAllStages = () => {
    if (allVisibleExpanded) {
      const visibleSet = new Set(visibleStages.map((s) => s.id));
      setExpandedStageIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([...expandedStageIds, ...visibleStages.map((s) => s.id)]);
      setExpandedStageIds(Array.from(merged));
    }
  };

  const handleCompletionToggle = (topicId: string, currentStatus: LearningStatus) => {
    const nextStatus: LearningStatus = currentStatus === 'completed' ? 'not_started' : 'completed';
    setTopicStatus(topicId, nextStatus);
  };

  const renderTopicRow = (topic: RoadmapStage['topics'][number], index: number) => {
    const isExpanded = expandedTopicIds.includes(topic.id);
    const isFocused = focusedTopicId === topic.id;
    const isCompleted = topic.status === 'completed';
    const subtopics = topic.subtopics ?? [];

    return (
      <div
        key={topic.id}
        ref={(el) => {
          topicRefs.current[topic.id] = el;
        }}
        className={`py-4 px-4 sm:px-5 transition-colors ${
          isFocused ? 'bg-indigo-50/50' : isCompleted ? 'bg-emerald-50/20' : 'bg-white'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-3.5">
          <div className="min-w-0 flex-1 space-y-1">
            <button
              type="button"
              onClick={() => toggleTopicExpanded(topic.id)}
              aria-expanded={isExpanded}
              className="flex items-start gap-2.5 text-left cursor-pointer group w-full"
            >
              <span className="font-mono text-xs text-slate-400 tabular-nums mt-0.5 shrink-0">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-sm sm:text-[15px] font-semibold text-[#172554] group-hover:text-[#4F46E5] transition-colors flex-1">
                {topic.title}
              </span>
              {isExpanded ? (
                <ChevronUp
                  className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <ChevronDown
                  className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
            </button>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
              {topic.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 pl-6 md:pl-0">
            <select
              aria-label={`Learning status for ${topic.title}`}
              value={topic.status}
              onChange={(e) => setTopicStatus(topic.id, e.target.value as LearningStatus)}
              className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            >
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <button
              type="button"
              onClick={() => handleCompletionToggle(topic.id, topic.status)}
              aria-pressed={isCompleted}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-[#16A34A] text-white border-[#16A34A] hover:bg-green-700'
                  : 'bg-white text-[#172554] border-slate-200 hover:border-[#4F46E5] hover:text-[#4F46E5]'
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Circle className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              )}
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-3.5 ml-6 pt-3.5 border-t border-slate-100 space-y-3">
            <div>
              <p className="text-xs font-semibold text-[#172554] mb-2">Subtopics</p>
              {subtopics.length > 0 ? (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                  {subtopics.map((sub, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {sub}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500">
                  Core concepts covered in the topic explanation above.
                </p>
              )}
            </div>

            {TOPIC_ASSESSMENT_MAP[topic.id] && (
              <div className="pt-2.5 border-t border-slate-100/80 flex flex-wrap items-center justify-between gap-3">
                {(() => {
                  const quizEntry = TOPIC_ASSESSMENT_MAP[topic.id];
                  const qCount = quizEntry.questions.length;
                  const summary = assessmentResults[getTopicAssessmentId(topic.id)];
                  const history = assessmentAttemptHistory[topic.id] ?? [];
                  const bestScore =
                    history.length > 0
                      ? Math.max(...history.map((a) => a.scorePercent))
                      : summary?.scorePercent ?? null;
                  const passed =
                    (bestScore !== null && bestScore >= TOPIC_ASSESSMENT_PASS_PERCENT) ||
                    summary?.status === 'completed';

                  return (
                    <>
                      <span className="text-xs text-slate-500">
                        {bestScore !== null ? (
                          <span
                            className={`font-medium ${
                              passed ? 'text-[#16A34A]' : 'text-[#D97706]'
                            }`}
                          >
                            Topic Quiz: {passed ? 'Passed' : 'Needs Review'} · Best {bestScore}%
                          </span>
                        ) : (
                          `Topic Quiz: ${qCount} questions available`
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setFocusedAssessmentId(getTopicAssessmentId(topic.id));
                          navigate('/assessments');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-[#172554] hover:border-[#4F46E5] hover:text-[#4F46E5] transition-colors cursor-pointer"
                      >
                        <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {bestScore !== null
                            ? `Retake Topic Quiz (${qCount} Qs)`
                            : `Take Topic Quiz (${qCount} Qs)`}
                        </span>
                      </button>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <StudentLayout
      title="My Skill Roadmap"
      subtitle={`Structured Beginner → Intermediate → Advanced skill roadmap for ${activeDomain.title} (${profile.currentSkillLevel} priority).`}
      primaryAction={
        <Button variant="outline" size="sm" onClick={() => navigate('/domains')}>
          Explore Other Domains
        </Button>
      }
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Guest Roadmap Preview: Sign in to save topic and stage completion progress to Cloud Firestore."
          />
        )}

        {/* Track Controls, Level Progress & Filter Bar */}
        <SurfaceCard padding="md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5">
              <label
                htmlFor="roadmap-domain-select"
                className="block text-xs font-medium text-slate-500 mb-1.5"
              >
                Active Domain Track
              </label>
              <select
                id="roadmap-domain-select"
                value={activeDomain.id}
                onChange={(e) => selectActiveDomain(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg text-[#172554] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              >
                {domains.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-slate-500 mb-1.5 tabular-nums">
                Overall Progress ({progressSummary.completedStagesCount}/
                {progressSummary.totalStagesCount} stages completed)
              </p>
              <ProgressBar
                value={progressSummary.completedTopicsCount}
                max={Math.max(1, progressSummary.totalTopicsCount)}
                label={`${progressSummary.completedTopicsCount} of ${progressSummary.totalTopicsCount} topics completed`}
                tone="indigo"
              />
            </div>

            <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-[#172554] text-white border-[#172554]'
                      : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Beginner / Intermediate / Advanced Quick Breakdown */}
          <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4">
            {progressSummary.levelBreakdown.map((lvl) => (
              <button
                key={lvl.level}
                type="button"
                onClick={() =>
                  setLevelFilter((prev) => (prev === lvl.level ? 'All' : lvl.level))
                }
                className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                  levelFilter === lvl.level
                    ? 'border-[#4F46E5] bg-indigo-50/40'
                    : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#172554]">{lvl.level} Level</span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    {lvl.completedTopics}/{lvl.totalTopics} topics
                  </span>
                </div>
                <div className="mt-2">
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
                <p className="mt-1.5 text-[11px] text-slate-500 tabular-nums">
                  {lvl.completedStages}/{lvl.totalStages} stages completed
                </p>
              </button>
            ))}
          </div>
        </SurfaceCard>

        {visibleStages.length === 0 ? (
          <EmptyState
            title="No stages at this level yet"
            description="Switch back to All levels to view the complete roadmap."
            actionLabel="Show All Levels"
            onAction={() => setLevelFilter('All')}
          />
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-slate-500 tabular-nums">
                Showing {visibleStages.length} {visibleStages.length === 1 ? 'stage' : 'stages'} ·
                Click any stage or topic to expand or collapse
              </p>
              <button
                type="button"
                onClick={toggleExpandAllStages}
                className="text-xs font-medium text-[#4F46E5] hover:text-[#172554] cursor-pointer"
              >
                {allVisibleExpanded ? 'Collapse All Stages' : 'Expand All Stages'}
              </button>
            </div>

            {filteredLevels.map((level) => {
              const levelStages = stagesByLevel[level];
              if (levelStages.length === 0) return null;
              const levelSummary = progressSummary.levelBreakdown.find((l) => l.level === level);

              return (
                <section key={level} aria-label={`${level} Level`} className="space-y-3.5">
                  {/* Clear Learning Level Section Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#172554]">
                        {level} Level
                      </h2>
                      <p className="text-xs text-slate-500">
                        {level === 'Beginner'
                          ? 'Foundations and core concepts starting from zero prior knowledge'
                          : level === 'Intermediate'
                            ? 'Core technical frameworks, APIs, state management, and practical integration'
                            : 'Security, testing, optimization, workflows, and production deployment'}
                      </p>
                    </div>
                    {levelSummary && (
                      <span className="font-mono text-xs font-medium text-slate-600 tabular-nums shrink-0">
                        {levelSummary.completedTopics}/{levelSummary.totalTopics} topics ·{' '}
                        {levelSummary.completedStages}/{levelSummary.totalStages} stages
                      </span>
                    )}
                  </div>

                  {/* Stages inside this Level */}
                  <div className="space-y-3">
                    {levelStages.map((stage) => {
                      const stageStats = getStageCompletionStats(stage);
                      const isStageExpanded = expandedStageIds.includes(stage.id);
                      const isSingleModule = stage.modules.length === 1;

                      let runningIndex = 0;

                      return (
                        <div
                          key={stage.id}
                          className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                        >
                          {/* Expandable / Collapsible Stage Header */}
                          <button
                            type="button"
                            onClick={() => toggleStageExpanded(stage.id)}
                            aria-expanded={isStageExpanded}
                            className="w-full px-5 py-4 bg-white hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <span className="mt-0.5 text-slate-400 shrink-0">
                                {isStageExpanded ? (
                                  <ChevronDown className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                                )}
                              </span>
                              <div className="min-w-0 space-y-1">
                                <h3 className="font-display text-base font-bold text-[#172554]">
                                  {stage.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                  {stage.objective}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0 pl-7 md:pl-0">
                              <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                                {stageStats.completedTopics}/{stageStats.totalTopics} topics
                              </span>
                              <StatusIndicator status={stageStats.status} />
                            </div>
                          </button>

                          {/* Topics inside Expanded Stage */}
                          {isStageExpanded && (
                            <div className="border-t border-slate-200/80">
                              {isSingleModule ? (
                                <div className="divide-y divide-slate-100">
                                  {stage.modules[0].topics.map((topic, idx) =>
                                    renderTopicRow(topic, idx)
                                  )}
                                </div>
                              ) : (
                                <div className="divide-y divide-slate-200">
                                  {stage.modules.map((mod) => {
                                    const modStats = getModuleCompletionStats(mod);
                                    return (
                                      <div key={mod.id}>
                                        <div className="px-5 py-2.5 bg-[#F8FAFC] border-b border-slate-100 flex items-center justify-between gap-2">
                                          <span className="text-xs font-semibold text-[#172554]">
                                            {mod.title}
                                          </span>
                                          <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                                            {modStats.completedCount}/{modStats.totalCount} topics
                                          </span>
                                        </div>
                                        <div className="divide-y divide-slate-100">
                                          {mod.topics.map((topic) => {
                                            const row = renderTopicRow(topic, runningIndex);
                                            runningIndex += 1;
                                            return row;
                                          })}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
