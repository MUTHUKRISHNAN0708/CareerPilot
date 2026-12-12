import { SkillLevel } from '../../types/careerpilot';

export interface TopicQuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface TopicAssessmentBankEntry {
  topicId: string;
  domainId: string;
  stageId: string;
  level: SkillLevel;
  questions: TopicQuizQuestion[];
}
