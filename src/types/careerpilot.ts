export type AppRoute =
  | '/'
  | '/login'
  | '/register'
  | '/dashboard'
  | '/domains'
  | '/roadmap'
  | '/resources'
  | '/practice'
  | '/assessments'
  | '/projects'
  | '/project-ideas'
  | '/progress'
  | '/profile'
  | '/settings'
  | '/admin';

export type LearningStatus = 'completed' | 'in_progress' | 'pending' | 'not_started';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type DomainCategory =
  | 'All Domains'
  | 'Software Development'
  | 'AI & Data'
  | 'Infrastructure & Security'
  | 'Design & Experience';

export interface StudentProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  institution: string;
  academicBackground: string;
  graduationYear: string;
  currentYear: string;
  activeDomainId: string;
  currentSkillLevel: SkillLevel;
  dailyLearningHours: number;
  weeklyStudyTargetHours: number;
  preferredLearningMethod: string;
  learningGoals: string;
  avatarUrl: string;
  interests: string[];
  joinedLabel: string;
}

export interface CareerDomainExampleProject {
  title: string;
  level: SkillLevel;
  description: string;
}

export interface CareerDomainStageSummary {
  level: SkillLevel;
  title: string;
  focus: string;
}

export interface CareerDomain {
  id: string;
  title: string;
  category: Exclude<DomainCategory, 'All Domains'>;
  shortDescription: string;
  whatIsThisDomain: string;
  whyLearnThisDomain: string;
  whoItSuits: string;
  estimatedMonths: number;
  coreSkills: string[];
  toolsAndTechnologies: string[];
  prerequisites: string[];
  programmingRequirement: string;
  difficultyRange: string;
  moduleCount: number;
  projectCount: number;
  stageSummaries: CareerDomainStageSummary[];
  exampleProjects: CareerDomainExampleProject[];
  imageUrl?: string;
  accentGlyph:
    | 'code'
    | 'smartphone'
    | 'check'
    | 'brain'
    | 'sparkles'
    | 'chart'
    | 'shield'
    | 'cloud'
    | 'network'
    | 'compass';
}

export interface TopicCodeExample {
  language: string;
  title: string;
  code: string;
  lineByLine: { line: string; explanation: string }[];
  expectedOutput: string;
  practiceTask: string;
}

export interface TopicDiagramExample {
  title: string;
  stepsOrDiagram: string[];
  guidedExercise: string;
}

export interface StudySessionTemplate {
  id: string;
  title: string;
  durationMinutes: number;
  focus: string;
  termsExplained?: { term: string; definition: string }[];
  explanation?: string;
  codeExample?: TopicCodeExample;
  diagramExample?: TopicDiagramExample;
}

export interface TopicQuickQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RoadmapTopic {
  id: string;
  title: string;
  moduleId?: string;
  moduleTitle?: string;
  level?: SkillLevel;
  estimatedHours: number;
  suggestedTimeLabel?: string;
  status: LearningStatus;
  summary: string;
  subtopics?: string[];
  prerequisites?: string[];
  prerequisiteIds?: string[];
  prerequisiteLabels?: string[];
  whyImportant?: string;
  learningObjectives?: string[];
  explanation?: string;
  practicalDemo?: string;
  sessions?: StudySessionTemplate[];
  practiceExercisePrompt?: string;
  practiceId?: string;
  quickQuiz?: TopicQuickQuizQuestion[];
  assessmentId?: string;
  resourceIds?: string[];
  completionCriteria?: string[];
}

export interface RoadmapModule {
  id: string;
  title: string;
  description: string;
  orderIndex: number;
  topics: RoadmapTopic[];
}

export interface RoadmapStage {
  id: string;
  domainId: string;
  level: SkillLevel;
  orderIndex: number;
  title: string;
  objective: string;
  modules: RoadmapModule[];
  assessmentId?: string;
  completionCriteria?: string[];
  topics: RoadmapTopic[];
}

export interface StageProgressRecord {
  stageId: string;
  domainId: string;
  level: SkillLevel;
  status: LearningStatus;
  completedTopicsCount: number;
  totalTopicsCount: number;
}

export interface LessonProgressRecord {
  lessonId: string;
  topicId: string;
  domainId: string;
  status: LearningStatus;
  minutesSpent: number;
}

export interface LearningResource {
  id: string;
  title: string;
  domainId: string;
  level: SkillLevel;
  format: 'Official Documentation' | 'Interactive Guide' | 'Study Outline' | 'Reference Manual';
  sourceName: string;
  sourceUrl: string | null;
  durationMinutes: number;
  description: string;
  isOfficialReference: boolean;
  verificationStatus?: 'verified' | 'unverified';
}

export interface PracticeChallenge {
  id: string;
  title: string;
  domainId: string;
  stageId?: string;
  level: SkillLevel;
  estimatedMinutes: number;
  conceptFocus: string;
  status: LearningStatus;
  promptSummary: string;
  sampleQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AssessmentModule {
  id: string;
  title: string;
  domainId: string;
  stageId?: string;
  level: SkillLevel;
  questionCount: number;
  durationMinutes: number;
  status: LearningStatus;
  sampleScorePercent?: number;
  topicsCovered: string[];
  questions?: AssessmentQuestion[];
}

export interface AssessmentAttemptRecord {
  assessmentId: string;
  domainId: string;
  status: LearningStatus;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  durationMinutes: number;
}

export interface GuidedProject {
  id: string;
  title: string;
  domainId: string;
  level: SkillLevel;
  estimatedHours: number;
  status: LearningStatus;
  learningOutcome: string;
  skillsPracticed: string[];
  milestones: {
    id: string;
    label: string;
    completed: boolean;
  }[];
}

export interface ProjectIdea {
  id: string;
  title: string;
  domainId: string;
  difficulty: SkillLevel;
  skillsRequired: string[];
  description: string;
  estimatedHours: number;
}

export interface TodayPlanItem {
  id: string;
  title: string;
  type: 'Concept Study' | 'Practice Drill' | 'Project Milestone' | 'Checkpoint Quiz';
  durationMinutes: number;
  status: LearningStatus;
  targetRoute: AppRoute;
  topicId?: string;
  practiceId?: string;
  assessmentId?: string;
  stageLabel?: string;
}

export interface WeeklyGoal {
  id: string;
  title: string;
  currentValue: number;
  targetValue: number;
  unit: string;
}

export interface LearningActivity {
  id: string;
  action: string;
  subject: string;
  timeLabel: string;
  status: LearningStatus;
}

export interface AdminDomainSummary {
  id: string;
  domainTitle: string;
  category: string;
  roadmapStages: number;
  practiceSets: number;
  guidedProjects: number;
  reviewStatus: 'Published' | 'Draft Review';
  lastUpdated: string;
}

export interface CareerPilotDataRepository {
  getStudentProfile(): Promise<StudentProfile>;
  getCareerDomains(): Promise<CareerDomain[]>;
  getRoadmapByDomain(domainId: string): Promise<RoadmapStage[]>;
  getResources(): Promise<LearningResource[]>;
  getPracticeChallenges(): Promise<PracticeChallenge[]>;
  getAssessments(): Promise<AssessmentModule[]>;
  getGuidedProjects(): Promise<GuidedProject[]>;
  getDashboardSnapshot(): Promise<{
    todayPlan: TodayPlanItem[];
    weeklyGoals: WeeklyGoal[];
    recentActivities: LearningActivity[];
    sampleMetrics: {
      overallProgressPercent: number;
      completedTopicsCount: number;
      totalTopicsCount: number;
    };
  }>;
  getAdminOverview(): Promise<{
    domainSummaries: AdminDomainSummary[];
    totals: {
      domainsCount: number;
      roadmapTopicsCount: number;
      projectsCount: number;
      assessmentsCount: number;
    };
  }>;
}
