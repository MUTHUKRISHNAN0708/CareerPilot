import {
  ALL_TOPIC_PRACTICE_EXERCISES,
  TOPIC_PRACTICE_BY_ID,
  TOPIC_PRACTICE_BY_TOPIC_ID,
} from '../data/practice';
import { ALL_SKILL_ROADMAP_STAGES } from '../data/roadmap';
import { SAMPLE_CAREER_DOMAINS } from '../data/sampleData';
import {
  LearningStatus,
  PracticeExerciseFormat,
  PracticeProgressRecord,
  PracticeValidationOutcome,
  SkillLevel,
  TopicPracticeExercise,
} from '../types/careerpilot';
import { normalizeDomainId } from '../utils/learningPlan';

export const PRACTICE_FORMAT_LABELS: Record<PracticeExerciseFormat, string> = {
  code_challenge: 'Code Challenge',
  output_prediction: 'Output Prediction',
  sql_query: 'SQL Query',
  scenario_response: 'Scenario Response',
  test_case_design: 'Test Case Design',
  debugging: 'Debugging',
  architecture_config: 'Architecture & Config',
  design_critique: 'Design Critique',
};

export interface TopicPracticeExerciseItem {
  exercise: TopicPracticeExercise;
  status: 'not_started' | 'in_progress' | 'completed';
  attempts: number;
}

export interface TopicPracticeGroup {
  topicId: string;
  topicTitle: string;
  topicSummary: string;
  subtopics: string[];
  level: SkillLevel;
  exercises: TopicPracticeExerciseItem[];
  completedCount: number;
  inProgressCount: number;
  totalCount: number;
}

export interface StagePracticeGroup {
  stageId: string;
  stageTitle: string;
  stageOrderIndex: number;
  level: SkillLevel;
  objective: string;
  topics: TopicPracticeGroup[];
  completedCount: number;
  inProgressCount: number;
  totalCount: number;
}

export interface DomainPracticeHierarchy {
  domainId: string;
  domainTitle: string;
  stages: StagePracticeGroup[];
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  totalExercisesCount: number;
}

function normalizeText(value: string, collapseWhitespace: boolean): string {
  const trimmed = value.trim();
  return collapseWhitespace ? trimmed.replace(/\s+/g, ' ') : trimmed;
}

export function normalizePracticeStatus(
  status?: LearningStatus
): 'not_started' | 'in_progress' | 'completed' {
  if (status === 'completed') return 'completed';
  if (status === 'in_progress') return 'in_progress';
  return 'not_started';
}

export function getTopicPracticeExerciseById(exerciseId: string): TopicPracticeExercise | null {
  return TOPIC_PRACTICE_BY_ID[exerciseId] ?? null;
}

export function validatePracticeSubmission(
  exercise: TopicPracticeExercise,
  responseText: string
): PracticeValidationOutcome {
  const raw = responseText ?? '';
  const trimmed = raw.trim();

  if (exercise.validation.kind === 'exact_output') {
    const collapseWs = exercise.validation.normalizeWhitespace ?? true;
    const caseSensitive = exercise.validation.caseSensitive ?? false;
    const candidate = normalizeText(raw, collapseWs);
    const normalizedCandidate = caseSensitive ? candidate : candidate.toLowerCase();

    const matched =
      trimmed.length > 0 &&
      exercise.validation.expectedValues.some((expected) => {
        const normExpected = normalizeText(expected, collapseWs);
        return (caseSensitive ? normExpected : normExpected.toLowerCase()) === normalizedCandidate;
      });

    return {
      mode: 'auto_exact',
      passed: matched,
      summary: matched
        ? 'Exact match verified against the expected output.'
        : 'Output does not match the expected value yet. Check formatting, spacing, or calculation and try again.',
      checks: [
        {
          label: `Matches expected output (${exercise.expectedOutputOrCriteria})`,
          passed: matched,
        },
      ],
    };
  }

  if (exercise.validation.kind === 'pattern_checks') {
    if (!trimmed) {
      return {
        mode: 'auto_criteria',
        passed: false,
        summary: 'Enter your answer above to run the automated criteria check.',
        checks: exercise.validation.requiredPatterns.map((rule) => ({
          label: rule.label,
          passed: false,
        })),
      };
    }

    const requiredResults = exercise.validation.requiredPatterns.map((rule) => {
      const regex = new RegExp(rule.regexSource, rule.flags ?? '');
      return {
        label: rule.label,
        passed: regex.test(raw),
      };
    });

    const forbiddenResults = (exercise.validation.forbiddenPatterns ?? []).map((rule) => {
      const regex = new RegExp(rule.regexSource, rule.flags ?? '');
      return {
        label: rule.label,
        passed: !regex.test(raw),
      };
    });

    const allChecks = [...requiredResults, ...forbiddenResults];
    const allPassed = allChecks.every((c) => c.passed);

    return {
      mode: 'auto_criteria',
      passed: allPassed,
      summary: allPassed
        ? 'All automated structural & concept checks passed (automated pattern check — no live code execution).'
        : 'Some required criteria are missing or need revision. Review the check list below and update your answer.',
      checks: allChecks,
    };
  }

  const hasMeaningfulDraft = trimmed.length >= 20;
  return {
    mode: 'self_review',
    passed: hasMeaningfulDraft,
    summary: hasMeaningfulDraft
      ? 'Draft ready for self-review against the rubric checklist and reference solution.'
      : 'Write a complete response (at least a few sentences) before reviewing against the rubric.',
    checks: exercise.validation.rubricChecklist.map((criterion) => ({
      label: criterion,
      passed: hasMeaningfulDraft,
    })),
  };
}

export function getDomainPracticeHierarchy(params: {
  domainId: string;
  practiceProgressMap: Record<string, PracticeProgressRecord>;
}): DomainPracticeHierarchy {
  const normalizedDomainId = normalizeDomainId(params.domainId) || 'full-stack-web';
  const domainMeta =
    SAMPLE_CAREER_DOMAINS.find((d) => d.id === normalizedDomainId) ?? SAMPLE_CAREER_DOMAINS[0];

  const canonicalStages = ALL_SKILL_ROADMAP_STAGES.filter(
    (s) => s.domainId === domainMeta.id
  ).sort((a, b) => a.orderIndex - b.orderIndex);

  let domainCompleted = 0;
  let domainInProgress = 0;
  let domainTotal = 0;

  const stages: StagePracticeGroup[] = canonicalStages.map((stage) => {
    let stageCompleted = 0;
    let stageInProgress = 0;
    let stageTotal = 0;

    const topics: TopicPracticeGroup[] = stage.topics.map((topic) => {
      const topicExercises = TOPIC_PRACTICE_BY_TOPIC_ID[topic.id] ?? [];
      let topicCompleted = 0;
      let topicInProgress = 0;

      const exercises: TopicPracticeExerciseItem[] = topicExercises.map((exercise) => {
        const record = params.practiceProgressMap[exercise.id];
        const status = normalizePracticeStatus(record?.status);
        if (status === 'completed') {
          topicCompleted += 1;
        } else if (status === 'in_progress') {
          topicInProgress += 1;
        }
        return {
          exercise,
          status,
          attempts: record?.attempts ?? 0,
        };
      });

      stageCompleted += topicCompleted;
      stageInProgress += topicInProgress;
      stageTotal += exercises.length;

      return {
        topicId: topic.id,
        topicTitle: topic.title,
        topicSummary: topic.summary,
        subtopics: topic.subtopics ?? [],
        level: topic.level ?? stage.level,
        exercises,
        completedCount: topicCompleted,
        inProgressCount: topicInProgress,
        totalCount: exercises.length,
      };
    });

    domainCompleted += stageCompleted;
    domainInProgress += stageInProgress;
    domainTotal += stageTotal;

    return {
      stageId: stage.id,
      stageTitle: stage.title,
      stageOrderIndex: stage.orderIndex,
      level: stage.level,
      objective: stage.objective,
      topics,
      completedCount: stageCompleted,
      inProgressCount: stageInProgress,
      totalCount: stageTotal,
    };
  });

  return {
    domainId: domainMeta.id,
    domainTitle: domainMeta.title,
    stages,
    completedCount: domainCompleted,
    inProgressCount: domainInProgress,
    notStartedCount: Math.max(0, domainTotal - domainCompleted - domainInProgress),
    totalExercisesCount: domainTotal,
  };
}

export function getAllPracticeCountsSummary(): {
  totalExercises: number;
  byDomain: Record<string, number>;
} {
  const byDomain: Record<string, number> = {};
  for (const ex of ALL_TOPIC_PRACTICE_EXERCISES) {
    byDomain[ex.domainId] = (byDomain[ex.domainId] ?? 0) + 1;
  }
  return {
    totalExercises: ALL_TOPIC_PRACTICE_EXERCISES.length,
    byDomain,
  };
}

function draftStorageKey(uid: string | undefined, exerciseId: string): string {
  const safeUid = (uid || 'guest').replace(/[^a-zA-Z0-9_-]/g, '_');
  return `careerpilot_practice_draft_${safeUid}_${exerciseId}`;
}

export function loadPracticeDraft(uid: string | undefined, exerciseId: string): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(draftStorageKey(uid, exerciseId)) ?? '';
  } catch {
    return '';
  }
}

export function savePracticeDraft(
  uid: string | undefined,
  exerciseId: string,
  responseText: string
): void {
  if (typeof window === 'undefined') return;
  try {
    const key = draftStorageKey(uid, exerciseId);
    if (!responseText) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, responseText);
    }
  } catch {
    // Ignore quota or storage restriction errors cleanly
  }
}

export function clearPracticeDraft(uid: string | undefined, exerciseId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(draftStorageKey(uid, exerciseId));
  } catch {
    // Ignore
  }
}
