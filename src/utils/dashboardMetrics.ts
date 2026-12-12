import { TOPIC_PRACTICE_BY_ID } from '../data/practice';
import { ALL_SKILL_ROADMAP_STAGES } from '../data/roadmap';
import { SAMPLE_ASSESSMENTS, SAMPLE_PRACTICE_CHALLENGES } from '../data/sampleData';
import {
  extractTopicIdFromAssessmentId,
  TOPIC_ASSESSMENT_PASS_PERCENT,
} from '../services/assessmentEngine';
import {
  AssessmentAttemptHistoryEntry,
  AssessmentAttemptRecord,
  PracticeProgressRecord,
  TopicProgressRecord,
} from '../types/careerpilot';

export interface CalendarWeekBounds {
  startMs: number;
  endMs: number;
  rangeLabel: string;
}

export interface WeeklyLearningSummary {
  weekRangeLabel: string;
  topicsCompletedThisWeek: number;
  practiceCompletedThisWeek: number;
  assessmentsCompletedThisWeek: number;
  assessmentAttemptsThisWeek: number;
  studyHoursTracked: false;
  hasAnyWeeklyActivity: boolean;
}

export type DashboardActivityType =
  | 'Topic Assessment'
  | 'Practice Exercise'
  | 'Roadmap Topic';

export type DashboardActivityStatus =
  | 'passed'
  | 'failed'
  | 'completed'
  | 'in_progress';

export interface DashboardActivityItem {
  id: string;
  title: string;
  activityType: DashboardActivityType;
  timestampMs: number;
  dateTimeLabel: string;
  scoreText?: string;
  status: DashboardActivityStatus;
}

const TOPIC_TITLE_BY_ID: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const stage of ALL_SKILL_ROADMAP_STAGES) {
    for (const topic of stage.topics) {
      map[topic.id] = topic.title;
    }
  }
  return map;
})();

const LEGACY_PRACTICE_TITLE_BY_ID: Record<string, string> = SAMPLE_PRACTICE_CHALLENGES.reduce<
  Record<string, string>
>((acc, item) => {
  acc[item.id] = item.title;
  return acc;
}, {});

const LEGACY_ASSESSMENT_TITLE_BY_ID: Record<string, string> = SAMPLE_ASSESSMENTS.reduce<
  Record<string, string>
>((acc, item) => {
  acc[item.id] = item.title;
  return acc;
}, {});

export function getCalendarWeekBounds(now: Date = new Date()): CalendarWeekBounds {
  const local = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const day = local.getDay();
  // Monday as start of calendar week (Mon 00:00:00.000 -> Sun 23:59:59.999)
  const diffToMonday = day === 0 ? 6 : day - 1;
  const start = new Date(local);
  start.setDate(local.getDate() - diffToMonday);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  const startLabel = start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const endLabel = end.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

  return {
    startMs: start.getTime(),
    endMs: end.getTime(),
    rangeLabel: `${startLabel} – ${endLabel}`,
  };
}

function isWithinRange(tsMs: number | undefined, startMs: number, endMs: number): boolean {
  return typeof tsMs === 'number' && Number.isFinite(tsMs) && tsMs >= startMs && tsMs <= endMs;
}

export function formatActivityDateTime(tsMs: number): string {
  return new Date(tsMs).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function computeWeeklyLearningSummary(params: {
  topicProgressMap: Record<string, TopicProgressRecord>;
  practiceProgressMap: Record<string, PracticeProgressRecord>;
  assessmentResults: Record<string, AssessmentAttemptRecord>;
  assessmentAttemptHistory: Record<string, AssessmentAttemptHistoryEntry[]>;
  now?: Date;
}): WeeklyLearningSummary {
  const { startMs, endMs, rangeLabel } = getCalendarWeekBounds(params.now);

  const topicsCompletedThisWeek = Object.values(params.topicProgressMap).filter(
    (record) =>
      record.status === 'completed' && isWithinRange(record.updatedAtMs, startMs, endMs)
  ).length;

  const practiceCompletedThisWeek = Object.values(params.practiceProgressMap).filter(
    (record) =>
      record.status === 'completed' && isWithinRange(record.updatedAtMs, startMs, endMs)
  ).length;

  const completedAssessmentKeys = new Set<string>();
  const countedAttemptDocIds = new Set<string>();
  let assessmentAttemptsThisWeek = 0;

  for (const [topicId, attempts] of Object.entries(params.assessmentAttemptHistory)) {
    for (const attempt of attempts) {
      if (countedAttemptDocIds.has(attempt.attemptDocId)) continue;
      countedAttemptDocIds.add(attempt.attemptDocId);

      if (!isWithinRange(attempt.attemptedAtMs, startMs, endMs)) continue;
      assessmentAttemptsThisWeek += 1;

      if (attempt.passed || attempt.status === 'completed') {
        completedAssessmentKeys.add(topicId);
      }
    }
  }

  for (const record of Object.values(params.assessmentResults)) {
    const topicId = extractTopicIdFromAssessmentId(record.assessmentId);
    const hasHistory = topicId ? (params.assessmentAttemptHistory[topicId]?.length ?? 0) > 0 : false;
    if (hasHistory) continue;

    if (!isWithinRange(record.updatedAtMs, startMs, endMs)) continue;
    assessmentAttemptsThisWeek += 1;

    const passed =
      record.status === 'completed' || record.scorePercent >= TOPIC_ASSESSMENT_PASS_PERCENT;
    if (passed) {
      completedAssessmentKeys.add(topicId ?? record.assessmentId);
    }
  }

  const assessmentsCompletedThisWeek = completedAssessmentKeys.size;
  const hasAnyWeeklyActivity =
    topicsCompletedThisWeek > 0 ||
    practiceCompletedThisWeek > 0 ||
    assessmentsCompletedThisWeek > 0 ||
    assessmentAttemptsThisWeek > 0;

  return {
    weekRangeLabel: rangeLabel,
    topicsCompletedThisWeek,
    practiceCompletedThisWeek,
    assessmentsCompletedThisWeek,
    assessmentAttemptsThisWeek,
    studyHoursTracked: false,
    hasAnyWeeklyActivity,
  };
}

export function buildDashboardRecentActivities(params: {
  topicProgressMap: Record<string, TopicProgressRecord>;
  practiceProgressMap: Record<string, PracticeProgressRecord>;
  assessmentResults: Record<string, AssessmentAttemptRecord>;
  assessmentAttemptHistory: Record<string, AssessmentAttemptHistoryEntry[]>;
  maxItems?: number;
}): DashboardActivityItem[] {
  const {
    topicProgressMap,
    practiceProgressMap,
    assessmentResults,
    assessmentAttemptHistory,
    maxItems = 8,
  } = params;

  const deduped = new Map<string, DashboardActivityItem>();

  // 1. Assessment attempts (every attempt shown separately, Passed vs Failed)
  for (const [topicId, attempts] of Object.entries(assessmentAttemptHistory)) {
    const topicTitle = TOPIC_TITLE_BY_ID[topicId] ?? topicId;
    for (const attempt of attempts) {
      if (!Number.isFinite(attempt.attemptedAtMs)) continue;
      const itemId = `assessment-${attempt.attemptDocId}`;
      if (deduped.has(itemId)) continue;
      const isPassed = attempt.passed || attempt.status === 'completed';

      deduped.set(itemId, {
        id: itemId,
        title: topicTitle,
        activityType: 'Topic Assessment',
        timestampMs: attempt.attemptedAtMs,
        dateTimeLabel: formatActivityDateTime(attempt.attemptedAtMs),
        scoreText: `${attempt.scorePercent}% (${attempt.correctCount}/${attempt.totalQuestions})`,
        status: isPassed ? 'passed' : 'failed',
      });
    }
  }

  // Fallback for summary assessment docs without attempt history entries
  for (const record of Object.values(assessmentResults)) {
    if (typeof record.updatedAtMs !== 'number' || !Number.isFinite(record.updatedAtMs)) {
      continue;
    }
    const topicId = extractTopicIdFromAssessmentId(record.assessmentId);
    if (topicId && (assessmentAttemptHistory[topicId]?.length ?? 0) > 0) {
      continue;
    }

    const itemId = `assessment-summary-${record.assessmentId}`;
    if (deduped.has(itemId)) continue;
    const isPassed =
      record.status === 'completed' || record.scorePercent >= TOPIC_ASSESSMENT_PASS_PERCENT;
    const title = topicId
      ? TOPIC_TITLE_BY_ID[topicId] ?? topicId
      : LEGACY_ASSESSMENT_TITLE_BY_ID[record.assessmentId] ?? record.assessmentId;

    deduped.set(itemId, {
      id: itemId,
      title,
      activityType: 'Topic Assessment',
      timestampMs: record.updatedAtMs,
      dateTimeLabel: formatActivityDateTime(record.updatedAtMs),
      scoreText: `${record.scorePercent}% (${record.correctCount}/${record.totalQuestions})`,
      status: isPassed ? 'passed' : 'failed',
    });
  }

  // 2. Practice exercises (Completed vs In Progress)
  for (const record of Object.values(practiceProgressMap)) {
    if (record.status !== 'completed' && record.status !== 'in_progress') continue;
    if (typeof record.updatedAtMs !== 'number' || !Number.isFinite(record.updatedAtMs)) {
      continue;
    }

    const itemId = `practice-${record.challengeId}`;
    if (deduped.has(itemId)) continue;
    const title =
      TOPIC_PRACTICE_BY_ID[record.challengeId]?.title ??
      LEGACY_PRACTICE_TITLE_BY_ID[record.challengeId] ??
      record.challengeId;

    deduped.set(itemId, {
      id: itemId,
      title,
      activityType: 'Practice Exercise',
      timestampMs: record.updatedAtMs,
      dateTimeLabel: formatActivityDateTime(record.updatedAtMs),
      status: record.status === 'completed' ? 'completed' : 'in_progress',
    });
  }

  // 3. Roadmap topics (Completed vs In Progress — strictly separate from assessments)
  for (const record of Object.values(topicProgressMap)) {
    if (record.status !== 'completed' && record.status !== 'in_progress') continue;
    if (typeof record.updatedAtMs !== 'number' || !Number.isFinite(record.updatedAtMs)) {
      continue;
    }

    const itemId = `topic-${record.topicId}`;
    if (deduped.has(itemId)) continue;
    const title = TOPIC_TITLE_BY_ID[record.topicId] ?? record.topicId;

    deduped.set(itemId, {
      id: itemId,
      title,
      activityType: 'Roadmap Topic',
      timestampMs: record.updatedAtMs,
      dateTimeLabel: formatActivityDateTime(record.updatedAtMs),
      status: record.status === 'completed' ? 'completed' : 'in_progress',
    });
  }

  return Array.from(deduped.values())
    .sort((a, b) => b.timestampMs - a.timestampMs)
    .slice(0, maxItems);
}
