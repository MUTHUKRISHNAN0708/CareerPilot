import { RoadmapModule, RoadmapStage, RoadmapTopic, SkillLevel } from '../../types/careerpilot';

export interface SkillTopicInput {
  id: string;
  title: string;
  summary: string;
  subtopics: string[];
  prerequisites?: string[];
  estimatedHours: number;
  suggestedTimeLabel?: string;
}

export interface SkillModuleInput {
  id: string;
  title: string;
  description: string;
  topics: SkillTopicInput[];
}

export interface SkillStageInput {
  id: string;
  domainId: string;
  level: SkillLevel;
  orderIndex: number;
  title: string;
  objective: string;
  modules: SkillModuleInput[];
}

function formatSuggestedTime(hours: number, override?: string): string {
  if (override) return override;
  if (hours < 1) {
    return `${Math.round(hours * 60)} mins`;
  }
  return hours === 1 ? '1 hour' : `${hours} hours`;
}

export function buildSkillStage(input: SkillStageInput): RoadmapStage {
  const modules: RoadmapModule[] = input.modules.map((mod, modIdx) => {
    const topics: RoadmapTopic[] = mod.topics.map((topic) => ({
      id: topic.id,
      title: topic.title,
      moduleId: mod.id,
      moduleTitle: mod.title,
      level: input.level,
      estimatedHours: topic.estimatedHours,
      suggestedTimeLabel: formatSuggestedTime(topic.estimatedHours, topic.suggestedTimeLabel),
      status: 'not_started',
      summary: topic.summary,
      subtopics: topic.subtopics,
      prerequisites:
        topic.prerequisites && topic.prerequisites.length > 0
          ? topic.prerequisites
          : ['None — starts from zero prior knowledge'],
    }));

    return {
      id: mod.id,
      title: mod.title,
      description: mod.description,
      orderIndex: modIdx + 1,
      topics,
    };
  });

  return {
    id: input.id,
    domainId: input.domainId,
    level: input.level,
    orderIndex: input.orderIndex,
    title: input.title,
    objective: input.objective,
    modules,
    topics: modules.flatMap((m) => m.topics),
  };
}
