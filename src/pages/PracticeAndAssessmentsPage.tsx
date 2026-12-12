import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  Code2,
  Eye,
  EyeOff,
  History,
  Layers,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Save,
  XCircle,
} from 'lucide-react';
import { StudentLayout } from '../components/layout/StudentLayout';
import { Button } from '../components/ui/Button';
import { EmptyState, SampleDataNotice } from '../components/ui/StateDisplay';
import { StatusIndicator } from '../components/ui/StatusIndicator';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { useAppState } from '../context/AppStateContext';
import { TOPIC_ASSESSMENT_MAP } from '../data/assessments';
import { TOPIC_PRACTICE_BY_ID } from '../data/practice';
import { SAMPLE_PRACTICE_CHALLENGES } from '../data/sampleData';
import {
  extractTopicIdFromAssessmentId,
  getDomainAssessmentHierarchy,
  getPublicTopicQuiz,
  TopicAssessmentSummaryItem,
} from '../services/assessmentEngine';
import {
  clearPracticeDraft,
  getDomainPracticeHierarchy,
  loadPracticeDraft,
  normalizePracticeStatus,
  PRACTICE_FORMAT_LABELS,
  savePracticeDraft,
  TopicPracticeExerciseItem,
  validatePracticeSubmission,
} from '../services/practiceEngine';
import {
  PracticeValidationOutcome,
  PublicTopicQuiz,
  SkillLevel,
  TopicAssessmentSubmissionResult,
  TopicPracticeExercise,
} from '../types/careerpilot';
import { getEffectiveStagesForDomain } from '../utils/learningPlan';

type ActiveTab = 'practice' | 'assessments';
type AssessmentStatusFilter = 'All' | 'Not Started' | 'Passed' | 'Needs Review';
type PracticeStatusFilter = 'All' | 'Not Started' | 'In Progress' | 'Completed';

const MONO_INPUT_FORMATS = new Set([
  'code_challenge',
  'sql_query',
  'debugging',
  'architecture_config',
]);

export function PracticeAndAssessmentsPage({
  initialTab = 'assessments',
}: {
  initialTab?: ActiveTab;
}) {
  const {
    route,
    authUser,
    isAuthenticated,
    profile,
    domains,
    activeDomain,
    roadmapStages,
    practiceProgressMap,
    updateTopicPracticeProgress,
    assessmentResults,
    assessmentAttemptHistory,
    submitTopicAssessment,
    focusedPracticeId,
    setFocusedPracticeId,
    focusedAssessmentId,
    setFocusedAssessmentId,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    focusedPracticeId && !focusedAssessmentId ? 'practice' : initialTab
  );
  const prevRouteRef = useRef(route);

  // Domain selectors & shared difficulty filter
  const [viewedAssessmentDomainId, setViewedAssessmentDomainId] = useState<string>(
    activeDomain.id
  );
  const [viewedPracticeDomainId, setViewedPracticeDomainId] = useState<string>(
    activeDomain.id
  );
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');

  // Assessment filters & state
  const [statusFilter, setStatusFilter] = useState<AssessmentStatusFilter>('All');
  const [collapsedStageIds, setCollapsedStageIds] = useState<Record<string, boolean>>({});
  const [activeQuiz, setActiveQuiz] = useState<PublicTopicQuiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [gradedResult, setGradedResult] =
    useState<TopicAssessmentSubmissionResult | null>(null);
  const [quizError, setQuizError] = useState<string | null>(null);

  // Topic-specific Practice filters & workspace state
  const [practiceStageFilter, setPracticeStageFilter] = useState<string>('All');
  const [practiceTopicFilter, setPracticeTopicFilter] = useState<string>('All');
  const [practiceStatusFilter, setPracticeStatusFilter] =
    useState<PracticeStatusFilter>('All');
  const [collapsedPracticeStageIds, setCollapsedPracticeStageIds] = useState<
    Record<string, boolean>
  >({});
  const [activeExerciseId, setActiveExerciseId] = useState<string | null>(null);
  const [responseText, setResponseText] = useState<string>('');
  const [validationOutcome, setValidationOutcome] =
    useState<PracticeValidationOutcome | null>(null);
  const [revealedHintCount, setRevealedHintCount] = useState<number>(0);
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [practiceNotice, setPracticeNotice] = useState<string | null>(null);
  const [selfReviewChecks, setSelfReviewChecks] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (prevRouteRef.current !== route) {
      prevRouteRef.current = route;
      if (!focusedPracticeId) {
        setActiveTab(initialTab);
      }
    }
  }, [route, initialTab, focusedPracticeId]);

  useEffect(() => {
    setViewedAssessmentDomainId(activeDomain.id);
    setActiveQuiz(null);
    setAnswers({});
    setGradedResult(null);
    setQuizError(null);

    setViewedPracticeDomainId(activeDomain.id);
    setPracticeStageFilter('All');
    setPracticeTopicFilter('All');
    setActiveExerciseId(null);
  }, [activeDomain.id]);

  // Domain -> Stage -> Topic -> Quiz hierarchy (preserved)
  const viewedDomainStages = useMemo(
    () => getEffectiveStagesForDomain(roadmapStages, viewedAssessmentDomainId),
    [roadmapStages, viewedAssessmentDomainId]
  );

  const domainHierarchy = useMemo(
    () =>
      getDomainAssessmentHierarchy({
        domainId: viewedAssessmentDomainId,
        roadmapStagesForDomain: viewedDomainStages,
        assessmentResults,
        attemptHistory: assessmentAttemptHistory,
      }),
    [
      viewedAssessmentDomainId,
      viewedDomainStages,
      assessmentResults,
      assessmentAttemptHistory,
    ]
  );

  const filteredStages = useMemo(() => {
    return domainHierarchy.stages
      .filter((stage) => levelFilter === 'All' || stage.level === levelFilter)
      .map((stage) => {
        const filteredTopics = stage.topics.filter((topic) => {
          if (statusFilter === 'Passed') return topic.assessmentStatus === 'completed';
          if (statusFilter === 'Needs Review') return topic.assessmentStatus === 'in_progress';
          if (statusFilter === 'Not Started') return topic.assessmentStatus === 'not_started';
          return true;
        });
        return {
          ...stage,
          topics: filteredTopics,
        };
      })
      .filter((stage) => stage.topics.length > 0);
  }, [domainHierarchy.stages, levelFilter, statusFilter]);

  // Domain -> Stage -> Topic -> 2 Practice Exercises hierarchy
  const practiceHierarchy = useMemo(
    () =>
      getDomainPracticeHierarchy({
        domainId: viewedPracticeDomainId,
        practiceProgressMap,
      }),
    [viewedPracticeDomainId, practiceProgressMap]
  );

  const availablePracticeTopics = useMemo(() => {
    const stages =
      practiceStageFilter === 'All'
        ? practiceHierarchy.stages
        : practiceHierarchy.stages.filter((s) => s.stageId === practiceStageFilter);
    return stages.flatMap((s) => s.topics);
  }, [practiceHierarchy.stages, practiceStageFilter]);

  const filteredPracticeStages = useMemo(() => {
    return practiceHierarchy.stages
      .filter((stage) => {
        const matchesStage =
          practiceStageFilter === 'All' || stage.stageId === practiceStageFilter;
        const matchesLevel = levelFilter === 'All' || stage.level === levelFilter;
        return matchesStage && matchesLevel;
      })
      .map((stage) => {
        const filteredTopics = stage.topics
          .filter(
            (topic) =>
              practiceTopicFilter === 'All' || topic.topicId === practiceTopicFilter
          )
          .map((topic) => {
            const filteredExercises = topic.exercises.filter((item) => {
              if (practiceStatusFilter === 'Not Started') {
                return item.status === 'not_started';
              }
              if (practiceStatusFilter === 'In Progress') {
                return item.status === 'in_progress';
              }
              if (practiceStatusFilter === 'Completed') {
                return item.status === 'completed';
              }
              return true;
            });
            return {
              ...topic,
              exercises: filteredExercises,
            };
          })
          .filter((topic) => topic.exercises.length > 0);

        return {
          ...stage,
          topics: filteredTopics,
        };
      })
      .filter((stage) => stage.topics.length > 0);
  }, [
    practiceHierarchy.stages,
    practiceStageFilter,
    practiceTopicFilter,
    levelFilter,
    practiceStatusFilter,
  ]);

  const flattenedDomainExercises = useMemo(
    () =>
      practiceHierarchy.stages.flatMap((stage) =>
        stage.topics.flatMap((topic) =>
          topic.exercises.map((item) => ({
            stage,
            topic,
            item,
          }))
        )
      ),
    [practiceHierarchy.stages]
  );

  const nextInProgressPracticeItem = useMemo(
    () => flattenedDomainExercises.find((entry) => entry.item.status === 'in_progress') ?? null,
    [flattenedDomainExercises]
  );

  const activePracticeEntry = useMemo(() => {
    if (!activeExerciseId) return null;
    return (
      flattenedDomainExercises.find((entry) => entry.item.exercise.id === activeExerciseId) ??
      null
    );
  }, [flattenedDomainExercises, activeExerciseId]);

  const nextPracticeExercise = useMemo(() => {
    if (!activeExerciseId) return null;
    const idx = flattenedDomainExercises.findIndex(
      (entry) => entry.item.exercise.id === activeExerciseId
    );
    if (idx >= 0 && idx + 1 < flattenedDomainExercises.length) {
      return flattenedDomainExercises[idx + 1];
    }
    return null;
  }, [flattenedDomainExercises, activeExerciseId]);

  const openPracticeExercise = (exercise: TopicPracticeExercise) => {
    setActiveExerciseId(exercise.id);
    const savedDraft = loadPracticeDraft(authUser?.uid, exercise.id);
    setResponseText(savedDraft || exercise.starterPrompt || '');
    setValidationOutcome(null);
    setRevealedHintCount(0);
    setShowSolution(false);
    setPracticeNotice(null);
    setSelfReviewChecks({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (focusedPracticeId) {
      const directExercise = TOPIC_PRACTICE_BY_ID[focusedPracticeId];
      if (directExercise) {
        setActiveTab('practice');
        setViewedPracticeDomainId(directExercise.domainId);
        setPracticeStageFilter('All');
        setPracticeTopicFilter('All');
        setPracticeStatusFilter('All');
        setLevelFilter('All');
        setCollapsedPracticeStageIds((prev) => ({
          ...prev,
          [directExercise.stageId]: false,
        }));
        openPracticeExercise(directExercise);
      } else {
        const legacyDrill = SAMPLE_PRACTICE_CHALLENGES.find(
          (c) => c.id === focusedPracticeId
        );
        if (legacyDrill) {
          setActiveTab('practice');
          setViewedPracticeDomainId(legacyDrill.domainId);
          setPracticeStageFilter('All');
          setPracticeTopicFilter('All');
          setPracticeStatusFilter('All');
          setLevelFilter('All');
          setActiveExerciseId(null);
        }
      }
      setFocusedPracticeId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedPracticeId, setFocusedPracticeId]);

  useEffect(() => {
    if (focusedAssessmentId) {
      const topicId = extractTopicIdFromAssessmentId(focusedAssessmentId);
      if (topicId && TOPIC_ASSESSMENT_MAP[topicId]) {
        const entry = TOPIC_ASSESSMENT_MAP[topicId];
        const publicQuiz = getPublicTopicQuiz(entry.domainId, topicId);
        setActiveTab('assessments');
        setViewedAssessmentDomainId(entry.domainId);
        setLevelFilter('All');
        setStatusFilter('All');
        setCollapsedStageIds((prev) => ({ ...prev, [entry.stageId]: false }));
        if (publicQuiz) {
          setActiveQuiz(publicQuiz);
          setAnswers({});
          setGradedResult(null);
          setQuizError(null);
        }
      }
      setFocusedAssessmentId(null);
    }
  }, [focusedAssessmentId, setFocusedAssessmentId]);

  const toggleStageCollapsed = (stageId: string) => {
    setCollapsedStageIds((prev) => ({
      ...prev,
      [stageId]: !prev[stageId],
    }));
  };

  const togglePracticeStageCollapsed = (stageId: string) => {
    setCollapsedPracticeStageIds((prev) => ({
      ...prev,
      [stageId]: !prev[stageId],
    }));
  };

  const startTopicQuiz = (topicItem: TopicAssessmentSummaryItem) => {
    const publicQuiz = getPublicTopicQuiz(topicItem.domainId, topicItem.topicId);
    if (!publicQuiz) {
      setQuizError('Unable to load quiz questions for this topic.');
      return;
    }
    setActiveQuiz(publicQuiz);
    setAnswers({});
    setGradedResult(null);
    setQuizError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allQuizQuestionsAnswered =
    Boolean(activeQuiz) &&
    activeQuiz!.questions.length > 0 &&
    activeQuiz!.questions.every((q) => typeof answers[q.id] === 'number');

  const handleSubmitTopicQuiz = () => {
    if (!activeQuiz || !allQuizQuestionsAnswered) return;
    const result = submitTopicAssessment(activeQuiz.domainId, activeQuiz.topicId, answers);
    if (!result) {
      setQuizError('Please answer all quiz questions before submitting.');
      return;
    }
    setGradedResult(result);
    setQuizError(null);
  };

  const handleRetryTopicQuiz = () => {
    if (!activeQuiz) return;
    const refreshedQuiz = getPublicTopicQuiz(activeQuiz.domainId, activeQuiz.topicId);
    setActiveQuiz(refreshedQuiz);
    setAnswers({});
    setGradedResult(null);
    setQuizError(null);
  };

  const handleDraftChange = (exerciseId: string, nextValue: string) => {
    setResponseText(nextValue);
    savePracticeDraft(authUser?.uid, exerciseId, nextValue);
    if (practiceNotice) {
      setPracticeNotice(null);
    }
  };

  const handleSavePracticeDraft = (exercise: TopicPracticeExercise) => {
    savePracticeDraft(authUser?.uid, exercise.id, responseText);
    const currentStatus = normalizePracticeStatus(practiceProgressMap[exercise.id]?.status);
    updateTopicPracticeProgress(
      exercise.id,
      currentStatus === 'completed' ? 'completed' : 'in_progress'
    );
    setPracticeNotice(
      isAuthenticated
        ? 'Draft saved locally and status synced to Cloud Firestore so you can resume anytime.'
        : 'Draft saved locally and marked In Progress.'
    );
  };

  const handleValidatePractice = (exercise: TopicPracticeExercise) => {
    savePracticeDraft(authUser?.uid, exercise.id, responseText);
    const outcome = validatePracticeSubmission(exercise, responseText);
    setValidationOutcome(outcome);
    setPracticeNotice(null);

    if (outcome.mode === 'self_review') {
      setShowSolution(true);
      if (outcome.passed) {
        updateTopicPracticeProgress(exercise.id, 'in_progress');
      }
      return;
    }

    updateTopicPracticeProgress(exercise.id, outcome.passed ? 'completed' : 'in_progress');
  };

  const handleCompleteSelfReview = (exercise: TopicPracticeExercise, markDone: boolean) => {
    savePracticeDraft(authUser?.uid, exercise.id, responseText);
    updateTopicPracticeProgress(exercise.id, markDone ? 'completed' : 'in_progress');
    setPracticeNotice(
      markDone
        ? isAuthenticated
          ? 'Marked completed and saved to Cloud Firestore.'
          : 'Marked completed.'
        : 'Saved as In Progress.'
    );
  };

  const activeTopicAttempts = activeQuiz
    ? assessmentAttemptHistory[activeQuiz.topicId] ?? []
    : [];

  const totalPracticeTopicsCount = practiceHierarchy.stages.reduce(
    (sum, st) => sum + st.topics.length,
    0
  );

  return (
    <StudentLayout
      title="Practice & Assessments"
      subtitle={`Topic-specific quizzes and practical exercises for ${
        activeTab === 'assessments'
          ? domainHierarchy.domainTitle
          : practiceHierarchy.domainTitle
      } (${profile.currentSkillLevel} Level).`}
    >
      <div className="space-y-6">
        {!isAuthenticated && (
          <SampleDataNotice
            compact
            text="Guest Preview: Sign in to save practice exercise progress, attempt counts, and topic assessment history to Cloud Firestore."
          />
        )}

        {/* Primary Tab Switcher + Domain & Level Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 self-start gap-1"
            role="tablist"
            aria-label="Topic Assessments and Practice sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'assessments'}
              onClick={() => setActiveTab('assessments')}
              className={`inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'assessments'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#172554] hover:bg-white/70'
              }`}
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Topic Assessments</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] font-mono tabular-nums ${
                  activeTab === 'assessments'
                    ? 'bg-white/15 text-white'
                    : 'bg-slate-200/80 text-slate-700'
                }`}
              >
                {domainHierarchy.passedTopicsCount}/{domainHierarchy.totalTopicsCount}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'practice'}
              onClick={() => setActiveTab('practice')}
              className={`inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'practice'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#172554] hover:bg-white/70'
              }`}
            >
              <ListChecks className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Practice</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[11px] font-mono tabular-nums ${
                  activeTab === 'practice'
                    ? 'bg-white/15 text-white'
                    : 'bg-slate-200/80 text-slate-700'
                }`}
              >
                {practiceHierarchy.completedCount}/{practiceHierarchy.totalExercisesCount}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeTab === 'practice' ? (
              <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                <span className="font-medium text-slate-500">Domain:</span>
                <select
                  aria-label="Select practice domain"
                  value={viewedPracticeDomainId}
                  onChange={(e) => {
                    setViewedPracticeDomainId(e.target.value);
                    setPracticeStageFilter('All');
                    setPracticeTopicFilter('All');
                    setActiveExerciseId(null);
                    setCollapsedPracticeStageIds({});
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-[#172554] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                >
                  {domains.map((dom) => (
                    <option key={dom.id} value={dom.id}>
                      {dom.title}
                      {dom.id === activeDomain.id ? ' (Active)' : ''}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                <span className="font-medium text-slate-500">Domain:</span>
                <select
                  aria-label="Select assessment domain"
                  value={viewedAssessmentDomainId}
                  onChange={(e) => {
                    setViewedAssessmentDomainId(e.target.value);
                    setActiveQuiz(null);
                    setAnswers({});
                    setGradedResult(null);
                    setQuizError(null);
                    setCollapsedStageIds({});
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-[#172554] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                >
                  {domains.map((dom) => (
                    <option key={dom.id} value={dom.id}>
                      {dom.title}
                      {dom.id === activeDomain.id ? ' (Active)' : ''}
                    </option>
                  ))}
                </select>
              </label>
            )}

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

        {/* Practice Tab: Domain -> Stage -> Topic -> 2 Topic-Specific Exercises */}
        {activeTab === 'practice' && (
          <div className="space-y-6">
            {activePracticeEntry ? (
              <SurfaceCard padding="lg" className="border-[#4F46E5]">
                {(() => {
                  const { stage, topic, item } = activePracticeEntry;
                  const exercise = item.exercise;
                  const isMonoFormat = MONO_INPUT_FORMATS.has(exercise.format);
                  const isShortPrediction =
                    exercise.format === 'output_prediction' && !exercise.starterPrompt;
                  const visibleHints = exercise.hints.slice(0, revealedHintCount);
                  const hasMoreHints = revealedHintCount < exercise.hints.length;

                  return (
                    <>
                      {/* Exercise Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-medium text-[#4F46E5]">
                              {practiceHierarchy.domainTitle} · Stage{' '}
                              {String(stage.stageOrderIndex).padStart(2, '0')}:{' '}
                              {stage.stageTitle}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="font-medium text-slate-600">
                              {topic.topicTitle} (Exercise {exercise.orderInTopic} of 2)
                            </span>
                          </div>
                          <h2 className="font-display text-lg sm:text-xl font-bold text-[#172554]">
                            {exercise.title}
                          </h2>
                          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 text-[#4F46E5] font-medium border border-indigo-100">
                              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                              {PRACTICE_FORMAT_LABELS[exercise.format]}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                              {exercise.difficulty}
                            </span>
                            <span className="inline-flex items-center gap-1 text-slate-500 font-mono tabular-nums">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />~
                              {exercise.estimatedMinutes} min
                            </span>
                            {item.attempts > 0 && (
                              <span className="text-slate-500 font-mono tabular-nums">
                                · {item.attempts}{' '}
                                {item.attempts === 1 ? 'attempt' : 'attempts'}
                              </span>
                            )}
                            <StatusIndicator status={item.status} />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setActiveExerciseId(null);
                              setValidationOutcome(null);
                              setPracticeNotice(null);
                            }}
                          >
                            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                            Back to Practice Topics
                          </Button>
                          {nextPracticeExercise && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                openPracticeExercise(nextPracticeExercise.item.exercise)
                              }
                            >
                              Next Exercise
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Button>
                          )}
                        </div>
                      </div>

                      {/* Objective, Problem Statement, Instructions, Expected Criteria */}
                      <div className="mt-5 space-y-4">
                        <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-slate-200">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                            Learning Objective
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-[#1E293B]">
                            {exercise.learningObjective}
                          </p>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Problem Statement
                          </h3>
                          <p className="mt-1.5 text-sm text-[#1E293B] leading-relaxed whitespace-pre-line">
                            {exercise.problemStatement}
                          </p>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Step-by-Step Instructions
                          </h3>
                          <ol className="mt-2 space-y-1.5 list-decimal list-inside text-xs sm:text-sm text-slate-700">
                            {exercise.instructions.map((step, idx) => (
                              <li key={idx} className="leading-relaxed">
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="p-3.5 rounded-lg bg-indigo-50/50 border border-indigo-100">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#4F46E5]">
                            Expected Output / Completion Criteria
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-[#172554]">
                            {exercise.expectedOutputOrCriteria}
                          </p>
                        </div>

                        {/* Response Editor */}
                        <div className="space-y-2 pt-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <label
                              htmlFor="practice-response-input"
                              className="text-xs font-semibold text-[#172554]"
                            >
                              {exercise.inputLabel}
                            </label>
                            <div className="flex flex-wrap items-center gap-2">
                              {exercise.starterPrompt && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDraftChange(
                                      exercise.id,
                                      exercise.starterPrompt ?? ''
                                    )
                                  }
                                  className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                                >
                                  Reset to Starter
                                </button>
                              )}
                              {responseText && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setResponseText('');
                                    clearPracticeDraft(authUser?.uid, exercise.id);
                                    setValidationOutcome(null);
                                  }}
                                  className="text-xs font-medium text-slate-500 hover:text-slate-700 cursor-pointer"
                                >
                                  Clear Draft
                                </button>
                              )}
                            </div>
                          </div>

                          {isShortPrediction ? (
                            <input
                              id="practice-response-input"
                              type="text"
                              value={responseText}
                              onChange={(e) =>
                                handleDraftChange(exercise.id, e.target.value)
                              }
                              placeholder={exercise.inputPlaceholder}
                              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white font-mono text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                            />
                          ) : (
                            <textarea
                              id="practice-response-input"
                              rows={isMonoFormat ? 8 : 6}
                              value={responseText}
                              onChange={(e) =>
                                handleDraftChange(exercise.id, e.target.value)
                              }
                              placeholder={exercise.inputPlaceholder}
                              className={`w-full px-3.5 py-3 rounded-lg border border-slate-300 bg-white text-sm text-[#1E293B] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#4F46E5] ${
                                isMonoFormat ? 'font-mono text-xs sm:text-sm' : ''
                              }`}
                            />
                          )}

                          <p className="text-[11px] text-slate-500">
                            Drafts auto-save in your browser while you work. Completing a
                            practice exercise tracks practical mastery separately and does not
                            mark your roadmap topic or topic quiz complete.
                          </p>
                        </div>

                        {/* Progressive Hints (collapsed until requested) */}
                        {exercise.hints.length > 0 && (
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {hasMoreHints && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setRevealedHintCount((c) => c + 1)}
                                >
                                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                                  {revealedHintCount === 0
                                    ? `Show Hint (${exercise.hints.length} available)`
                                    : `Show Next Hint (${revealedHintCount}/${exercise.hints.length})`}
                                </Button>
                              )}
                              {revealedHintCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setRevealedHintCount(0)}
                                  className="text-xs text-slate-500 hover:text-slate-700 cursor-pointer"
                                >
                                  Hide Hints
                                </button>
                              )}
                            </div>

                            {visibleHints.length > 0 && (
                              <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 space-y-1.5">
                                {visibleHints.map((hint, idx) => (
                                  <p
                                    key={idx}
                                    className="text-xs sm:text-sm text-slate-800 leading-relaxed"
                                  >
                                    <span className="font-semibold text-[#D97706]">
                                      Hint {idx + 1}:
                                    </span>{' '}
                                    {hint}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <Button
                            variant="primary"
                            size="md"
                            disabled={!responseText.trim()}
                            onClick={() => handleValidatePractice(exercise)}
                          >
                            <Play className="w-4 h-4" aria-hidden="true" />
                            {exercise.validation.kind === 'self_review'
                              ? 'Compare Solution & Self-Review'
                              : 'Validate Answer'}
                          </Button>

                          <Button
                            variant="outline"
                            size="md"
                            onClick={() => handleSavePracticeDraft(exercise)}
                          >
                            <Save className="w-4 h-4" aria-hidden="true" />
                            Save Draft &amp; Resume Later
                          </Button>

                          <Button
                            variant="ghost"
                            size="md"
                            onClick={() => setShowSolution((prev) => !prev)}
                          >
                            {showSolution ? (
                              <>
                                <EyeOff className="w-4 h-4" aria-hidden="true" />
                                Hide Solution &amp; Explanation
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4" aria-hidden="true" />
                                Show Solution &amp; Explanation
                              </>
                            )}
                          </Button>
                        </div>

                        {practiceNotice && (
                          <div className="p-3 rounded-lg bg-indigo-50/60 border border-indigo-200 text-xs sm:text-sm text-[#172554]">
                            {practiceNotice}
                          </div>
                        )}

                        {/* Validation Feedback */}
                        {validationOutcome && (
                          <div
                            className={`p-4 rounded-xl border text-sm space-y-3 ${
                              validationOutcome.mode === 'self_review'
                                ? 'bg-indigo-50/50 border-indigo-200 text-slate-800'
                                : validationOutcome.passed
                                  ? 'bg-green-50/60 border-green-200 text-slate-800'
                                  : 'bg-amber-50/70 border-amber-200 text-slate-800'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 font-semibold">
                                {validationOutcome.mode === 'self_review' ? (
                                  <>
                                    <ListChecks
                                      className="w-4 h-4 text-[#4F46E5]"
                                      aria-hidden="true"
                                    />
                                    <span className="text-[#172554]">
                                      Self-Review Checklist &amp; Reference Comparison
                                    </span>
                                  </>
                                ) : validationOutcome.passed ? (
                                  <>
                                    <CheckCircle2
                                      className="w-4 h-4 text-[#16A34A]"
                                      aria-hidden="true"
                                    />
                                    <span className="text-[#16A34A]">
                                      Passed —{' '}
                                      {isAuthenticated
                                        ? 'Progress saved to Firestore'
                                        : 'Marked Completed'}
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <XCircle
                                      className="w-4 h-4 text-[#D97706]"
                                      aria-hidden="true"
                                    />
                                    <span className="text-[#D97706]">
                                      Needs Revision — Saved as In Progress
                                    </span>
                                  </>
                                )}
                              </div>
                              <span className="text-[11px] font-mono text-slate-500">
                                {validationOutcome.mode === 'auto_exact'
                                  ? 'Exact output check (no live code execution)'
                                  : validationOutcome.mode === 'auto_criteria'
                                    ? 'Automated criteria check (no live code execution)'
                                    : 'Self-review rubric'}
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {validationOutcome.summary}
                            </p>

                            {validationOutcome.mode === 'self_review' ? (
                              <div className="space-y-2.5 pt-1">
                                <p className="text-xs font-semibold text-[#172554]">
                                  Verify your solution against each rubric item:
                                </p>
                                <div className="space-y-2">
                                  {validationOutcome.checks.map((chk, idx) => (
                                    <label
                                      key={idx}
                                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={Boolean(selfReviewChecks[idx])}
                                        onChange={(e) =>
                                          setSelfReviewChecks((prev) => ({
                                            ...prev,
                                            [idx]: e.target.checked,
                                          }))
                                        }
                                        className="mt-0.5 rounded border-slate-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                                      />
                                      <span>{chk.label}</span>
                                    </label>
                                  ))}
                                </div>
                                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                                  <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() =>
                                      handleCompleteSelfReview(exercise, true)
                                    }
                                  >
                                    <CheckCircle2
                                      className="w-3.5 h-3.5"
                                      aria-hidden="true"
                                    />
                                    Mark Exercise Completed
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      handleCompleteSelfReview(exercise, false)
                                    }
                                  >
                                    Keep In Progress
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <ul className="space-y-1.5 pt-1">
                                {validationOutcome.checks.map((chk, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2 text-xs text-slate-700"
                                  >
                                    {chk.passed ? (
                                      <CheckCircle2
                                        className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <XCircle
                                        className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                      />
                                    )}
                                    <span>{chk.label}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}

                        {/* Reference Solution & Explanation (collapsed until toggled or self-review) */}
                        {showSolution && (
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-wide text-[#172554]">
                              Reference Solution
                            </p>
                            <pre className="p-3 rounded-lg bg-white border border-slate-200 text-xs font-mono text-[#1E293B] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                              {exercise.solution}
                            </pre>
                            <div>
                              <p className="text-xs font-semibold text-[#172554]">
                                Explanation
                              </p>
                              <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {exercise.solutionExplanation}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  );
                })()}
              </SurfaceCard>
            ) : (
              <>
                {/* Practice Domain Summary + Resume Action + Filters */}
                <SurfaceCard padding="md" className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#4F46E5]">
                        Domain → Roadmap Stage → Topic → Practice Exercises
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-bold text-[#172554]">
                        {practiceHierarchy.domainTitle}
                      </h2>
                      <p className="mt-1 text-xs text-slate-600 tabular-nums">
                        {practiceHierarchy.stages.length} stages ·{' '}
                        {totalPracticeTopicsCount} topics ·{' '}
                        {practiceHierarchy.totalExercisesCount} exercises (2 per topic) ·{' '}
                        <span className="font-semibold text-[#16A34A]">
                          {practiceHierarchy.completedCount} completed
                        </span>
                        {practiceHierarchy.inProgressCount > 0
                          ? ` · ${practiceHierarchy.inProgressCount} in progress`
                          : ''}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {nextInProgressPracticeItem && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() =>
                            openPracticeExercise(
                              nextInProgressPracticeItem.item.exercise
                            )
                          }
                        >
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          Resume Next In-Progress
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Stage, Topic, and Status Filters */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                        <span className="font-medium text-slate-500">Stage:</span>
                        <select
                          aria-label="Filter practice by stage"
                          value={practiceStageFilter}
                          onChange={(e) => {
                            setPracticeStageFilter(e.target.value);
                            setPracticeTopicFilter('All');
                          }}
                          className="max-w-[230px] px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-[#172554] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                        >
                          <option value="All">All Stages</option>
                          {practiceHierarchy.stages.map((st) => (
                            <option key={st.stageId} value={st.stageId}>
                              Stage {String(st.stageOrderIndex).padStart(2, '0')}:{' '}
                              {st.stageTitle}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                        <span className="font-medium text-slate-500">Topic:</span>
                        <select
                          aria-label="Filter practice by topic"
                          value={practiceTopicFilter}
                          onChange={(e) => setPracticeTopicFilter(e.target.value)}
                          className="max-w-[230px] px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-[#172554] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                        >
                          <option value="All">All Topics</option>
                          {availablePracticeTopics.map((tp) => (
                            <option key={tp.topicId} value={tp.topicId}>
                              {tp.topicTitle}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['All', 'Not Started', 'In Progress', 'Completed'] as const).map(
                        (stFilter) => (
                          <button
                            key={stFilter}
                            type="button"
                            onClick={() => setPracticeStatusFilter(stFilter)}
                            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                              practiceStatusFilter === stFilter
                                ? 'bg-[#172554] text-white border-[#172554]'
                                : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                            }`}
                          >
                            {stFilter}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </SurfaceCard>

                {/* Stage -> Topic -> 2 Exercises Hierarchy */}
                {filteredPracticeStages.length === 0 ? (
                  <EmptyState
                    title="No practice exercises match this filter"
                    description="Reset the stage, topic, difficulty, or status filters to view all domain practice exercises."
                    actionLabel="Reset Practice Filters"
                    onAction={() => {
                      setPracticeStageFilter('All');
                      setPracticeTopicFilter('All');
                      setPracticeStatusFilter('All');
                      setLevelFilter('All');
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {filteredPracticeStages.map((stage) => {
                      const isCollapsed = Boolean(
                        collapsedPracticeStageIds[stage.stageId]
                      );

                      return (
                        <SurfaceCard key={stage.stageId} padding="md">
                          <button
                            type="button"
                            onClick={() => togglePracticeStageCollapsed(stage.stageId)}
                            aria-expanded={!isCollapsed}
                            className="w-full flex items-start sm:items-center justify-between gap-3 text-left cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="font-semibold text-[#4F46E5]">
                                  Stage {String(stage.stageOrderIndex).padStart(2, '0')} ·{' '}
                                  {stage.level}
                                </span>
                                <span className="text-slate-400">·</span>
                                <span className="font-mono text-slate-500 tabular-nums">
                                  {stage.completedCount}/{stage.totalCount} completed
                                </span>
                              </div>
                              <h3 className="mt-1 font-display text-base font-bold text-[#172554]">
                                {stage.stageTitle}
                              </h3>
                              <p className="mt-0.5 text-xs text-slate-600">
                                {stage.objective}
                              </p>
                            </div>

                            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 shrink-0 mt-1 sm:mt-0">
                              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                              {stage.topics.length}{' '}
                              {stage.topics.length === 1 ? 'topic' : 'topics'}
                              {isCollapsed ? (
                                <ChevronDown className="w-4 h-4 ml-1" aria-hidden="true" />
                              ) : (
                                <ChevronUp className="w-4 h-4 ml-1" aria-hidden="true" />
                              )}
                            </span>
                          </button>

                          {!isCollapsed && (
                            <div className="mt-4 pt-3 border-t border-slate-100 divide-y divide-slate-100">
                              {stage.topics.map((topic, idx) => (
                                <div key={topic.topicId} className="py-4 first:pt-1 last:pb-1 space-y-3">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <div className="min-w-0">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                                          {String(idx + 1).padStart(2, '0')}
                                        </span>
                                        <h4 className="text-sm font-semibold text-[#172554]">
                                          {topic.topicTitle}
                                        </h4>
                                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                                          {topic.level}
                                        </span>
                                      </div>
                                      <p className="mt-1 text-xs text-slate-600 leading-relaxed pl-6">
                                        {topic.topicSummary}
                                      </p>
                                      {topic.subtopics.length > 0 && (
                                        <p className="mt-0.5 text-[11px] text-slate-500 pl-6">
                                          Covers: {topic.subtopics.slice(0, 4).join(' · ')}
                                          {topic.subtopics.length > 4
                                            ? ` (+${topic.subtopics.length - 4} more)`
                                            : ''}
                                        </p>
                                      )}
                                    </div>

                                    <span className="text-xs font-mono tabular-nums text-slate-500 pl-6 sm:pl-0 shrink-0">
                                      {topic.completedCount}/{topic.totalCount} completed
                                    </span>
                                  </div>

                                  <div className="pl-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {topic.exercises.map((item: TopicPracticeExerciseItem) => {
                                      const ex = item.exercise;
                                      const ctaLabel =
                                        item.status === 'completed'
                                          ? 'Review'
                                          : item.status === 'in_progress'
                                            ? 'Resume'
                                            : 'Start Exercise';

                                      return (
                                        <div
                                          key={ex.id}
                                          className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC]/80 hover:border-slate-300 transition-colors flex flex-col justify-between gap-3"
                                        >
                                          <div className="space-y-1.5">
                                            <div className="flex items-center justify-between gap-2 text-[11px]">
                                              <span className="font-medium text-[#4F46E5]">
                                                Exercise {ex.orderInTopic} ·{' '}
                                                {PRACTICE_FORMAT_LABELS[ex.format]}
                                              </span>
                                              <StatusIndicator status={item.status} />
                                            </div>
                                            <p className="font-display text-sm font-semibold text-[#172554]">
                                              {ex.title}
                                            </p>
                                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                                              {ex.learningObjective}
                                            </p>
                                          </div>

                                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/60">
                                            <span className="text-[11px] font-mono tabular-nums text-slate-500">
                                              ~{ex.estimatedMinutes} min
                                              {item.attempts > 0
                                                ? ` · ${item.attempts} ${
                                                    item.attempts === 1
                                                      ? 'attempt'
                                                      : 'attempts'
                                                  }`
                                                : ''}
                                            </span>
                                            <Button
                                              variant={
                                                item.status === 'completed'
                                                  ? 'outline'
                                                  : 'primary'
                                              }
                                              size="sm"
                                              onClick={() => openPracticeExercise(ex)}
                                            >
                                              {ctaLabel}
                                            </Button>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </SurfaceCard>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Assessments Tab: Domain -> Stage -> Topic -> Quiz */}
        {activeTab === 'assessments' && (
          <div className="space-y-6">
            {quizError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700"
              >
                {quizError}
              </div>
            )}

            {/* Active Topic Quiz View */}
            {activeQuiz ? (
              <SurfaceCard padding="lg" className="border-[#4F46E5]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#4F46E5]">
                      {activeQuiz.domainTitle} · Stage{' '}
                      {String(activeQuiz.stageOrderIndex).padStart(2, '0')}:{' '}
                      {activeQuiz.stageTitle} · {activeQuiz.level}
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#172554]">
                      {activeQuiz.topicTitle}
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeQuiz.topicSummary}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500 font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        {activeQuiz.questionCount} questions
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />~
                        {activeQuiz.durationMinutes} min
                      </span>
                      <span>Passing threshold: {activeQuiz.passingScorePercent}%</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveQuiz(null);
                      setAnswers({});
                      setGradedResult(null);
                      setQuizError(null);
                    }}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Back to Topics
                  </Button>
                </div>

                {/* Questions */}
                <div className="mt-5 space-y-6">
                  {activeQuiz.questions.map((q, qIdx) => {
                    const feedback = gradedResult?.questionFeedback.find(
                      (item) => item.questionId === q.id
                    );
                    const picked = feedback ? feedback.selectedIndex : answers[q.id];

                    return (
                      <div key={q.id} className="space-y-2.5">
                        <p className="text-sm font-semibold text-[#1E293B]">
                          {qIdx + 1}. {q.question}
                        </p>

                        <div className="space-y-2" role="radiogroup" aria-label={`Question ${qIdx + 1}`}>
                          {q.options.map((opt, optIdx) => {
                            const isPicked = picked === optIdx;
                            const isCorrect = feedback ? optIdx === feedback.correctIndex : false;

                            let style = 'border-slate-200 hover:border-slate-300 bg-white';
                            if (feedback && isCorrect) {
                              style = 'border-[#16A34A] bg-green-50/70';
                            } else if (feedback && isPicked && !isCorrect) {
                              style = 'border-red-400 bg-red-50/60';
                            } else if (isPicked) {
                              style = 'border-[#4F46E5] bg-indigo-50/40';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={Boolean(gradedResult)}
                                onClick={() =>
                                  setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                }
                                className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2.5 ${
                                  gradedResult ? 'cursor-default' : 'cursor-pointer'
                                } ${style}`}
                              >
                                <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span className="text-[#1E293B] leading-relaxed">{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {feedback && (
                          <div
                            className={`p-3 rounded-lg border text-xs leading-relaxed flex items-start gap-2 ${
                              feedback.isCorrect
                                ? 'bg-green-50/50 border-green-200 text-slate-700'
                                : 'bg-amber-50/60 border-amber-200 text-slate-800'
                            }`}
                          >
                            {feedback.isCorrect ? (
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
                            <div>
                              <p className="font-semibold text-[#172554] mb-0.5">
                                {feedback.isCorrect
                                  ? 'Correct'
                                  : `Correct answer: ${String.fromCharCode(
                                      65 + feedback.correctIndex
                                    )}`}
                              </p>
                              <p>{feedback.explanation}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    {gradedResult ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`text-sm font-semibold ${
                            gradedResult.passed ? 'text-[#16A34A]' : 'text-[#D97706]'
                          }`}
                        >
                          Score: {gradedResult.scorePercent}% ({gradedResult.correctCount}/
                          {gradedResult.totalQuestions}) —{' '}
                          {gradedResult.passed
                            ? isAuthenticated
                              ? 'Passed & saved to Firestore'
                              : 'Passed'
                            : 'Below 60% passing score — review explanations and retry'}
                        </span>
                        <Button variant="outline" size="sm" onClick={handleRetryTopicQuiz}>
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          Retry Quiz
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setActiveQuiz(null);
                            setAnswers({});
                            setGradedResult(null);
                          }}
                        >
                          Back to Topics
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                        <p className="text-xs text-slate-500">
                          Completing a quiz tracks assessment mastery separately and does not mark
                          your roadmap topic complete.
                        </p>
                        <Button
                          variant="primary"
                          size="md"
                          disabled={!allQuizQuestionsAnswered}
                          onClick={handleSubmitTopicQuiz}
                        >
                          Submit Quiz ({Object.keys(answers).length}/{activeQuiz.questionCount})
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Preserved Attempt History */}
                {activeTopicAttempts.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#172554] mb-3">
                      <History className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
                      <span>Previous Attempts ({activeTopicAttempts.length})</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {activeTopicAttempts.slice(0, 6).map((attempt, idx) => (
                        <div
                          key={attempt.attemptDocId}
                          className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-[#172554] font-mono tabular-nums">
                              {attempt.scorePercent}% ({attempt.correctCount}/{attempt.totalQuestions})
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {idx === 0 ? 'Latest · ' : ''}
                              {attempt.attemptedAtLabel}
                            </p>
                          </div>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                              attempt.passed
                                ? 'bg-green-50 text-[#16A34A] border border-green-200'
                                : 'bg-amber-50 text-[#D97706] border border-amber-200'
                            }`}
                          >
                            {attempt.passed ? 'Passed' : 'Review'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </SurfaceCard>
            ) : (
              <>
                {/* Domain Summary + Status Filters */}
                <SurfaceCard padding="md">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#4F46E5]">
                        Domain → Roadmap Stage → Topic Quiz
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-bold text-[#172554]">
                        {domainHierarchy.domainTitle}
                      </h2>
                      <p className="mt-1 text-xs text-slate-600 tabular-nums">
                        {domainHierarchy.stages.length} stages ·{' '}
                        {domainHierarchy.totalTopicsCount} roadmap topics ·{' '}
                        {domainHierarchy.totalQuestionsCount} domain-specific questions ·{' '}
                        <span className="font-semibold text-[#172554]">
                          {domainHierarchy.passedTopicsCount}/{domainHierarchy.totalTopicsCount}{' '}
                          passed
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['All', 'Not Started', 'Passed', 'Needs Review'] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setStatusFilter(status)}
                          className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                            statusFilter === status
                              ? 'bg-[#172554] text-white border-[#172554]'
                              : 'bg-white text-slate-600 border-slate-200 hover:text-[#172554]'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                </SurfaceCard>

                {/* Stage -> Topic Hierarchy */}
                {filteredStages.length === 0 ? (
                  <EmptyState
                    title="No topic assessments match this filter"
                    description="Reset the level or status filter to view all roadmap stages and topic quizzes."
                    actionLabel="Reset Filters"
                    onAction={() => {
                      setLevelFilter('All');
                      setStatusFilter('All');
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {filteredStages.map((stage) => {
                      const isCollapsed = Boolean(collapsedStageIds[stage.stageId]);

                      return (
                        <SurfaceCard key={stage.stageId} padding="md">
                          <button
                            type="button"
                            onClick={() => toggleStageCollapsed(stage.stageId)}
                            aria-expanded={!isCollapsed}
                            className="w-full flex items-start sm:items-center justify-between gap-3 text-left cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs">
                                <span className="font-semibold text-[#4F46E5]">
                                  Stage {String(stage.stageOrderIndex).padStart(2, '0')} ·{' '}
                                  {stage.level}
                                </span>
                                <span className="text-slate-400">·</span>
                                <span className="font-mono text-slate-500 tabular-nums">
                                  {stage.passedTopicsCount}/{stage.totalTopicsCount} passed
                                </span>
                              </div>
                              <h3 className="mt-1 font-display text-base font-bold text-[#172554]">
                                {stage.stageTitle}
                              </h3>
                              <p className="mt-0.5 text-xs text-slate-600">{stage.objective}</p>
                            </div>

                            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 shrink-0 mt-1 sm:mt-0">
                              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                              {stage.topics.length}{' '}
                              {stage.topics.length === 1 ? 'topic' : 'topics'}
                              {isCollapsed ? (
                                <ChevronDown className="w-4 h-4 ml-1" aria-hidden="true" />
                              ) : (
                                <ChevronUp className="w-4 h-4 ml-1" aria-hidden="true" />
                              )}
                            </span>
                          </button>

                          {!isCollapsed && (
                            <div className="mt-4 pt-3 border-t border-slate-100 divide-y divide-slate-100">
                              {stage.topics.map((topic, idx) => (
                                <div
                                  key={topic.topicId}
                                  className="py-3.5 first:pt-1 last:pb-1 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                                >
                                  <div className="min-w-0 space-y-1.5 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                                        {String(idx + 1).padStart(2, '0')}
                                      </span>
                                      <h4 className="text-sm font-semibold text-[#172554]">
                                        {topic.topicTitle}
                                      </h4>
                                      <StatusIndicator status={topic.assessmentStatus} />
                                    </div>

                                    <p className="text-xs text-slate-600 leading-relaxed pl-6">
                                      {topic.topicSummary}
                                    </p>

                                    {topic.subtopics.length > 0 && (
                                      <p className="text-[11px] text-slate-500 pl-6">
                                        Covers: {topic.subtopics.slice(0, 4).join(' · ')}
                                        {topic.subtopics.length > 4
                                          ? ` (+${topic.subtopics.length - 4} more)`
                                          : ''}
                                      </p>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap items-center gap-3 pl-6 lg:pl-0 shrink-0">
                                    <div className="text-right font-mono text-xs tabular-nums text-slate-500">
                                      <p>{topic.questionCount} questions</p>
                                      {topic.latestScorePercent !== null && (
                                        <p
                                          className={`font-semibold ${
                                            topic.assessmentStatus === 'completed'
                                              ? 'text-[#16A34A]'
                                              : 'text-[#D97706]'
                                          }`}
                                        >
                                          Latest: {topic.latestScorePercent}%
                                          {topic.bestScorePercent !== null &&
                                          topic.bestScorePercent !== topic.latestScorePercent
                                            ? ` · Best: ${topic.bestScorePercent}%`
                                            : ''}
                                          {topic.attemptCount > 1
                                            ? ` (${topic.attemptCount} attempts)`
                                            : ''}
                                        </p>
                                      )}
                                    </div>

                                    <Button
                                      variant={
                                        topic.assessmentStatus === 'completed'
                                          ? 'outline'
                                          : 'primary'
                                      }
                                      size="sm"
                                      onClick={() => startTopicQuiz(topic)}
                                    >
                                      {topic.assessmentStatus === 'completed'
                                        ? 'Retake Quiz'
                                        : topic.assessmentStatus === 'in_progress'
                                          ? 'Retry Quiz'
                                          : 'Start Quiz'}
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </SurfaceCard>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
