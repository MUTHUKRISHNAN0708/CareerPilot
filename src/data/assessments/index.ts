import { TopicAssessmentBankEntry } from './types';
import { WEB_TOPIC_ASSESSMENTS } from './webAssessments';
import { MOBILE_TOPIC_ASSESSMENTS } from './mobileAssessments';
import { QA_TOPIC_ASSESSMENTS } from './qaAssessments';
import { AIML_TOPIC_ASSESSMENTS } from './aimlAssessments';
import { GENAI_TOPIC_ASSESSMENTS } from './genaiAssessments';
import { DATA_BI_TOPIC_ASSESSMENTS } from './dataBiAssessments';
import { CYBER_TOPIC_ASSESSMENTS } from './cyberAssessments';
import { CLOUD_DEVOPS_TOPIC_ASSESSMENTS } from './cloudDevopsAssessments';
import { NETWORKING_TOPIC_ASSESSMENTS } from './networkingAssessments';
import { UIUX_TOPIC_ASSESSMENTS } from './uiuxAssessments';

export const ALL_TOPIC_ASSESSMENT_ENTRIES: TopicAssessmentBankEntry[] = [
  ...WEB_TOPIC_ASSESSMENTS,
  ...MOBILE_TOPIC_ASSESSMENTS,
  ...QA_TOPIC_ASSESSMENTS,
  ...AIML_TOPIC_ASSESSMENTS,
  ...GENAI_TOPIC_ASSESSMENTS,
  ...DATA_BI_TOPIC_ASSESSMENTS,
  ...CYBER_TOPIC_ASSESSMENTS,
  ...CLOUD_DEVOPS_TOPIC_ASSESSMENTS,
  ...NETWORKING_TOPIC_ASSESSMENTS,
  ...UIUX_TOPIC_ASSESSMENTS,
];

export const TOPIC_ASSESSMENT_MAP: Record<string, TopicAssessmentBankEntry> =
  ALL_TOPIC_ASSESSMENT_ENTRIES.reduce<Record<string, TopicAssessmentBankEntry>>((acc, entry) => {
    acc[entry.topicId] = entry;
    return acc;
  }, {});
