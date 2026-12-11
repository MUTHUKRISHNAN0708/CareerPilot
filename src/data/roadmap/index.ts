import { RoadmapStage } from '../../types/careerpilot';
import { AI_DATA_ROADMAP_STAGES } from './aiDataDomains';
import { DESIGN_EXPERIENCE_ROADMAP_STAGES } from './designDomain';
import { INFRA_SECURITY_ROADMAP_STAGES } from './infraSecurityDomains';
import { SOFTWARE_DEVELOPMENT_ROADMAP_STAGES } from './softwareDomains';

export const ALL_SKILL_ROADMAP_STAGES: RoadmapStage[] = [
  ...SOFTWARE_DEVELOPMENT_ROADMAP_STAGES,
  ...AI_DATA_ROADMAP_STAGES,
  ...INFRA_SECURITY_ROADMAP_STAGES,
  ...DESIGN_EXPERIENCE_ROADMAP_STAGES,
];
