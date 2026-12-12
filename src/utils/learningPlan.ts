import {
  AssessmentAttemptHistoryEntry,
  AssessmentAttemptRecord,
  AssessmentModule,
  LearningStatus,
  PracticeChallenge,
  RoadmapModule,
  RoadmapStage,
  RoadmapTopic,
  SkillLevel,
  StudentProfile,
  TodayPlanItem,
} from '../types/careerpilot';

export function normalizeDomainId(domainId: string): string {
  const cleaned = domainId.trim().toLowerCase();
  if (!cleaned) return '';
  if (
    cleaned === 'full-stack-web' ||
    cleaned === 'full stack web' ||
    cleaned === 'full stack web development'
  ) {
    return 'full-stack-web';
  }
  if (cleaned === 'data-analytics') {
    return 'data-analytics-bi';
  }
  if (cleaned === 'product-ux-design') {
    return 'ui-ux-design';
  }
  if (cleaned === 'cloud-devops-basics') {
    return 'cloud-devops';
  }
  if (cleaned === 'business-systems') {
    return 'data-analytics-bi';
  }
  if (cleaned === 'embedded-iot') {
    return 'networking-infrastructure';
  }
  return cleaned;
}

const LEGACY_TOPIC_COMPATIBILITY_MAP: Record<string, string[]> = {
  // Domain 8: Cloud Computing & DevOps legacy IDs (cloud-t1..t14)
  'cloud-t1': ['cloud-devops-t1', 'cloud-devops-t3'],
  'cloud-t2': ['cloud-devops-t3'],
  'cloud-t3': ['cloud-devops-t2'],
  'cloud-t4': ['cloud-devops-t4'],
  'cloud-t5': ['cloud-devops-t5'],
  'cloud-t6': ['cloud-devops-t6', 'cloud-devops-t7'],
  'cloud-t7': ['cloud-devops-t9'],
  'cloud-t8': ['cloud-devops-t14'],
  'cloud-t9': ['cloud-devops-t11'],
  'cloud-t10': ['cloud-devops-t8', 'cloud-devops-t10'],
  'cloud-t11': ['cloud-devops-t12'],
  'cloud-t12': ['cloud-devops-t13'],
  'cloud-t13': ['cloud-devops-t17'],
  'cloud-t14': ['cloud-devops-t16'],

  // Domain 9: Networking & IT Infrastructure legacy IDs (net-t1..t14)
  'net-t1': ['net-infra-t1'],
  'net-t2': ['net-infra-t1'],
  'net-t3': ['net-infra-t2'],
  'net-t4': ['net-infra-t3'],
  'net-t5': ['net-infra-t4', 'net-infra-t6'],
  'net-t6': ['net-infra-t9'],
  'net-t7': ['net-infra-t7', 'net-infra-t8'],
  'net-t8': ['net-infra-t5', 'net-infra-t12'],
  'net-t9': ['net-infra-t10'],
  'net-t10': ['net-infra-t11'],
  'net-t11': ['net-infra-t13'],
  'net-t12': ['net-infra-t18'],
  'net-t13': ['net-infra-t15'],
  'net-t14': ['net-infra-t14'],

  // Domain 10: UI/UX Design legacy IDs (ux-t1..t14)
  'ux-t1': ['uiux-t1'],
  'ux-t2': ['uiux-t2'],
  'ux-t3': ['uiux-t2'],
  'ux-t4': ['uiux-t5'],
  'ux-t5': ['uiux-t5', 'uiux-t9'],
  'ux-t6': ['uiux-t14'],
  'ux-t7': ['uiux-t3', 'uiux-t4'],
  'ux-t8': ['uiux-t12'],
  'ux-t9': ['uiux-t6', 'uiux-t13'],
  'ux-t10': ['uiux-t7', 'uiux-t15'],
  'ux-t11': ['uiux-t12'],
  'ux-t12': ['uiux-t11'],
  'ux-t13': ['uiux-t17'],
  'ux-t14': ['uiux-t10', 'uiux-t16', 'uiux-t18'],
};

const STATUS_RANK: Record<LearningStatus, number> = {
  not_started: 0,
  pending: 1,
  in_progress: 2,
  completed: 3,
};

export function resolveTopicStatusesWithLegacyCompatibility(
  savedStatuses: Record<string, LearningStatus>
): Record<string, LearningStatus> {
  const resolved: Record<string, LearningStatus> = { ...savedStatuses };

  for (const [legacyId, status] of Object.entries(savedStatuses)) {
    const mappedTargets = LEGACY_TOPIC_COMPATIBILITY_MAP[legacyId];
    if (!mappedTargets) continue;

    for (const targetId of mappedTargets) {
      // Explicit progress saved on the new topic ID always takes precedence
      if (savedStatuses[targetId] !== undefined) continue;
      const existing = resolved[targetId];
      if (!existing || STATUS_RANK[status] > STATUS_RANK[existing]) {
        resolved[targetId] = status;
      }
    }
  }

  return resolved;
}

const LEVEL_PRIORITY: Record<SkillLevel, SkillLevel[]> = {
  Beginner: ['Beginner', 'Intermediate', 'Advanced'],
  Intermediate: ['Intermediate', 'Beginner', 'Advanced'],
  Advanced: ['Advanced', 'Intermediate', 'Beginner'],
};

export function getEffectiveStagesForDomain(
  allStages: RoadmapStage[],
  domainId: string
): RoadmapStage[] {
  const normalized = normalizeDomainId(domainId);
  const matching = allStages
    .filter((s) => s.domainId === normalized)
    .sort((a, b) => a.orderIndex - b.orderIndex);
  if (matching.length > 0) return matching;
  return allStages
    .filter((s) => s.domainId === 'full-stack-web')
    .sort((a, b) => a.orderIndex - b.orderIndex);
}

export function getModuleCompletionStats(mod: RoadmapModule): {
  completedCount: number;
  inProgressCount: number;
  totalCount: number;
  status: LearningStatus;
  percent: number;
} {
  const totalCount = mod.topics.length;
  const completedCount = mod.topics.filter((t) => t.status === 'completed').length;
  const inProgressCount = mod.topics.filter((t) => t.status === 'in_progress').length;
  const status: LearningStatus =
    totalCount > 0 && completedCount === totalCount
      ? 'completed'
      : completedCount > 0 || inProgressCount > 0
        ? 'in_progress'
        : 'not_started';
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  return { completedCount, inProgressCount, totalCount, status, percent };
}

export function getStageCompletionStats(stage: RoadmapStage): {
  completedTopics: number;
  totalTopics: number;
  completedModules: number;
  totalModules: number;
  status: LearningStatus;
  percent: number;
} {
  const totalTopics = stage.topics.length;
  const completedTopics = stage.topics.filter((t) => t.status === 'completed').length;
  const inProgressTopics = stage.topics.filter((t) => t.status === 'in_progress').length;
  const totalModules = stage.modules.length;
  const completedModules = stage.modules.filter(
    (m) => m.topics.length > 0 && m.topics.every((t) => t.status === 'completed')
  ).length;
  const status: LearningStatus =
    totalTopics > 0 && completedTopics === totalTopics
      ? 'completed'
      : completedTopics > 0 || inProgressTopics > 0
        ? 'in_progress'
        : 'not_started';
  const percent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  return {
    completedTopics,
    totalTopics,
    completedModules,
    totalModules,
    status,
    percent,
  };
}

export function getNextIncompleteTopic(
  stages: RoadmapStage[],
  skillLevel: SkillLevel
): { stage: RoadmapStage; topic: RoadmapTopic } | null {
  const orderedPriorities = LEVEL_PRIORITY[skillLevel];

  // Prefer in-progress topics in the student's level order first
  for (const level of orderedPriorities) {
    for (const stage of stages) {
      if (stage.level !== level) continue;
      const inProgress = stage.topics.find((t) => t.status === 'in_progress');
      if (inProgress) return { stage, topic: inProgress };
    }
  }

  // Otherwise pick the first incomplete topic in sequential stage order
  for (const level of orderedPriorities) {
    for (const stage of stages) {
      if (stage.level !== level) continue;
      const next = stage.topics.find((t) => t.status !== 'completed');
      if (next) return { stage, topic: next };
    }
  }

  return null;
}

export function buildDailyLearningPlan(params: {
  stages: RoadmapStage[];
  skillLevel: SkillLevel;
  domainId: string;
  practices?: PracticeChallenge[];
  assessments?: AssessmentModule[];
  checkedPlanIds: string[];
  completedPracticeIds?: string[];
  assessmentResults?: Record<string, AssessmentAttemptRecord>;
}): TodayPlanItem[] {
  const { stages, skillLevel } = params;

  const items: TodayPlanItem[] = [];

  const levelRank = (lvl: SkillLevel) => LEVEL_PRIORITY[skillLevel].indexOf(lvl);
  const prioritizedStages = [...stages].sort((a, b) => {
    const rankDiff = levelRank(a.level) - levelRank(b.level);
    if (rankDiff !== 0) return rankDiff;
    return a.orderIndex - b.orderIndex;
  });

  for (const stage of prioritizedStages) {
    for (const mod of stage.modules) {
      const incompleteTopics = mod.topics.filter((t) => t.status !== 'completed');
      for (const topic of incompleteTopics) {
        const planId = `plan-topic-${topic.id}`;

        items.push({
          id: planId,
          title: topic.title,
          type: 'Concept Study',
          durationMinutes: 0,
          status: topic.status === 'in_progress' ? 'in_progress' : 'not_started',
          targetRoute: '/roadmap',
          topicId: topic.id,
          stageLabel:
            stage.modules.length === 1 || mod.title === stage.title
              ? stage.title
              : `${stage.title} · ${mod.title.replace(/^Module \d+:\s*/i, '')}`,
        });

        if (items.length >= 3) {
          return items;
        }
      }
    }
  }

  return items;
}

export interface LevelProgressBreakdown {
  level: SkillLevel;
  completedTopics: number;
  totalTopics: number;
  completedModules: number;
  totalModules: number;
  completedStages: number;
  totalStages: number;
  percent: number;
}

export interface RealProgressSummary {
  completedTopicsCount: number;
  inProgressTopicsCount: number;
  totalTopicsCount: number;
  completedModulesCount: number;
  totalModulesCount: number;
  completedStagesCount: number;
  totalStagesCount: number;
  levelBreakdown: LevelProgressBreakdown[];
  completedPracticesCount: number;
  totalPracticesCount: number;
  completedAssessmentsCount: number;
  totalAssessmentsCount: number;
  completedActivitiesCount: number;
  totalActivitiesCount: number;
  overallProgressPercent: number;
  pendingDailyTasksCount: number;
  pendingStageTopicsCount: number;
  currentStage: RoadmapStage | undefined;
}

export function computeRealProgressMetrics(params: {
  profile: StudentProfile;
  stages: RoadmapStage[];
  practices: PracticeChallenge[];
  assessments: AssessmentModule[];
  checkedPlanIds: string[];
  completedPracticeIds: string[];
  assessmentResults: Record<string, AssessmentAttemptRecord>;
  assessmentAttemptHistory?: Record<string, AssessmentAttemptHistoryEntry[]>;
  domainTopicIds?: string[];
  todayPlan: TodayPlanItem[];
}): RealProgressSummary {
  const {
    profile,
    stages,
    practices,
    assessments,
    completedPracticeIds,
    assessmentResults,
    assessmentAttemptHistory = {},
    domainTopicIds,
    todayPlan,
  } = params;

  const normalizedDomain = normalizeDomainId(profile.activeDomainId);
  const allTopics = stages.flatMap((s) => s.topics);
  const completedTopics = allTopics.filter((t) => t.status === 'completed');
  const inProgressTopics = allTopics.filter((t) => t.status === 'in_progress');

  const allModules = stages.flatMap((s) => s.modules);
  const completedModulesCount = allModules.filter(
    (m) => m.topics.length > 0 && m.topics.every((t) => t.status === 'completed')
  ).length;
  const completedStagesCount = stages.filter(
    (s) => s.topics.length > 0 && s.topics.every((t) => t.status === 'completed')
  ).length;

  const levelBreakdown: LevelProgressBreakdown[] = (
    ['Beginner', 'Intermediate', 'Advanced'] as SkillLevel[]
  ).map((level) => {
    const levelStages = stages.filter((s) => s.level === level);
    const levelModules = levelStages.flatMap((s) => s.modules);
    const levelTopics = levelStages.flatMap((s) => s.topics);
    const doneTopics = levelTopics.filter((t) => t.status === 'completed').length;
    const doneModules = levelModules.filter(
      (m) => m.topics.length > 0 && m.topics.every((t) => t.status === 'completed')
    ).length;
    const doneStages = levelStages.filter(
      (s) => s.topics.length > 0 && s.topics.every((t) => t.status === 'completed')
    ).length;

    return {
      level,
      completedTopics: doneTopics,
      totalTopics: levelTopics.length,
      completedModules: doneModules,
      totalModules: levelModules.length,
      completedStages: doneStages,
      totalStages: levelStages.length,
      percent: levelTopics.length > 0 ? Math.round((doneTopics / levelTopics.length) * 100) : 0,
    };
  });

  const domainPractices = practices.filter((p) => p.domainId === normalizedDomain);
  const completedDomainPractices = domainPractices.filter((p) =>
    completedPracticeIds.includes(p.id)
  );

  const domainAssessments = assessments.filter((a) => a.domainId === normalizedDomain);
  const completedTopicAssessmentsCount = domainTopicIds
    ? domainTopicIds.filter((topicId) => {
        const summary = assessmentResults[`topic-${topicId}`];
        const history = assessmentAttemptHistory[topicId] ?? [];
        return (
          summary?.status === 'completed' ||
          history.some((attempt) => attempt.passed || attempt.status === 'completed')
        );
      }).length
    : domainAssessments.filter((a) => assessmentResults[a.id]?.status === 'completed').length;
  const totalTopicAssessmentsCount = domainTopicIds
    ? domainTopicIds.length
    : domainAssessments.length;

  const completedActivitiesCount = completedTopics.length;
  const totalActivitiesCount = allTopics.length;
  const overallProgressPercent =
    allTopics.length > 0 ? Math.round((completedTopics.length / allTopics.length) * 100) : 0;

  const pendingDailyTasksCount = todayPlan.filter((item) => item.status !== 'completed').length;

  const levelStages = stages.filter((s) => s.level === profile.currentSkillLevel);
  const targetStageTopics = (levelStages.length > 0 ? levelStages : stages).flatMap((s) => s.topics);
  const pendingStageTopicsCount = targetStageTopics.filter((t) => t.status !== 'completed').length;

  const nextMatch = getNextIncompleteTopic(stages, profile.currentSkillLevel);
  const currentStage =
    nextMatch?.stage ??
    (stages.length > 0 ? stages[stages.length - 1] : undefined);

  return {
    completedTopicsCount: completedTopics.length,
    inProgressTopicsCount: inProgressTopics.length,
    totalTopicsCount: allTopics.length,
    completedModulesCount,
    totalModulesCount: allModules.length,
    completedStagesCount,
    totalStagesCount: stages.length,
    levelBreakdown,
    completedPracticesCount: completedDomainPractices.length,
    totalPracticesCount: domainPractices.length,
    completedAssessmentsCount: completedTopicAssessmentsCount,
    totalAssessmentsCount: totalTopicAssessmentsCount,
    completedActivitiesCount,
    totalActivitiesCount,
    overallProgressPercent,
    pendingDailyTasksCount,
    pendingStageTopicsCount,
    currentStage,
  };
}
