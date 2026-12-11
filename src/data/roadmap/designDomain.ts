import { RoadmapStage } from '../../types/careerpilot';
import { buildSkillStage } from './roadmapBuilder';

export const DESIGN_EXPERIENCE_ROADMAP_STAGES: RoadmapStage[] = [
  // =========================================================================
  // 10. UI/UX DESIGN
  // =========================================================================
  buildSkillStage({
    id: 'uiux-stage-1',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Introduction to UI and UX Design',
    objective: 'Understand the difference between user interface and user experience.',
    modules: [
      {
        id: 'uiux-m1',
        title: 'Stage 1: Introduction to UI and UX Design',
        description:
          'Learn UI vs UX, designer responsibilities, design thinking, user-centered design, and digital product basics.',
        topics: [
          {
            id: 'uiux-t1',
            title: 'Introduction to UI and UX Design',
            summary: 'Understand the difference between user interface and user experience.',
            subtopics: [
              'What is UI design?',
              'What is UX design?',
              'UI vs UX',
              'Role of a UI/UX designer',
              'Design thinking fundamentals',
              'Human-centered design and understanding user needs',
              'Introduction to early user research before designing',
              'Design principles',
              'Understanding digital products',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 2.5,
            suggestedTimeLabel: '2.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-2',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Visual Design Fundamentals',
    objective: 'Learn the visual principles used to create attractive interfaces.',
    modules: [
      {
        id: 'uiux-m2',
        title: 'Stage 2: Visual Design Fundamentals',
        description:
          'Master color theory, typography, font selection, visual hierarchy, spacing, contrast, and composition.',
        topics: [
          {
            id: 'uiux-t2',
            title: 'Visual Design Fundamentals',
            summary: 'Learn the visual principles used to create attractive interfaces.',
            subtopics: [
              'Color theory',
              'Typography',
              'Font selection',
              'Visual hierarchy',
              'Spacing and alignment',
              'Contrast and accessible color readability basics',
              'Balance and consistency',
              'Basic composition',
            ],
            prerequisites: ['Introduction to UI and UX Design'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-3',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Design Tools – Figma Fundamentals',
    objective: 'Learn to use Figma for interface design.',
    modules: [
      {
        id: 'uiux-m3',
        title: 'Stage 3: Design Tools – Figma Fundamentals',
        description:
          'Explore the Figma workspace, frames, shapes, text, images, layers, components, Auto Layout, and file setup.',
        topics: [
          {
            id: 'uiux-t3',
            title: 'Design Tools – Figma Fundamentals',
            summary: 'Learn to use Figma for interface design.',
            subtopics: [
              'Introduction to Figma',
              'Figma workspace',
              'Frames and shapes',
              'Text and images',
              'Layers and groups',
              'Components introduction',
              'Auto Layout fundamentals',
              'Figma commenting and collaborative team workflows',
              'Design file organization',
            ],
            prerequisites: ['Visual Design Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-4',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: UI Elements and Layout Design',
    objective: 'Understand the common elements used in digital interfaces.',
    modules: [
      {
        id: 'uiux-m4',
        title: 'Stage 4: UI Elements and Layout Design',
        description:
          'Design buttons, inputs, navigation bars, cards, forms, tables, icons, grids, and consistent page layouts.',
        topics: [
          {
            id: 'uiux-t4',
            title: 'UI Elements and Layout Design',
            summary: 'Understand the common elements used in digital interfaces.',
            subtopics: [
              'Buttons and input fields',
              'Navigation bars',
              'Cards and menus',
              'Forms and tables',
              'Icons and images',
              'Grid systems',
              'Page layouts',
              'Accessible UI controls, focus states, and clear labels',
              'Consistent interface design',
            ],
            prerequisites: ['Design Tools – Figma Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-5',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    orderIndex: 5,
    title: 'Stage 5: Wireframing Fundamentals',
    objective: 'Learn to plan screen layouts before creating final designs.',
    modules: [
      {
        id: 'uiux-m5',
        title: 'Stage 5: Wireframing Fundamentals',
        description:
          'Plan low-fidelity and high-fidelity wireframes, screen structure, content placement, and flows in Figma.',
        topics: [
          {
            id: 'uiux-t5',
            title: 'Wireframing Fundamentals',
            summary: 'Learn to plan screen layouts before creating final designs.',
            subtopics: [
              'What is wireframing?',
              'Low-fidelity wireframes',
              'High-fidelity wireframes',
              'Screen structure',
              'Content placement',
              'User flows and step-by-step task flows',
              'Connecting early user research to wireframes',
              'Wireframing in Figma',
            ],
            prerequisites: ['UI Elements and Layout Design'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-6',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    orderIndex: 6,
    title: 'Stage 6: Prototyping Fundamentals',
    objective: 'Learn to create interactive representations of designs.',
    modules: [
      {
        id: 'uiux-m6',
        title: 'Stage 6: Prototyping Fundamentals',
        description:
          'Link screens with interactions and transitions to build and share clickable prototypes in Figma.',
        topics: [
          {
            id: 'uiux-t6',
            title: 'Prototyping Fundamentals',
            summary: 'Learn to create interactive representations of designs.',
            subtopics: [
              'What is prototyping?',
              'Static vs interactive designs',
              'Linking screens',
              'Interactions and transitions',
              'Interactive states (hover, active, disabled, error)',
              'Prototype navigation',
              'Figma prototyping',
              'Sharing prototypes',
            ],
            prerequisites: ['Wireframing Fundamentals'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-7',
    domainId: 'ui-ux-design',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: User Research Fundamentals',
    objective: 'Learn how to understand users and their needs.',
    modules: [
      {
        id: 'uiux-m7',
        title: 'Stage 7: User Research Fundamentals',
        description:
          'Conduct qualitative and quantitative research through interviews, surveys, observation, and synthesis.',
        topics: [
          {
            id: 'uiux-t7',
            title: 'User Research Fundamentals',
            summary: 'Learn how to understand users and their needs.',
            subtopics: [
              'User research introduction',
              'User research planning and ethical participant consent',
              'Qualitative and quantitative research',
              'User interviews',
              'Surveys',
              'Observation',
              'Research questions',
              'Gathering user feedback',
              'Research findings',
            ],
            prerequisites: ['Prototyping Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-8',
    domainId: 'ui-ux-design',
    level: 'Intermediate',
    orderIndex: 8,
    title: 'Stage 8: User Personas and Journey Mapping',
    objective: 'Understand users and their interactions with a product.',
    modules: [
      {
        id: 'uiux-m8',
        title: 'Stage 8: User Personas and Journey Mapping',
        description:
          'Create user personas, empathy maps, and journey maps to uncover user needs and experience pain points.',
        topics: [
          {
            id: 'uiux-t8',
            title: 'User Personas and Journey Mapping',
            summary: 'Understand users and their interactions with a product.',
            subtopics: [
              'User personas',
              'User goals and needs',
              'User pain points',
              'Empathy mapping',
              'Customer journey maps',
              'User journey mapping',
              'Identifying experience problems',
            ],
            prerequisites: ['User Research Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-9',
    domainId: 'ui-ux-design',
    level: 'Intermediate',
    orderIndex: 9,
    title: 'Stage 9: Information Architecture',
    objective: 'Learn how to organize information within digital products.',
    modules: [
      {
        id: 'uiux-m9',
        title: 'Stage 9: Information Architecture',
        description:
          'Structure content, site maps, navigation hierarchy, categorization, and user flow diagrams cleanly.',
        topics: [
          {
            id: 'uiux-t9',
            title: 'Information Architecture',
            summary: 'Learn how to organize information within digital products.',
            subtopics: [
              'Information architecture fundamentals',
              'Content organization',
              'Navigation structure',
              'Site maps',
              'User flow and task flow diagrams',
              'Hierarchy and categorization',
              'Navigation design',
            ],
            prerequisites: ['User Personas and Journey Mapping'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-10',
    domainId: 'ui-ux-design',
    level: 'Intermediate',
    orderIndex: 10,
    title: 'Stage 10: Interaction Design and Usability',
    objective: 'Learn how users interact with interfaces.',
    modules: [
      {
        id: 'uiux-m10',
        title: 'Stage 10: Interaction Design and Usability',
        description:
          "Apply affordances, feedback, form validation, error prevention, learnability, and Nielsen's heuristics.",
        topics: [
          {
            id: 'uiux-t10',
            title: 'Interaction Design and Usability',
            summary: 'Learn how users interact with interfaces.',
            subtopics: [
              'Interaction design fundamentals',
              'Affordances and feedback',
              'Interaction patterns',
              'Forms and validation',
              'Error prevention',
              'Usability principles',
              'Consistency and learnability',
              'Keyboard-friendly and accessible interaction flows',
              "Nielsen's usability heuristics",
            ],
            prerequisites: ['Information Architecture'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-11',
    domainId: 'ui-ux-design',
    level: 'Intermediate',
    orderIndex: 11,
    title: 'Stage 11: Responsive and Adaptive Design',
    objective: 'Learn to design interfaces for different screen sizes.',
    modules: [
      {
        id: 'uiux-m11',
        title: 'Stage 11: Responsive and Adaptive Design',
        description:
          'Design desktop, tablet, and mobile layouts with breakpoints, flexible grids, and mobile-first thinking.',
        topics: [
          {
            id: 'uiux-t11',
            title: 'Responsive and Adaptive Design',
            summary: 'Learn to design interfaces for different screen sizes.',
            subtopics: [
              'Responsive design fundamentals',
              'Desktop layouts',
              'Tablet layouts',
              'Mobile layouts',
              'Breakpoints',
              'Flexible grids',
              'Responsive components',
              'Mobile-first design',
            ],
            prerequisites: ['Interaction Design and Usability'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-12',
    domainId: 'ui-ux-design',
    level: 'Intermediate',
    orderIndex: 12,
    title: 'Stage 12: Design Systems and Components',
    objective: 'Understand how to create consistent and reusable designs.',
    modules: [
      {
        id: 'uiux-m12',
        title: 'Stage 12: Design Systems and Components',
        description:
          'Build design tokens, color/type systems, component variants, Auto Layout, and shared Figma libraries.',
        topics: [
          {
            id: 'uiux-t12',
            title: 'Design Systems and Components',
            summary: 'Understand how to create consistent and reusable designs.',
            subtopics: [
              'Design system fundamentals',
              'Design tokens',
              'Color and typography systems',
              'Component libraries',
              'Reusable components',
              'Component variants',
              'Auto Layout',
              'Figma libraries',
            ],
            prerequisites: ['Responsive and Adaptive Design'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-13',
    domainId: 'ui-ux-design',
    level: 'Advanced',
    orderIndex: 13,
    title: 'Stage 13: Advanced Interaction Design',
    objective: 'Learn to design more complex user interactions.',
    modules: [
      {
        id: 'uiux-m13',
        title: 'Stage 13: Advanced Interaction Design',
        description:
          'Craft micro-interactions, interactive states, animations, transitions, and complex multi-step user flows.',
        topics: [
          {
            id: 'uiux-t13',
            title: 'Advanced Interaction Design',
            summary: 'Learn to design more complex user interactions.',
            subtopics: [
              'Advanced prototyping',
              'Micro-interactions',
              'Interactive states',
              'Animation fundamentals',
              'Transitions',
              'Complex user flows',
              'Interaction feedback',
              'Design consistency',
            ],
            prerequisites: ['Design Systems and Components'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-14',
    domainId: 'ui-ux-design',
    level: 'Advanced',
    orderIndex: 14,
    title: 'Stage 14: Accessibility and Inclusive Design',
    objective: 'Learn to make digital products usable by people with different abilities.',
    modules: [
      {
        id: 'uiux-m14',
        title: 'Stage 14: Accessibility and Inclusive Design',
        description:
          'Apply WCAG guidelines, color contrast, keyboard navigation, screen reader clarity, and accessible forms.',
        topics: [
          {
            id: 'uiux-t14',
            title: 'Accessibility and Inclusive Design',
            summary: 'Learn to make digital products usable by people with different abilities.',
            subtopics: [
              'Accessibility fundamentals',
              'Inclusive design',
              'WCAG 2.2 principles (Perceivable, Operable, Understandable, Robust)',
              'Color contrast',
              'Keyboard accessibility and logical focus order',
              'Screen-reader considerations and accessible labels',
              'Accessible forms',
              'Accessible typography',
              'Designing for diverse users',
            ],
            prerequisites: ['Advanced Interaction Design'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-15',
    domainId: 'ui-ux-design',
    level: 'Advanced',
    orderIndex: 15,
    title: 'Stage 15: Usability Testing',
    objective: 'Learn to evaluate whether a design works for real users.',
    modules: [
      {
        id: 'uiux-m15',
        title: 'Stage 15: Usability Testing',
        description:
          'Run moderated and unmoderated tests, write scenarios, observe users, diagnose issues, and iterate.',
        topics: [
          {
            id: 'uiux-t15',
            title: 'Usability Testing',
            summary: 'Learn to evaluate whether a design works for real users.',
            subtopics: [
              'Usability testing fundamentals',
              'Moderated and unmoderated testing',
              'Preparing test scenarios',
              'Observing user behavior',
              'Collecting feedback',
              'Identifying usability problems',
              'Analyzing test results',
              'Iterative improvements',
            ],
            prerequisites: ['Accessibility and Inclusive Design'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-16',
    domainId: 'ui-ux-design',
    level: 'Advanced',
    orderIndex: 16,
    title: 'Stage 16: UX Analysis and Optimization',
    objective: 'Learn how to improve user experience using evidence.',
    modules: [
      {
        id: 'uiux-m16',
        title: 'Stage 16: UX Analysis and Optimization',
        description:
          'Measure UX metrics, task completion, friction points, A/B tests, and evidence-backed design iterations.',
        topics: [
          {
            id: 'uiux-t16',
            title: 'UX Analysis and Optimization',
            summary: 'Learn how to improve user experience using evidence.',
            subtopics: [
              'UX metrics',
              'User behavior analysis',
              'Conversion and task completion',
              'Identifying friction points',
              'Feedback analysis',
              'A/B testing fundamentals',
              'Design iteration',
              'Measuring improvements',
            ],
            prerequisites: ['Usability Testing'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-17',
    domainId: 'ui-ux-design',
    level: 'Advanced',
    orderIndex: 17,
    title: 'Stage 17: Developer Handoff and Collaboration',
    objective: 'Learn how to prepare designs for implementation.',
    modules: [
      {
        id: 'uiux-m17',
        title: 'Stage 17: Developer Handoff and Collaboration',
        description:
          'Prepare design specs, spacing/sizing details, assets, annotations, and collaborate using HTML/CSS basics.',
        topics: [
          {
            id: 'uiux-t17',
            title: 'Developer Handoff and Collaboration',
            summary: 'Learn how to prepare designs for implementation.',
            subtopics: [
              'Developer handoff fundamentals',
              'Design specifications',
              'Spacing and sizing details',
              'Assets and export formats',
              'Component documentation',
              'Design annotations',
              'Collaboration with developers',
              'Understanding HTML and CSS basics',
            ],
            prerequisites: ['UX Analysis and Optimization'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'uiux-stage-18',
    domainId: 'ui-ux-design',
    level: 'Advanced',
    orderIndex: 18,
    title: 'Stage 18: Product Design and Portfolio Fundamentals',
    objective: 'Understand how design fits into the product development process.',
    modules: [
      {
        id: 'uiux-m18',
        title: 'Stage 18: Product Design and Portfolio Fundamentals',
        description:
          'Connect problem definition, design decisions, case studies, and portfolio storytelling end to end.',
        topics: [
          {
            id: 'uiux-t18',
            title: 'Product Design and Portfolio Fundamentals',
            summary: 'Understand how design fits into the product development process.',
            subtopics: [
              'Product design process',
              'Problem definition',
              'Design decisions',
              'End-to-end design process',
              'Design documentation',
              'Case study structure',
              'Presenting design decisions',
              'UI/UX portfolio fundamentals',
            ],
            prerequisites: ['Developer Handoff and Collaboration'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),
];
