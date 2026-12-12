import { ALL_TOPIC_ASSESSMENT_ENTRIES, TOPIC_ASSESSMENT_MAP } from '../data/assessments';
import { ALL_SKILL_ROADMAP_STAGES } from '../data/roadmap';
import { SAMPLE_CAREER_DOMAINS } from '../data/sampleData';
import {
  AssessmentAttemptHistoryEntry,
  AssessmentAttemptRecord,
  LearningStatus,
  PublicTopicQuiz,
  RoadmapStage,
  SkillLevel,
  TopicAssessmentQuestionFeedback,
  TopicAssessmentSubmissionResult,
} from '../types/careerpilot';
import { normalizeDomainId } from '../utils/learningPlan';

export const TOPIC_ASSESSMENT_PASS_PERCENT = 60;
export const TOPIC_ASSESSMENT_DOC_PREFIX = 'topic-';
export const ATTEMPT_HISTORY_DOC_PREFIX = 'att-';
export const TOPIC_ASSESSMENT_DURATION_MINUTES = 10;

export interface TopicAssessmentSummaryItem {
  assessmentId: string;
  topicId: string;
  topicTitle: string;
  topicSummary: string;
  subtopics: string[];
  domainId: string;
  stageId: string;
  stageTitle: string;
  stageOrderIndex: number;
  level: SkillLevel;
  questionCount: number;
  durationMinutes: number;
  roadmapTopicStatus: LearningStatus;
  assessmentStatus: LearningStatus;
  latestScorePercent: number | null;
  bestScorePercent: number | null;
  latestCorrectCount: number | null;
  attemptCount: number;
  attempts: AssessmentAttemptHistoryEntry[];
}

export interface StageAssessmentGroup {
  stageId: string;
  stageTitle: string;
  stageOrderIndex: number;
  level: SkillLevel;
  objective: string;
  topics: TopicAssessmentSummaryItem[];
  passedTopicsCount: number;
  attemptedTopicsCount: number;
  totalTopicsCount: number;
}

export interface DomainAssessmentHierarchy {
  domainId: string;
  domainTitle: string;
  stages: StageAssessmentGroup[];
  passedTopicsCount: number;
  attemptedTopicsCount: number;
  totalTopicsCount: number;
  totalQuestionsCount: number;
}

export function getTopicAssessmentId(topicId: string): string {
  return `${TOPIC_ASSESSMENT_DOC_PREFIX}${topicId}`;
}

export function extractTopicIdFromAssessmentId(assessmentId: string): string | null {
  const trimmed = assessmentId.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith(TOPIC_ASSESSMENT_DOC_PREFIX)) {
    const candidate = trimmed.slice(TOPIC_ASSESSMENT_DOC_PREFIX.length);
    return TOPIC_ASSESSMENT_MAP[candidate] ? candidate : null;
  }

  if (TOPIC_ASSESSMENT_MAP[trimmed]) {
    return trimmed;
  }

  return null;
}

export function parseAttemptHistoryDocId(
  docId: string
): { topicId: string; attemptedAtMs: number } | null {
  const match = docId.match(/^att-(.+)-(\d{10,})(?:-[a-z0-9]+)?$/i);
  if (!match) return null;
  const topicId = match[1];
  const attemptedAtMs = Number(match[2]);
  if (!Number.isFinite(attemptedAtMs)) return null;
  return { topicId, attemptedAtMs };
}

export function buildAttemptHistoryDocId(topicId: string, timestampMs = Date.now()): string {
  const cleanTopic = topicId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'topic';
  return `${ATTEMPT_HISTORY_DOC_PREFIX}${cleanTopic}-${Math.floor(timestampMs)}`;
}

export function getTopicIdsForDomain(domainId: string): string[] {
  const normalized = normalizeDomainId(domainId);
  return ALL_TOPIC_ASSESSMENT_ENTRIES.filter((entry) => entry.domainId === normalized).map(
    (entry) => entry.topicId
  );
}

export function getDomainAssessmentHierarchy(params: {
  domainId: string;
  roadmapStagesForDomain?: RoadmapStage[];
  assessmentResults: Record<string, AssessmentAttemptRecord>;
  attemptHistory: Record<string, AssessmentAttemptHistoryEntry[]>;
}): DomainAssessmentHierarchy {
  const normalizedDomainId = normalizeDomainId(params.domainId) || 'full-stack-web';
  const domainMeta =
    SAMPLE_CAREER_DOMAINS.find((d) => d.id === normalizedDomainId) ?? SAMPLE_CAREER_DOMAINS[0];

  const canonicalStages = ALL_SKILL_ROADMAP_STAGES.filter(
    (s) => s.domainId === domainMeta.id
  ).sort((a, b) => a.orderIndex - b.orderIndex);

  const roadmapStatusByTopicId: Record<string, LearningStatus> = {};
  for (const stage of params.roadmapStagesForDomain ?? []) {
    for (const topic of stage.topics) {
      roadmapStatusByTopicId[topic.id] = topic.status;
    }
  }

  let totalTopicsCount = 0;
  let totalQuestionsCount = 0;
  let passedTopicsCount = 0;
  let attemptedTopicsCount = 0;

  const stages: StageAssessmentGroup[] = canonicalStages.map((stage) => {
    let stagePassed = 0;
    let stageAttempted = 0;

    const topics: TopicAssessmentSummaryItem[] = stage.topics.map((topic) => {
      const bankEntry = TOPIC_ASSESSMENT_MAP[topic.id];
      const questionCount = bankEntry?.questions.length ?? 0;
      const assessmentId = getTopicAssessmentId(topic.id);
      const savedSummary = params.assessmentResults[assessmentId];
      const attempts = [...(params.attemptHistory[topic.id] ?? [])].sort(
        (a, b) => b.attemptedAtMs - a.attemptedAtMs
      );

      const scoreCandidates: number[] = attempts.map((a) => a.scorePercent);
      if (savedSummary) {
        scoreCandidates.push(savedSummary.scorePercent);
      }

      const bestScorePercent =
        scoreCandidates.length > 0 ? Math.max(...scoreCandidates) : null;
      const latestScorePercent =
        attempts.length > 0
          ? attempts[0].scorePercent
          : savedSummary
            ? savedSummary.scorePercent
            : null;
      const latestCorrectCount =
        attempts.length > 0
          ? attempts[0].correctCount
          : savedSummary
            ? savedSummary.correctCount
            : null;
      const attemptCount = attempts.length > 0 ? attempts.length : savedSummary ? 1 : 0;

      const hasPassed =
        (bestScorePercent !== null && bestScorePercent >= TOPIC_ASSESSMENT_PASS_PERCENT) ||
        savedSummary?.status === 'completed';

      const assessmentStatus: LearningStatus = hasPassed
        ? 'completed'
        : attemptCount > 0
          ? 'in_progress'
          : 'not_started';

      totalTopicsCount += 1;
      totalQuestionsCount += questionCount;
      if (hasPassed) {
        stagePassed += 1;
        passedTopicsCount += 1;
      }
      if (attemptCount > 0) {
        stageAttempted += 1;
        attemptedTopicsCount += 1;
      }

      return {
        assessmentId,
        topicId: topic.id,
        topicTitle: topic.title,
        topicSummary: topic.summary,
        subtopics: topic.subtopics ?? [],
        domainId: domainMeta.id,
        stageId: stage.id,
        stageTitle: stage.title,
        stageOrderIndex: stage.orderIndex,
        level: stage.level,
        questionCount,
        durationMinutes: TOPIC_ASSESSMENT_DURATION_MINUTES,
        roadmapTopicStatus: roadmapStatusByTopicId[topic.id] ?? topic.status,
        assessmentStatus,
        latestScorePercent,
        bestScorePercent,
        latestCorrectCount,
        attemptCount,
        attempts,
      };
    });

    return {
      stageId: stage.id,
      stageTitle: stage.title,
      stageOrderIndex: stage.orderIndex,
      level: stage.level,
      objective: stage.objective,
      topics,
      passedTopicsCount: stagePassed,
      attemptedTopicsCount: stageAttempted,
      totalTopicsCount: topics.length,
    };
  });

  return {
    domainId: domainMeta.id,
    domainTitle: domainMeta.title,
    stages,
    passedTopicsCount,
    attemptedTopicsCount,
    totalTopicsCount,
    totalQuestionsCount,
  };
}

/**
 * Returns only the public quiz payload (question stems + 4 answer options)
 * without exposing answer keys (correctIndex) or explanations before submission.
 */
export function getPublicTopicQuiz(domainId: string, topicId: string): PublicTopicQuiz | null {
  const normalizedDomainId = normalizeDomainId(domainId);
  const bankEntry = TOPIC_ASSESSMENT_MAP[topicId];
  if (!bankEntry || bankEntry.domainId !== normalizedDomainId) {
    return null;
  }

  const stage = ALL_SKILL_ROADMAP_STAGES.find(
    (s) => s.domainId === normalizedDomainId && s.id === bankEntry.stageId
  );
  const topic = stage?.topics.find((t) => t.id === topicId);
  if (!stage || !topic) {
    return null;
  }

  const domainMeta =
    SAMPLE_CAREER_DOMAINS.find((d) => d.id === normalizedDomainId) ?? SAMPLE_CAREER_DOMAINS[0];

  return {
    assessmentId: getTopicAssessmentId(topic.id),
    topicId: topic.id,
    topicTitle: topic.title,
    topicSummary: topic.summary,
    subtopics: topic.subtopics ? [...topic.subtopics] : [],
    domainId: normalizedDomainId,
    domainTitle: domainMeta.title,
    stageId: stage.id,
    stageTitle: stage.title,
    stageOrderIndex: stage.orderIndex,
    level: stage.level,
    questionCount: bankEntry.questions.length,
    passingScorePercent: TOPIC_ASSESSMENT_PASS_PERCENT,
    durationMinutes: TOPIC_ASSESSMENT_DURATION_MINUTES,
    questions: bankEntry.questions.map((q) => ({
      id: q.id,
      question: q.question,
      options: [...q.options] as [string, string, string, string],
    })),
  };
}

/**
 * Grades a student's submitted answers strictly against the authoritative topic assessment bank.
 * Validates domain ownership and answer indices before computing score and feedback.
 * Never modifies roadmap topic completion status.
 */
export function gradeTopicAssessmentSubmission(params: {
  domainId: string;
  topicId: string;
  answers: Record<string, number>;
}): TopicAssessmentSubmissionResult {
  const normalizedDomainId = normalizeDomainId(params.domainId);
  const bankEntry = TOPIC_ASSESSMENT_MAP[params.topicId];
  if (!bankEntry) {
    throw new Error(`Topic assessment not found for topic "${params.topicId}".`);
  }
  if (bankEntry.domainId !== normalizedDomainId) {
    throw new Error(
      `Topic "${params.topicId}" belongs to "${bankEntry.domainId}", not "${normalizedDomainId}".`
    );
  }

  const stage = ALL_SKILL_ROADMAP_STAGES.find(
    (s) => s.domainId === normalizedDomainId && s.id === bankEntry.stageId
  );
  const topic = stage?.topics.find((t) => t.id === params.topicId);
  if (!stage || !topic) {
    throw new Error(`Roadmap topic metadata not found for "${params.topicId}".`);
  }

  const questionFeedback: TopicAssessmentQuestionFeedback[] = bankEntry.questions.map((q) => {
    const selectedIndex = params.answers[q.id];
    if (
      typeof selectedIndex !== 'number' ||
      !Number.isInteger(selectedIndex) ||
      selectedIndex < 0 ||
      selectedIndex > 3
    ) {
      throw new Error(`Invalid or missing answer selection for question "${q.id}".`);
    }
    const isCorrect = selectedIndex === q.correctIndex;
    return {
      questionId: q.id,
      question: q.question,
      options: [...q.options] as [string, string, string, string],
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
    };
  });

  const totalQuestions = questionFeedback.length;
  const correctCount = questionFeedback.filter((item) => item.isCorrect).length;
  const scorePercent = Math.round((correctCount / Math.max(1, totalQuestions)) * 100);
  const passed = scorePercent >= TOPIC_ASSESSMENT_PASS_PERCENT;
  const status: LearningStatus = passed ? 'completed' : 'in_progress';

  return {
    assessmentId: getTopicAssessmentId(topic.id),
    topicId: topic.id,
    topicTitle: topic.title,
    domainId: normalizedDomainId,
    stageId: stage.id,
    level: stage.level,
    status,
    passed,
    scorePercent,
    correctCount,
    totalQuestions,
    durationMinutes: TOPIC_ASSESSMENT_DURATION_MINUTES,
    submittedAtIso: new Date().toISOString(),
    questionFeedback,
  };
}
