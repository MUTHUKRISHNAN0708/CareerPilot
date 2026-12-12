import { AIML_PRACTICE_EXERCISES } from './aimlPractice';
import { CLOUD_DEVOPS_PRACTICE_EXERCISES } from './cloudDevopsPractice';
import { CYBER_PRACTICE_EXERCISES } from './cyberPractice';
import { DATA_BI_PRACTICE_EXERCISES } from './dataBiPractice';
import { GENAI_PRACTICE_EXERCISES } from './genaiPractice';
import { MOBILE_PRACTICE_EXERCISES } from './mobilePractice';
import { NETWORKING_PRACTICE_EXERCISES } from './networkingPractice';
import { QA_PRACTICE_EXERCISES } from './qaPractice';
import { TopicPracticeExercise } from './types';
import { UIUX_PRACTICE_EXERCISES } from './uiuxPractice';
import { WEB_PRACTICE_EXERCISES } from './webPractice';

export const ALL_TOPIC_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  ...WEB_PRACTICE_EXERCISES,
  ...MOBILE_PRACTICE_EXERCISES,
  ...QA_PRACTICE_EXERCISES,
  ...AIML_PRACTICE_EXERCISES,
  ...GENAI_PRACTICE_EXERCISES,
  ...DATA_BI_PRACTICE_EXERCISES,
  ...CYBER_PRACTICE_EXERCISES,
  ...CLOUD_DEVOPS_PRACTICE_EXERCISES,
  ...NETWORKING_PRACTICE_EXERCISES,
  ...UIUX_PRACTICE_EXERCISES,
];

export const TOPIC_PRACTICE_BY_ID: Record<string, TopicPracticeExercise> =
  ALL_TOPIC_PRACTICE_EXERCISES.reduce<Record<string, TopicPracticeExercise>>((acc, ex) => {
    acc[ex.id] = ex;
    return acc;
  }, {});

export const TOPIC_PRACTICE_BY_TOPIC_ID: Record<string, TopicPracticeExercise[]> =
  ALL_TOPIC_PRACTICE_EXERCISES.reduce<Record<string, TopicPracticeExercise[]>>((acc, ex) => {
    if (!acc[ex.topicId]) {
      acc[ex.topicId] = [];
    }
    acc[ex.topicId].push(ex);
    acc[ex.topicId].sort((a, b) => a.orderInTopic - b.orderInTopic);
    return acc;
  }, {});
