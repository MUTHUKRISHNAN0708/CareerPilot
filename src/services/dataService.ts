import { ALL_TOPIC_ASSESSMENT_ENTRIES } from '../data/assessments';
import {
  SAMPLE_ADMIN_SUMMARIES,
  SAMPLE_ASSESSMENTS,
  SAMPLE_CAREER_DOMAINS,
  SAMPLE_GUIDED_PROJECTS,
  SAMPLE_LEARNING_RESOURCES,
  SAMPLE_PRACTICE_CHALLENGES,
  SAMPLE_RECENT_ACTIVITIES,
  SAMPLE_ROADMAP_STAGES,
  SAMPLE_STUDENT_PROFILE,
  SAMPLE_TODAY_PLAN,
  SAMPLE_WEEKLY_GOALS,
} from '../data/sampleData';
import { CareerPilotDataRepository } from '../types/careerpilot';

/**
 * Stage 1 Sample Repository.
 * Designed as an async repository adapter so Stage 2 can swap in
 * Firebase Firestore or Supabase implementations without modifying UI views.
 */
class SampleCareerPilotRepository implements CareerPilotDataRepository {
  async getStudentProfile() {
    return SAMPLE_STUDENT_PROFILE;
  }

  async getCareerDomains() {
    return SAMPLE_CAREER_DOMAINS;
  }

  async getRoadmapByDomain(domainId: string) {
    const filtered = SAMPLE_ROADMAP_STAGES.filter((stage) => stage.domainId === domainId);
    if (filtered.length > 0) {
      return filtered;
    }
    return SAMPLE_ROADMAP_STAGES.filter((stage) => stage.domainId === 'full-stack-web');
  }

  async getResources() {
    return SAMPLE_LEARNING_RESOURCES;
  }

  async getPracticeChallenges() {
    return SAMPLE_PRACTICE_CHALLENGES;
  }

  async getAssessments() {
    return SAMPLE_ASSESSMENTS;
  }

  async getGuidedProjects() {
    return SAMPLE_GUIDED_PROJECTS;
  }

  async getDashboardSnapshot() {
    const webTopics = SAMPLE_ROADMAP_STAGES.filter((s) => s.domainId === 'full-stack-web').flatMap(
      (s) => s.topics
    );
    const completedTopicsCount = webTopics.filter((t) => t.status === 'completed').length;
    const totalTopicsCount = webTopics.length;

    return {
      todayPlan: SAMPLE_TODAY_PLAN,
      weeklyGoals: SAMPLE_WEEKLY_GOALS,
      recentActivities: SAMPLE_RECENT_ACTIVITIES,
      sampleMetrics: {
        overallProgressPercent: Math.round((completedTopicsCount / Math.max(1, totalTopicsCount)) * 100),
        completedTopicsCount,
        totalTopicsCount,
      },
    };
  }

  async getAdminOverview() {
    return {
      domainSummaries: SAMPLE_ADMIN_SUMMARIES,
      totals: {
        domainsCount: SAMPLE_CAREER_DOMAINS.length,
        roadmapTopicsCount: SAMPLE_ROADMAP_STAGES.reduce((acc, s) => acc + s.topics.length, 0),
        projectsCount: SAMPLE_GUIDED_PROJECTS.length,
        assessmentsCount: ALL_TOPIC_ASSESSMENT_ENTRIES.length,
      },
    };
  }
}

export const careerPilotService: CareerPilotDataRepository = new SampleCareerPilotRepository();
