import { RoadmapStage } from '../../types/careerpilot';
import { buildSkillStage } from './roadmapBuilder';

export const SOFTWARE_DEVELOPMENT_ROADMAP_STAGES: RoadmapStage[] = [
  // =========================================================================
  // 1. FULL STACK WEB DEVELOPMENT (12 Stages, 24 Topics)
  // =========================================================================
  buildSkillStage({
    id: 'web-stage-1',
    domainId: 'full-stack-web',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Computer and Web Fundamentals',
    objective:
      'Start from zero prior knowledge to understand how computers, the internet, browsers, servers, and web development tools work together.',
    modules: [
      {
        id: 'web-m1',
        title: 'Stage 1: Computer and Web Fundamentals',
        description:
          'Learn computer and internet basics along with how frontend and backend web development work.',
        topics: [
          {
            id: 'web-t1',
            title: 'Computer and Internet Fundamentals',
            summary:
              'Understand how computers organize files and software, how the internet connects devices, and what happens when a browser loads a website.',
            subtopics: [
              'Basic computer concepts: hardware and software',
              'Operating systems and file management',
              'How the internet works',
              'Internet, websites, browsers and web servers',
              'Client and server concepts',
              'Domain names, IP addresses and DNS',
              'HTTP and HTTPS introduction',
              'How a website loads in a browser',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 2.5,
            suggestedTimeLabel: '2.5 hours',
          },
          {
            id: 'web-t2',
            title: 'Introduction to Web Development',
            summary:
              'Learn what web development is, the difference between frontend and backend, and the editor and browser tools developers use daily.',
            subtopics: [
              'What is web development?',
              'Frontend, backend and full stack development',
              'Static and dynamic websites',
              'How frontend and backend communicate',
              'Web development tools and development environment',
              'Code editors and browser developer tools',
              'Introduction to the web development workflow',
            ],
            prerequisites: ['Computer and Internet Fundamentals'],
            estimatedHours: 2,
            suggestedTimeLabel: '2 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-2',
    domainId: 'full-stack-web',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: HTML',
    objective:
      'Build clean, meaningful, and accessible web page structures using standard HTML tags, forms, and semantic landmarks.',
    modules: [
      {
        id: 'web-m2',
        title: 'Stage 2: HTML',
        description: 'Master core HTML elements, accessible forms, and semantic document structure.',
        topics: [
          {
            id: 'web-t3',
            title: 'HTML Fundamentals',
            summary:
              'Learn how HTML organizes headings, paragraphs, links, images, lists, tables, and interactive form inputs on a webpage.',
            subtopics: [
              'What is HTML?',
              'HTML document structure',
              'Elements, tags and attributes',
              'Headings, paragraphs and text formatting',
              'Links and images',
              'Lists and tables',
              'Forms and input elements',
              'Buttons and labels',
              'Semantic HTML elements',
              'HTML best practices',
            ],
            prerequisites: ['Introduction to Web Development'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'web-t4',
            title: 'Advanced HTML and Accessibility',
            summary:
              'Structure pages with semantic landmarks, keyboard-friendly controls, image alt text, and accessible forms for all users.',
            subtopics: [
              'Semantic page structure',
              'Header, navigation, main, section, article and footer',
              'Form labels and validation attributes',
              'HTML5 form validation and ARIA basics',
              'Accessible HTML structure',
              'Image alternative text',
              'Keyboard-friendly elements',
              'Basic SEO-related HTML elements',
              'Clean and maintainable HTML',
            ],
            prerequisites: ['HTML Fundamentals'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-3',
    domainId: 'full-stack-web',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: CSS',
    objective:
      'Style webpages cleanly with colors, typography, spacing, Flexbox, CSS Grid, and mobile-first responsive layouts.',
    modules: [
      {
        id: 'web-m3',
        title: 'Stage 3: CSS',
        description: 'Master CSS styling fundamentals, the box model, Flexbox, Grid, and responsive design.',
        topics: [
          {
            id: 'web-t5',
            title: 'CSS Fundamentals',
            summary:
              'Understand how CSS attaches colors, fonts, spacing, borders, and box sizing rules to HTML elements.',
            subtopics: [
              'What is CSS?',
              'Inline, internal and external CSS',
              'Selectors and properties',
              'Colors, backgrounds and borders',
              'Fonts and text styling',
              'Width, height and units',
              'Margin, padding and borders',
              'CSS box model',
              'CSS specificity and inheritance',
            ],
            prerequisites: ['HTML Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'web-t6',
            title: 'Layout and Responsive Design',
            summary:
              'Arrange navigation bars and multi-column grids with Flexbox and CSS Grid so pages look clean on phones, tablets, and desktops.',
            subtopics: [
              'Display properties',
              'Positioning',
              'Flexbox',
              'CSS Grid',
              'Responsive web design',
              'Media queries and breakpoints',
              'Mobile-first design',
              'Responsive images',
              'CSS transitions and basic animations',
              'CSS custom properties (variables) for maintainable styling',
              'Reusable styling and CSS organization',
            ],
            prerequisites: ['CSS Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-4',
    domainId: 'full-stack-web',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: JavaScript Fundamentals',
    objective:
      'Learn programming from scratch with JavaScript, make webpages interactive through the DOM, and fetch data from APIs.',
    modules: [
      {
        id: 'web-m4',
        title: 'Stage 4: JavaScript Fundamentals',
        description: 'Learn core JavaScript logic, DOM interaction, and asynchronous API requests.',
        topics: [
          {
            id: 'web-t7',
            title: 'JavaScript Programming Basics',
            summary:
              'Learn core programming concepts—variables, data types, conditions, loops, functions, arrays, and objects—from scratch.',
            subtopics: [
              'Introduction to JavaScript',
              'Variables and constants',
              'Data types',
              'Operators',
              'Conditional statements',
              'Loops',
              'Functions',
              'Arrays and objects',
              'Scope and basic problem-solving',
              'Common JavaScript errors',
            ],
            prerequisites: ['Introduction to Web Development'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'web-t8',
            title: 'JavaScript for Web Development',
            summary:
              'Connect JavaScript to HTML elements, respond to clicks and form submissions, use modern ES6+ syntax, and store data in the browser.',
            subtopics: [
              'DOM fundamentals',
              'Selecting and modifying HTML elements',
              'Events and event listeners',
              'Form handling and validation',
              'Array methods',
              'Object methods',
              'ES6+ features',
              'Arrow functions',
              'Destructuring and spread operator',
              'Modules and code organization',
              'try/catch error handling basics',
              'Debugging JavaScript with browser DevTools',
              'Local storage and session storage',
            ],
            prerequisites: ['JavaScript Programming Basics', 'Layout and Responsive Design'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'web-t9',
            title: 'Asynchronous JavaScript and APIs',
            summary:
              'Understand how browsers wait for network requests without freezing, parse JSON data, and test REST APIs.',
            subtopics: [
              'Synchronous and asynchronous programming',
              'Callbacks',
              'Promises',
              'Async and await',
              'Fetch API',
              'JSON',
              'HTTP request and response',
              'REST API fundamentals',
              'HTTP methods and status codes',
              'API error handling and network failures',
              'Introduction to Postman for API testing',
            ],
            prerequisites: ['JavaScript for Web Development'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-5',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: Modern JavaScript and TypeScript',
    objective:
      'Deepen your understanding of how JavaScript executes internally and add static type safety with TypeScript.',
    modules: [
      {
        id: 'web-m5',
        title: 'Stage 5: Modern JavaScript and TypeScript',
        description: 'Master advanced JavaScript runtime mechanics and TypeScript type systems.',
        topics: [
          {
            id: 'web-t10',
            title: 'Advanced JavaScript',
            summary:
              'Explore closures, hoisting, the event loop, execution context, advanced async patterns, and clean modular JavaScript.',
            subtopics: [
              'Advanced array methods',
              'Closures',
              'Hoisting',
              'Execution context',
              'Event loop',
              'Promises and advanced async patterns',
              'Error handling strategies',
              'JavaScript modules',
              'Object-oriented JavaScript',
              'Clean and reusable code',
            ],
            prerequisites: ['Asynchronous JavaScript and APIs'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'web-t11',
            title: 'TypeScript Fundamentals',
            summary:
              'Use TypeScript types, interfaces, unions, and generics to catch bugs early while building modern web applications.',
            subtopics: [
              'Why TypeScript is used',
              'Type annotations',
              'Primitive and special types',
              'Arrays and objects',
              'Interfaces and type aliases',
              'Functions and return types',
              'Union and intersection types',
              'Classes and access modifiers',
              'Generics fundamentals',
              'Type narrowing and type safety checks',
              'TypeScript with modern frontend applications',
            ],
            prerequisites: ['Advanced JavaScript'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-6',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: Frontend Development with React',
    objective:
      'Build modular, interactive multi-page user interfaces with React components, Hooks, routing, and API integration.',
    modules: [
      {
        id: 'web-m6',
        title: 'Stage 6: Frontend Development with React',
        description: 'Learn React components, JSX, Hooks, routing, and state management.',
        topics: [
          {
            id: 'web-t12',
            title: 'React Fundamentals',
            summary:
              'Learn how React organizes interfaces into reusable components using JSX, props, state, lists, and event handlers.',
            subtopics: [
              'Introduction to React',
              'Components',
              'JSX',
              'Props',
              'State',
              'Event handling',
              'Conditional rendering',
              'Lists and keys',
              'Component composition',
              'React project structure',
            ],
            prerequisites: ['TypeScript Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'web-t13',
            title: 'Advanced React Development',
            summary:
              'Manage hooks, custom hooks, forms, client routing, loading/error states, and shared application state in React.',
            subtopics: [
              'React Hooks',
              'useState and useEffect',
              'useContext',
              'Custom Hooks',
              'Forms and validation',
              'React Router',
              'API integration',
              'Loading and error states',
              'State management fundamentals',
              'Context API and Redux Toolkit introduction',
              'Performance basics',
              'Reusable components',
            ],
            prerequisites: ['React Fundamentals'],
            estimatedHours: 5.5,
            suggestedTimeLabel: '5.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-7',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Backend Development with Node.js',
    objective:
      'Create backend web servers with Node.js and Express.js, handle requests cleanly, validate inputs, and expose REST APIs.',
    modules: [
      {
        id: 'web-m7',
        title: 'Stage 7: Backend Development with Node.js',
        description: 'Learn Node.js runtime basics and REST API development with Express.js.',
        topics: [
          {
            id: 'web-t14',
            title: 'Node.js Fundamentals',
            summary:
              'Understand how JavaScript runs on the server with Node.js, manage packages with npm, and configure environment variables.',
            subtopics: [
              'Introduction to backend development',
              'What is Node.js?',
              'Node.js runtime',
              'npm and package management',
              'Modules',
              'File system basics',
              'Environment variables',
              'Asynchronous programming in Node.js',
              'Error handling',
              'Creating a basic server',
            ],
            prerequisites: ['Asynchronous JavaScript and APIs'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'web-t15',
            title: 'Backend Development with Express.js',
            summary:
              'Build structured Express.js routes, middleware pipelines, input validation, and REST APIs with clean error handling.',
            subtopics: [
              'Introduction to Express.js',
              'Creating an Express application',
              'Routing',
              'Middleware',
              'Request and response objects',
              'Route parameters and query parameters',
              'Request body handling',
              'Input validation',
              'Centralized error handling',
              'Building REST APIs',
              'API documentation fundamentals',
            ],
            prerequisites: ['Node.js Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-8',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    orderIndex: 8,
    title: 'Stage 8: Database Development',
    objective:
      'Design relational SQL tables and NoSQL document collections and connect databases reliably to backend APIs.',
    modules: [
      {
        id: 'web-m8',
        title: 'Stage 8: Database Development',
        description: 'Learn SQL relational databases and NoSQL database integration.',
        topics: [
          {
            id: 'web-t16',
            title: 'SQL and Relational Databases',
            summary:
              'Model structured tables, primary and foreign keys, joins, and aggregate SQL queries using PostgreSQL or MySQL.',
            subtopics: [
              'Database fundamentals',
              'Relational databases and tables',
              'Rows, columns and data types',
              'Primary and foreign keys',
              'SELECT, INSERT, UPDATE and DELETE',
              'WHERE, ORDER BY and GROUP BY',
              'Joins',
              'Aggregate functions',
              'Constraints',
              'Relationships',
              'SQL indexes and query performance',
              'Database transactions and ACID basics',
              'Database design fundamentals',
              'Introduction to PostgreSQL or MySQL',
            ],
            prerequisites: ['Backend Development with Express.js'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
          {
            id: 'web-t17',
            title: 'NoSQL and Database Integration',
            summary:
              'Compare SQL and NoSQL databases, work with document collections in MongoDB/Mongoose, and connect databases to APIs.',
            subtopics: [
              'SQL vs NoSQL',
              'Document databases',
              'MongoDB fundamentals',
              'Collections and documents',
              'CRUD operations',
              'Database connections',
              'Mongoose fundamentals',
              'NoSQL document modeling (embedding vs referencing)',
              'Integrating databases with backend APIs',
              'Basic indexing and query efficiency',
            ],
            prerequisites: ['SQL and Relational Databases'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-9',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    orderIndex: 9,
    title: 'Stage 9: Full Stack Integration',
    objective:
      'Connect React frontends, Express backend APIs, and persistent databases into cohesive full stack CRUD workflows.',
    modules: [
      {
        id: 'web-m9',
        title: 'Stage 9: Full Stack Integration',
        description: 'Connect frontend UI, backend endpoints, and database persistence end to end.',
        topics: [
          {
            id: 'web-t18',
            title: 'Connecting Frontend, Backend and Database',
            summary:
              'Wire React interfaces to Express APIs and databases, configure CORS and environment variables, and debug full stack data flow.',
            subtopics: [
              'Full stack application architecture',
              'Connecting React with backend APIs',
              'Sending and receiving JSON data',
              'Connecting backend with databases',
              'Handling frontend API responses',
              'Authentication flow introduction',
              'Environment configuration',
              'CORS fundamentals',
              'Error handling across application layers',
              'Building complete CRUD functionality',
              'Debugging full stack applications',
            ],
            prerequisites: ['Advanced React Development', 'NoSQL and Database Integration'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-10',
    domainId: 'full-stack-web',
    level: 'Advanced',
    orderIndex: 10,
    title: 'Stage 10: Authentication, Security and Accessibility',
    objective:
      'Implement secure user authentication, protect applications against web vulnerabilities, and meet WCAG accessibility standards.',
    modules: [
      {
        id: 'web-m10',
        title: 'Stage 10: Authentication, Security and Accessibility',
        description: 'Master authentication flows, web security defenses, and accessibility standards.',
        topics: [
          {
            id: 'web-t19',
            title: 'Authentication and Authorization',
            summary:
              'Build secure login, registration, password hashing, cookie sessions, JWT tokens, and role-based route protection.',
            subtopics: [
              'Authentication vs authorization',
              'User registration and login',
              'Password hashing',
              'Sessions and cookies',
              'Token-based authentication',
              'JWT fundamentals',
              'Role-based access control',
              'Protected routes',
              'Password reset and account security',
              'Secure authentication practices',
            ],
            prerequisites: ['Connecting Frontend, Backend and Database'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'web-t20',
            title: 'Web Security and Accessibility',
            summary:
              'Defend applications from SQL injection, XSS, and CSRF while ensuring keyboard, screen-reader, and WCAG accessibility.',
            subtopics: [
              'Common web security vulnerabilities',
              'SQL injection',
              'Cross-site scripting (XSS)',
              'Cross-site request forgery (CSRF)',
              'Input validation and sanitization',
              'HTTPS and secure communication',
              'Secure API practices',
              'Security headers and rate limiting basics',
              'Dependency security',
              'Web accessibility principles',
              'WCAG fundamentals',
              'Keyboard navigation and screen-reader support',
              'Accessible forms, colors and components',
            ],
            prerequisites: ['Authentication and Authorization'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-11',
    domainId: 'full-stack-web',
    level: 'Advanced',
    orderIndex: 11,
    title: 'Stage 11: Testing, Git and Software Quality',
    objective:
      'Verify frontend and backend behavior with automated tests and collaborate professionally using Git and GitHub workflows.',
    modules: [
      {
        id: 'web-m11',
        title: 'Stage 11: Testing, Git and Software Quality',
        description: 'Master testing strategies, debugging, Git workflows, and team collaboration.',
        topics: [
          {
            id: 'web-t21',
            title: 'Application Testing and Debugging',
            summary:
              'Write unit, integration, and end-to-end tests, inspect API behavior with Postman, and debug browser and server errors.',
            subtopics: [
              'Software testing fundamentals',
              'Unit testing',
              'Integration testing',
              'End-to-end testing',
              'Frontend testing fundamentals',
              'Backend API testing',
              'Testing with Postman',
              'Automated testing introduction',
              'Debugging browser and server errors',
              'Logging and error monitoring',
              'Writing maintainable tests',
            ],
            prerequisites: ['Web Security and Accessibility'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'web-t22',
            title: 'Git, GitHub and Team Collaboration',
            summary:
              'Manage branches, resolve merge conflicts, review pull requests, track issues, and write clear project documentation.',
            subtopics: [
              'Version control fundamentals',
              'Git installation and configuration',
              'Repositories and commits',
              'Branching and merging',
              'Push, pull and clone',
              'Merge conflicts',
              'GitHub repositories',
              'Pull requests and code reviews',
              'Issue tracking',
              'Collaboration workflows',
              'README and project documentation',
            ],
            prerequisites: ['Application Testing and Debugging'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'web-stage-12',
    domainId: 'full-stack-web',
    level: 'Advanced',
    orderIndex: 12,
    title: 'Stage 12: Deployment and Production Fundamentals',
    objective:
      'Deploy full stack applications to cloud environments, automate CI/CD pipelines, and maintain healthy production systems.',
    modules: [
      {
        id: 'web-m12',
        title: 'Stage 12: Deployment and Production Fundamentals',
        description: 'Learn cloud deployment, environment management, CI/CD, and production maintenance.',
        topics: [
          {
            id: 'web-t23',
            title: 'Deployment and Cloud Fundamentals',
            summary:
              'Configure domains, HTTPS, environment secrets, production databases, and cloud compute/storage to host full stack apps.',
            subtopics: [
              'Development, testing and production environments',
              'Domain names and hosting',
              'Cloud computing fundamentals',
              'Basic cloud services: compute, storage and databases',
              'Deploying frontend applications',
              'Deploying backend applications',
              'Environment variables and secrets',
              'Production database configuration',
              'HTTPS and domain configuration',
              'Basic server and application monitoring',
              'Deployment troubleshooting',
            ],
            prerequisites: ['Git, GitHub and Team Collaboration'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'web-t24',
            title: 'CI/CD and Production Application Maintenance',
            summary:
              'Automate builds and tests with GitHub Actions, improve performance with caching, and maintain live applications safely.',
            subtopics: [
              'CI and CD fundamentals',
              'Build and deployment pipelines',
              'GitHub Actions introduction',
              'Automated testing in pipelines',
              'Build and release processes',
              'Application performance fundamentals',
              'Caching basics',
              'Database backup and recovery',
              'Monitoring and logging',
              'Production debugging and error tracking',
              'Application maintenance and updates',
              'Technical documentation',
            ],
            prerequisites: ['Deployment and Cloud Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 2. MOBILE APP DEVELOPMENT (10 Stages, 21 Topics — Dart & Flutter)
  // =========================================================================
  buildSkillStage({
    id: 'mob-stage-1',
    domainId: 'mobile-app-development',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Introduction and Development Setup',
    objective:
      'Start from zero mobile experience to understand how Android and iOS apps work and set up Flutter, Android Studio, and VS Code.',
    modules: [
      {
        id: 'mob-m1',
        title: 'Stage 1: Introduction and Development Setup',
        description: 'Understand mobile platforms and prepare your Flutter and Dart workspace.',
        topics: [
          {
            id: 'mob-t1',
            title: 'Introduction to Mobile App Development',
            summary:
              'Learn how mobile apps work on Android and iOS, compare native vs cross-platform development, and meet Flutter and Dart.',
            subtopics: [
              'What is mobile app development?',
              'Android and iOS platforms',
              'Native and cross-platform development',
              'Mobile applications vs web applications',
              'Mobile application architecture basics',
              'App stores and publishing overview',
              'Introduction to Flutter and Dart',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 2,
            suggestedTimeLabel: '2 hours',
          },
          {
            id: 'mob-t2',
            title: 'Mobile Development Environment Setup',
            summary:
              'Install Flutter SDK, Android Studio, and VS Code, configure emulators or a physical phone, and run your first Flutter app.',
            subtopics: [
              'Installing and configuring Flutter SDK',
              'Installing Android Studio',
              'Configuring Visual Studio Code',
              'Setting up Android emulators',
              'Connecting a physical device',
              'Flutter project structure',
              'Creating and running the first Flutter application',
              'Understanding the development and debugging workflow',
            ],
            prerequisites: ['Introduction to Mobile App Development'],
            estimatedHours: 2.5,
            suggestedTimeLabel: '2.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-2',
    domainId: 'mobile-app-development',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Dart Programming',
    objective:
      'Learn programming fundamentals and object-oriented design from scratch using the Dart programming language.',
    modules: [
      {
        id: 'mob-m2',
        title: 'Stage 2: Dart Programming',
        description: 'Build strong Dart syntax, null safety, and object-oriented programming skills.',
        topics: [
          {
            id: 'mob-t3',
            title: 'Dart Programming Fundamentals',
            summary:
              'Learn variables, data types, conditions, loops, functions, collections, and null safety in Dart from scratch.',
            subtopics: [
              'Introduction to Dart',
              'Variables and constants',
              'Data types',
              'Operators',
              'Conditional statements',
              'Loops',
              'Functions',
              'Lists, sets and maps',
              'Basic problem-solving',
              'Null safety fundamentals',
            ],
            prerequisites: ['Mobile Development Environment Setup'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'mob-t4',
            title: 'Object-Oriented Programming with Dart',
            summary:
              'Organize app data and behavior cleanly using Dart classes, constructors, inheritance, mixins, and exception handling.',
            subtopics: [
              'Classes and objects',
              'Constructors',
              'Methods and properties',
              'Encapsulation',
              'Inheritance',
              'Polymorphism',
              'Abstraction',
              'Interfaces and mixins',
              'Exception handling',
              'OOP principles in application development',
            ],
            prerequisites: ['Dart Programming Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-3',
    domainId: 'mobile-app-development',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Flutter Fundamentals and UI',
    objective:
      'Understand Flutter’s widget tree and build clean, styled, responsive mobile screens using Material and Cupertino widgets.',
    modules: [
      {
        id: 'mob-m3',
        title: 'Stage 3: Flutter Fundamentals and UI',
        description: 'Master Flutter widgets, layouts, themes, and responsive UI components.',
        topics: [
          {
            id: 'mob-t5',
            title: 'Introduction to Flutter',
            summary:
              'Learn how Flutter builds interfaces with a widget tree, compare StatelessWidget and StatefulWidget, and use hot reload.',
            subtopics: [
              'Flutter architecture overview',
              'Widgets and widget tree',
              'StatelessWidget',
              'StatefulWidget',
              'Widget lifecycle (initState, build, and dispose)',
              'Material Design',
              'Cupertino widgets',
              'Hot reload and hot restart',
              'Understanding Flutter project structure',
              'Debugging Flutter applications',
            ],
            prerequisites: ['Object-Oriented Programming with Dart'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'mob-t6',
            title: 'Flutter UI Development',
            summary:
              'Compose text, images, rows, columns, cards, scrollable lists, app bars, and reusable themed widgets.',
            subtopics: [
              'Text, images and icons',
              'Container and decoration',
              'Rows and columns',
              'Padding and margins',
              'Buttons and text fields',
              'Lists and grids',
              'Cards and layouts',
              'App bars and navigation bars',
              'Themes and styling',
              'Responsive layouts',
              'Reusable widgets',
            ],
            prerequisites: ['Introduction to Flutter'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-4',
    domainId: 'mobile-app-development',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: Navigation and User Interaction',
    objective:
      'Connect multiple mobile screens, pass data between routes, validate forms, and handle dialogs, alerts, and user input.',
    modules: [
      {
        id: 'mob-m4',
        title: 'Stage 4: Navigation and User Interaction',
        description: 'Build multi-screen mobile flows with forms, dialogs, and user interactions.',
        topics: [
          {
            id: 'mob-t7',
            title: 'Mobile Navigation and User Interaction',
            summary:
              'Navigate between screens, pass route arguments, validate mobile forms, and design accessible dialogs and bottom sheets.',
            subtopics: [
              'Screen and page structure',
              'Navigation between screens',
              'Named routes',
              'Passing data between screens',
              'Handling user events',
              'Forms and validation',
              'Dialogs and alerts',
              'Bottom sheets',
              'User input handling',
              'Basic accessibility and usability',
            ],
            prerequisites: ['Flutter UI Development'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-5',
    domainId: 'mobile-app-development',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: State Management and Responsive UI',
    objective:
      'Manage shared state cleanly across screens using Provider or Riverpod and build adaptive, animated, accessible layouts.',
    modules: [
      {
        id: 'mob-m5',
        title: 'Stage 5: State Management and Responsive UI',
        description: 'Master state management approaches and responsive cross-device Flutter design.',
        topics: [
          {
            id: 'mob-t8',
            title: 'Flutter State Management',
            summary:
              'Understand local vs shared application state and manage updates across screens using setState, Provider, and Riverpod.',
            subtopics: [
              'Understanding application state',
              'Local and shared state',
              'setState',
              'Provider fundamentals',
              'Riverpod introduction',
              'Managing application data',
              'State updates across screens',
              'Choosing an appropriate state management approach',
            ],
            prerequisites: ['Mobile Navigation and User Interaction'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'mob-t9',
            title: 'Advanced UI and Responsive Design',
            summary:
              'Adapt layouts across screen sizes, add dark mode and smooth animations, and keep interfaces accessible and consistent.',
            subtopics: [
              'Responsive and adaptive layouts',
              'Screen-size handling',
              'Custom reusable widgets',
              'Themes and dark mode',
              'Custom styling',
              'Animations and transitions',
              'Layout optimization',
              'Accessibility, Semantics, and screen-reader support',
              'Consistent design patterns',
            ],
            prerequisites: ['Flutter State Management'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-6',
    domainId: 'mobile-app-development',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: API Integration and Asynchronous Programming',
    objective:
      'Connect Flutter apps to REST APIs, parse JSON responses, and handle asynchronous Futures and Streams without freezing the UI.',
    modules: [
      {
        id: 'mob-m6',
        title: 'Stage 6: API Integration and Asynchronous Programming',
        description: 'Fetch remote data via REST APIs and master asynchronous Dart programming.',
        topics: [
          {
            id: 'mob-t10',
            title: 'API Integration in Flutter',
            summary:
              'Make HTTP requests to REST APIs, parse JSON into Dart models, and display loading, error, and failure states cleanly.',
            subtopics: [
              'Understanding REST APIs',
              'HTTP methods and status codes',
              'Request and response structure',
              'JSON parsing',
              'HTTP package and API calls',
              'Displaying API data',
              'Loading and error states',
              'Handling API failures',
              'API authentication fundamentals',
            ],
            prerequisites: ['Flutter State Management'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'mob-t11',
            title: 'Asynchronous Programming in Dart',
            summary:
              'Work comfortably with Futures, async/await, and Streams so network and background tasks run smoothly.',
            subtopics: [
              'Synchronous and asynchronous operations',
              'Future',
              'async and await',
              'Streams',
              'Error handling in asynchronous code',
              'Handling long-running operations',
              'Managing asynchronous API responses',
            ],
            prerequisites: ['API Integration in Flutter'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-7',
    domainId: 'mobile-app-development',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Data Storage and Backend',
    objective:
      'Persist data locally on the phone, connect Flutter to Firebase Cloud Firestore, and understand custom Node.js/Express backends.',
    modules: [
      {
        id: 'mob-m7',
        title: 'Stage 7: Data Storage and Backend',
        description: 'Master local storage, Firebase integration, and mobile backend fundamentals.',
        topics: [
          {
            id: 'mob-t12',
            title: 'Local Data Storage',
            summary:
              'Save settings with SharedPreferences and store structured offline records using local SQLite databases.',
            subtopics: [
              'Local storage fundamentals',
              'SharedPreferences',
              'Saving application settings',
              'SQLite fundamentals',
              'Local database integration',
              'CRUD operations',
              'Storing and retrieving application data',
              'Data persistence',
            ],
            prerequisites: ['Asynchronous Programming in Dart'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'mob-t13',
            title: 'Firebase Integration',
            summary:
              'Connect Flutter to Firebase, read and write real-time data with Cloud Firestore, and apply Firebase security rules.',
            subtopics: [
              'Introduction to Firebase',
              'Connecting Flutter with Firebase',
              'Firebase project configuration',
              'Cloud Firestore fundamentals',
              'Reading and writing data',
              'Real-time database updates',
              'Firebase Storage introduction',
              'Firebase security rules fundamentals',
            ],
            prerequisites: ['Local Data Storage'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'mob-t14',
            title: 'Backend Development Fundamentals',
            summary:
              'Understand how mobile apps communicate with custom backend servers built with Node.js, Express.js, and databases.',
            subtopics: [
              'Understanding mobile app backend architecture',
              'Client-server communication',
              'Backend APIs',
              'Introduction to Node.js',
              'Introduction to Express.js',
              'Database integration',
              'Connecting mobile applications to backend services',
              'Handling server responses and errors',
            ],
            prerequisites: ['Firebase Integration'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-8',
    domainId: 'mobile-app-development',
    level: 'Advanced',
    orderIndex: 8,
    title: 'Stage 8: Authentication, Device Features and Security',
    objective:
      'Implement secure user authentication, integrate native phone hardware features safely, and protect mobile app data.',
    modules: [
      {
        id: 'mob-m8',
        title: 'Stage 8: Authentication, Device Features and Security',
        description: 'Master Firebase authentication, device hardware APIs, and mobile app security.',
        topics: [
          {
            id: 'mob-t15',
            title: 'Authentication and Authorization',
            summary:
              'Implement registration, login, password reset, social login, auth state management, and protected mobile screens.',
            subtopics: [
              'User registration and login',
              'Firebase Authentication',
              'Email and password authentication',
              'Password reset',
              'Social login fundamentals',
              'Authentication state management',
              'Protected screens',
              'User roles and permissions',
              'Secure authentication practices',
            ],
            prerequisites: ['Firebase Integration'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'mob-t16',
            title: 'Advanced Mobile Application Features',
            summary:
              'Add push notifications, camera, GPS location, file uploads, background tasks, and lifecycle handling respectfully.',
            subtopics: [
              'Push notifications',
              'Firebase Cloud Messaging',
              'Camera integration',
              'Location and GPS',
              'File upload and download',
              'Device permissions',
              'Background tasks',
              'Working with device hardware',
              'Handling application lifecycle events',
            ],
            prerequisites: ['Authentication and Authorization'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'mob-t17',
            title: 'Mobile Application Security',
            summary:
              'Secure API communication, local storage, tokens, and device permissions while avoiding common mobile vulnerabilities.',
            subtopics: [
              'Mobile security fundamentals',
              'Secure API communication',
              'Secure local data storage',
              'Token management',
              'Authentication security',
              'Application permissions',
              'Protecting sensitive information',
              'Common mobile security risks',
              'Secure coding practices',
            ],
            prerequisites: ['Advanced Mobile Application Features'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-9',
    domainId: 'mobile-app-development',
    level: 'Advanced',
    orderIndex: 9,
    title: 'Stage 9: Testing and Performance',
    objective:
      'Test Flutter apps reliably across screens and optimize widget rebuilds, memory usage, startup speed, and battery efficiency.',
    modules: [
      {
        id: 'mob-m9',
        title: 'Stage 9: Testing and Performance',
        description: 'Master automated mobile testing, debugging, and performance profiling.',
        topics: [
          {
            id: 'mob-t18',
            title: 'Mobile App Testing and Debugging',
            summary:
              'Write unit, widget, and integration tests, inspect crashes, and test across Android devices and screen sizes.',
            subtopics: [
              'Testing fundamentals',
              'Unit testing',
              'Widget testing',
              'Integration testing',
              'Testing on Android devices',
              'Testing on different screen sizes',
              'Debugging Flutter applications',
              'Crash analysis',
              'Accessibility testing and Semantics verification',
              'Test coverage fundamentals',
            ],
            prerequisites: ['Mobile Application Security'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'mob-t19',
            title: 'Mobile App Performance Optimization',
            summary:
              'Optimize widget rendering, memory usage, image loading, API efficiency, startup time, and battery consumption.',
            subtopics: [
              'Application performance fundamentals',
              'Widget rendering and rebuilds',
              'Memory management',
              'Image optimization',
              'API performance',
              'Reducing unnecessary operations',
              'App startup optimization',
              'Battery and resource efficiency',
              'Performance profiling',
            ],
            prerequisites: ['Mobile App Testing and Debugging'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'mob-stage-10',
    domainId: 'mobile-app-development',
    level: 'Advanced',
    orderIndex: 10,
    title: 'Stage 10: Publishing and Maintenance',
    objective:
      'Prepare signed release builds for Google Play and the App Store and maintain live mobile apps reliably over time.',
    modules: [
      {
        id: 'mob-m10',
        title: 'Stage 10: Publishing and Maintenance',
        description: 'Prepare release builds, store listings, and ongoing app maintenance.',
        topics: [
          {
            id: 'mob-t20',
            title: 'Mobile App Deployment and Publishing',
            summary:
              'Configure app icons, splash screens, Android signing, APK/AAB builds, and Google Play / App Store release steps.',
            subtopics: [
              'Preparing an application for release',
              'Application icons and splash screens',
              'Android application signing',
              'APK and AAB formats',
              'Release builds',
              'Google Play Console fundamentals',
              'App Store publishing overview',
              'Versioning and release management',
              'Store listing preparation',
            ],
            prerequisites: ['Mobile App Performance Optimization'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'mob-t21',
            title: 'Application Maintenance and Updates',
            summary:
              'Monitor crashes, fix production bugs, update dependencies and features, and maintain security and compatibility long term.',
            subtopics: [
              'Fixing production bugs',
              'Updating application features',
              'Dependency management',
              'Platform compatibility',
              'Crash and performance monitoring',
              'Handling user feedback',
              'Maintaining application security',
              'Release updates and version management',
              'Long-term application maintenance',
            ],
            prerequisites: ['Mobile App Deployment and Publishing'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 3. SOFTWARE TESTING & QA AUTOMATION (8 Stages, 16 Topics)
  // =========================================================================
  buildSkillStage({
    id: 'qa-stage-1',
    domainId: 'software-testing-qa',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Software Testing Fundamentals',
    objective:
      'Start from zero technical knowledge to understand what software testing is, why quality matters, and how testing fits into software development.',
    modules: [
      {
        id: 'qa-m1',
        title: 'Stage 1: Software Testing Fundamentals',
        description:
          'Understand software testing principles along with the software development and testing lifecycles.',
        topics: [
          {
            id: 'qa-t1',
            title: 'Introduction to Software Testing',
            summary:
              'Understand what software testing is, why it matters and how testers contribute to software quality.',
            subtopics: [
              'What is software testing?',
              'Objectives of software testing',
              'Why software testing is important',
              'Quality Assurance (QA) and Quality Control (QC)',
              'Manual testing and automation testing',
              'Role of a software tester',
              'Verification and validation',
              'Errors, defects and failures',
              'Software testing principles',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 2.5,
            suggestedTimeLabel: '2.5 hours',
          },
          {
            id: 'qa-t2',
            title: 'Software Development Life Cycle and Testing Life Cycle',
            summary:
              'Learn how software is developed and how testing fits into the development process.',
            subtopics: [
              'Introduction to SDLC',
              'Software development phases',
              'Waterfall and Agile methodologies',
              'Introduction to STLC',
              'Requirement analysis',
              'Requirement reviews and static checks',
              'Test planning',
              'Test strategy basics and test estimation',
              'Risk-based testing fundamentals',
              'Test case development',
              'Test execution',
              'Defect reporting',
              'Test closure',
              'Bug and defect lifecycle',
            ],
            prerequisites: ['Introduction to Software Testing'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'qa-stage-2',
    domainId: 'software-testing-qa',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Manual Testing',
    objective:
      'Learn core manual testing types, design effective test cases with proven techniques, and write clear reproducible bug reports.',
    modules: [
      {
        id: 'qa-m2',
        title: 'Stage 2: Manual Testing',
        description: 'Master manual testing methods, test case design techniques, and defect reporting.',
        topics: [
          {
            id: 'qa-t3',
            title: 'Manual Testing Fundamentals',
            summary:
              'Understand different manual testing methods and when each type is used.',
            subtopics: [
              'What is manual testing?',
              'Functional and non-functional testing',
              'Unit testing',
              'Integration testing',
              'System testing',
              'Acceptance testing',
              'Smoke testing',
              'Sanity testing',
              'Regression testing',
              'Retesting',
              'Black-box testing',
              'Positive and negative testing',
              'Exploratory testing',
              'Static testing: reviews, walkthroughs and inspections',
            ],
            prerequisites: ['Software Development Life Cycle and Testing Life Cycle'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'qa-t4',
            title: 'Test Case Design and Bug Reporting',
            summary:
              'Learn to design test cases, identify defects and report bugs clearly.',
            subtopics: [
              'Test scenarios',
              'Test cases',
              'Test data',
              'Expected and actual results',
              'Test case writing',
              'Boundary value analysis',
              'Equivalence partitioning',
              'Decision table testing',
              'State transition testing',
              'Requirements traceability (RTM)',
              'Severity and priority',
              'Bug reporting',
              'Defect tracking',
              'Clear and reproducible bug reports',
            ],
            prerequisites: ['Manual Testing Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'qa-stage-3',
    domainId: 'software-testing-qa',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Web and Database Testing',
    objective:
      'Test websites across browsers and screen sizes and validate saved application data directly in relational databases using SQL.',
    modules: [
      {
        id: 'qa-m3',
        title: 'Stage 3: Web and Database Testing',
        description: 'Test web interfaces in browsers and validate application data with SQL.',
        topics: [
          {
            id: 'qa-t5',
            title: 'Web Application Testing',
            summary:
              'Understand how to test websites and web applications across browsers and devices.',
            subtopics: [
              'How web applications work',
              'Frontend and backend fundamentals',
              'Browser-based testing',
              'Form and input testing',
              'Navigation testing',
              'Functional testing of web pages',
              'Responsive testing',
              'Browser compatibility and cross-browser testing',
              'Browser developer tools',
              'Basic usability testing',
            ],
            prerequisites: ['Test Case Design and Bug Reporting'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
          {
            id: 'qa-t6',
            title: 'SQL and Database Fundamentals for Testers',
            summary:
              'Learn basic database operations and validate application data using SQL.',
            subtopics: [
              'Database fundamentals',
              'Tables, rows and columns',
              'Primary and foreign keys',
              'SELECT statements',
              'INSERT, UPDATE and DELETE',
              'WHERE and ORDER BY',
              'Aggregate functions',
              'Basic JOIN operations',
              'Data validation',
              'Verifying application data in databases',
            ],
            prerequisites: ['Web Application Testing'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'qa-stage-4',
    domainId: 'software-testing-qa',
    level: 'Intermediate',
    orderIndex: 4,
    title: 'Stage 4: API Testing',
    objective:
      'Understand HTTP and REST API communication and build structured API request collections and response checks in Postman.',
    modules: [
      {
        id: 'qa-m4',
        title: 'Stage 4: API Testing',
        description: 'Master HTTP/REST fundamentals and practical API verification in Postman.',
        topics: [
          {
            id: 'qa-t7',
            title: 'API and HTTP Fundamentals',
            summary:
              'Understand how APIs communicate and how testers verify API behaviour.',
            subtopics: [
              'What is an API?',
              'Client-server communication',
              'REST API fundamentals',
              'HTTP methods',
              'GET, POST, PUT, PATCH and DELETE',
              'HTTP status codes',
              'Request and response',
              'Headers and parameters',
              'JSON',
              'Authentication basics',
              'API testing fundamentals',
            ],
            prerequisites: ['SQL and Database Fundamentals for Testers'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'qa-t8',
            title: 'API Testing with Postman',
            summary:
              'Learn to create API requests and validate their responses using Postman.',
            subtopics: [
              'Introduction to Postman',
              'Creating API requests',
              'Testing GET and POST requests',
              'Testing PUT, PATCH and DELETE',
              'Request headers and parameters',
              'Validating response bodies',
              'Status code validation',
              'Collections and environments',
              'Authentication testing',
              'Basic assertions and automated checks',
              'API test documentation',
            ],
            prerequisites: ['API and HTTP Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'qa-stage-5',
    domainId: 'software-testing-qa',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: Programming for Test Automation',
    objective:
      'Build the core programming skills in Python or JavaScript needed to write clean, reliable automated test scripts.',
    modules: [
      {
        id: 'qa-m5',
        title: 'Stage 5: Programming for Test Automation',
        description: 'Learn programming fundamentals tailored for writing automated QA tests.',
        topics: [
          {
            id: 'qa-t9',
            title: 'Programming Fundamentals for Automation',
            summary:
              'Develop the programming foundation needed to write automated tests.',
            subtopics: [
              'Choosing Python or JavaScript',
              'Variables and data types',
              'Operators',
              'Conditional statements',
              'Loops',
              'Functions',
              'Lists and arrays',
              'Dictionaries and objects',
              'String handling',
              'Exception handling',
              'Modules and packages',
              'Writing simple automation scripts',
            ],
            prerequisites: ['API Testing with Postman'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'qa-stage-6',
    domainId: 'software-testing-qa',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: Browser Automation',
    objective:
      'Automate browser interactions reliably with Selenium or Playwright and organize tests into maintainable Page Object frameworks.',
    modules: [
      {
        id: 'qa-m6',
        title: 'Stage 6: Browser Automation',
        description: 'Automate web browsers and structure maintainable test automation frameworks.',
        topics: [
          {
            id: 'qa-t10',
            title: 'Browser Automation with Selenium or Playwright',
            summary:
              'Learn to automate browser interactions and test web application functionality.',
            subtopics: [
              'Introduction to browser automation',
              'Selenium and Playwright overview',
              'Browser drivers and browser setup',
              'Locators and selectors',
              'Finding web elements',
              'Clicking buttons and links',
              'Handling forms and inputs',
              'Dropdowns and checkboxes',
              'Waiting strategies',
              'Handling dynamic elements',
              'Browser navigation',
              'Screenshots and debugging',
            ],
            prerequisites: ['Programming Fundamentals for Automation'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
          {
            id: 'qa-t11',
            title: 'Test Automation Framework Fundamentals',
            summary:
              'Understand how to organize automated tests into reusable and maintainable frameworks.',
            subtopics: [
              'What is a test automation framework?',
              'Test structure and organization',
              'Assertions',
              'Setup and teardown',
              'Reusable test functions',
              'Test data management',
              'Page Object Model (POM)',
              'Configuration management',
              'Test reports',
              'Maintaining automated test scripts',
            ],
            prerequisites: ['Browser Automation with Selenium or Playwright'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'qa-stage-7',
    domainId: 'software-testing-qa',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Advanced API and Database Testing',
    objective:
      'Automate API assertions, verify auth and error paths, and test end-to-end consistency between APIs and databases.',
    modules: [
      {
        id: 'qa-m7',
        title: 'Stage 7: Advanced API and Database Testing',
        description: 'Build automated API checks and validate data consistency with backend databases.',
        topics: [
          {
            id: 'qa-t12',
            title: 'Advanced API and Database Testing',
            summary:
              'Learn deeper API and database validation techniques for reliable applications.',
            subtopics: [
              'API automation fundamentals',
              'Automated API assertions',
              'Authentication and authorization testing',
              'Positive and negative API scenarios',
              'Response validation',
              'Database testing',
              'API and database integration testing',
              'Data consistency checks',
              'Error response testing',
              'API test coverage',
            ],
            prerequisites: ['Test Automation Framework Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'qa-stage-8',
    domainId: 'software-testing-qa',
    level: 'Advanced',
    orderIndex: 8,
    title: 'Stage 8: Advanced Automation and Quality Engineering',
    objective:
      'Scale test reliability across browsers, introduce performance and security testing, run automated QA in CI/CD pipelines, and lead quality reporting.',
    modules: [
      {
        id: 'qa-m8',
        title: 'Stage 8: Advanced Automation and Quality Engineering',
        description:
          'Master stable parallel automation, performance and security checks, CI/CD pipelines, and QA reporting.',
        topics: [
          {
            id: 'qa-t13',
            title: 'Advanced Automation Testing',
            summary:
              'Improve automated test reliability and learn advanced browser automation techniques.',
            subtopics: [
              'Cross-browser automation',
              'Parallel test execution',
              'Dynamic web elements',
              'Handling flaky tests',
              'Test stability',
              'Advanced test framework design',
              'Reusable automation utilities',
              'Test maintenance',
              'Automation coverage',
              'Test execution reporting',
            ],
            prerequisites: ['Advanced API and Database Testing'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'qa-t14',
            title: 'Performance and Security Testing Fundamentals',
            summary:
              'Understand how to evaluate application performance and recognize common security weaknesses.',
            subtopics: [
              'Performance testing concepts',
              'Load testing',
              'Stress testing',
              'Scalability testing',
              'Response time and throughput',
              'Introduction to JMeter',
              'Web security testing fundamentals',
              'Authentication testing',
              'Authorization testing',
              'Common application vulnerabilities',
            ],
            prerequisites: ['Advanced Automation Testing'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'qa-t15',
            title: 'CI/CD for QA Engineers',
            summary:
              'Learn how automated tests can be included in software build and deployment pipelines.',
            subtopics: [
              'Git and GitHub fundamentals',
              'Version control',
              'Branching and collaboration',
              'CI/CD fundamentals',
              'Automated test execution in pipelines',
              'GitHub Actions introduction',
              'Build verification',
              'Test reports in CI/CD',
              'Continuous testing',
              'Handling failed pipeline tests',
            ],
            prerequisites: ['Performance and Security Testing Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'qa-t16',
            title: 'QA Reporting and Professional Practices',
            summary:
              'Learn to communicate testing results and work effectively in software development teams.',
            subtopics: [
              'Test plans and test strategies',
              'Risk-based testing and test estimation',
              'Test execution reports',
              'Test coverage',
              'Defect metrics',
              'Root cause analysis',
              'Bug tracking with Jira',
              'Test documentation',
              'Release readiness reporting',
              'Agile team collaboration',
              'Communicating testing results',
              'QA best practices',
            ],
            prerequisites: ['CI/CD for QA Engineers'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),
];
