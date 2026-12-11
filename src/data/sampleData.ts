import {
  AdminDomainSummary,
  AssessmentModule,
  CareerDomain,
  GuidedProject,
  LearningActivity,
  LearningResource,
  PracticeChallenge,
  ProjectIdea,
  RoadmapStage,
  StudentProfile,
  TodayPlanItem,
  WeeklyGoal,
} from '../types/careerpilot';
import { ALL_SKILL_ROADMAP_STAGES } from './roadmap';

export const SAMPLE_DATA_DISCLAIMER =
  'Sample UI Preview: Metrics, activities, and progress below are illustrative placeholder data when browsing without an account. Sign in to save and calculate real progress in Cloud Firestore.';

export const SAMPLE_STUDENT_PROFILE: StudentProfile = {
  id: 'sample-student-01',
  fullName: 'Student Learner',
  username: 'student.learner',
  email: 'student@example.edu',
  institution: 'University Campus',
  academicBackground: 'Engineering / Technology',
  graduationYear: '2027',
  currentYear: '2027',
  activeDomainId: 'full-stack-web',
  currentSkillLevel: 'Beginner',
  dailyLearningHours: 1.5,
  weeklyStudyTargetHours: 10.5,
  preferredLearningMethod: 'Mixed Structured Plan',
  learningGoals:
    'Build solid beginner-to-advanced foundations in Full Stack Web Development through structured daily sessions.',
  avatarUrl: '/src/assets/images/avatar_student_sample_1796925627616.jpg',
  interests: ['Full Stack Web Development', 'Beginner Track'],
  joinedLabel: 'Sample Profile · Preview Mode',
};

const RAW_CAREER_DOMAINS: CareerDomain[] = [
  {
    id: 'full-stack-web',
    title: 'Full Stack Web Development',
    category: 'Software Development',
    shortDescription:
      'Learn how websites and interactive web applications work from user interfaces in the browser to backend APIs and databases.',
    whatIsThisDomain:
      'Full Stack Web Development covers both parts of a modern web application: the frontend that learners interact with in a browser and the backend server and database that store data and enforce rules.',
    whyLearnThisDomain:
      'Understanding both client and server layers helps students build complete, working software projects independently and collaborate smoothly on any engineering team.',
    whoItSuits:
      'Beginners and college students from any academic stream who enjoy building visual, interactive web applications.',
    estimatedMonths: 6,
    coreSkills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Node.js & Express.js',
      'Databases',
    ],
    toolsAndTechnologies: [
      'HTML & CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Node.js & Express.js',
      'SQL & NoSQL Databases',
    ],
    prerequisites: [
      'Basic computer literacy and comfort navigating folders and a web browser.',
      'No prior coding experience required to begin Stage 1.',
    ],
    programmingRequirement: 'Starts from zero prior knowledge',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 12,
    projectCount: 4,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'Computer, Web, HTML, CSS & JavaScript Foundations',
        focus: 'Computer/internet basics, semantic HTML, responsive CSS Flexbox/Grid, and core JavaScript & DOM.',
      },
      {
        level: 'Intermediate',
        title: 'Modern JS, TypeScript, React, Node.js & Databases',
        focus: 'Async JavaScript, TypeScript, React components/routing/state, Express.js APIs, SQL & NoSQL, and full-stack integration.',
      },
      {
        level: 'Advanced',
        title: 'Security, Testing, Git Workflows & Cloud Deployment',
        focus: 'Authentication, web security, accessibility, automated testing, Git collaboration, performance, and cloud CI/CD.',
      },
    ],
    exampleProjects: [
      {
        title: 'Semantic Student Study Notebook',
        level: 'Beginner',
        description: 'Build a structured, accessible multi-section study page using semantic HTML5 and responsive CSS.',
      },
      {
        title: 'Interactive Course Module Tracker',
        level: 'Intermediate',
        description: 'Create a React interface that filters syllabus modules and tracks completed study topics.',
      },
      {
        title: 'Authenticated Study Notes Web App',
        level: 'Advanced',
        description: 'Connect frontend forms to validated backend APIs and private per-user database storage.',
      },
    ],
    imageUrl: '/src/assets/images/domain_software_systems_1796925624513.jpg',
    accentGlyph: 'code',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    category: 'Software Development',
    shortDescription:
      'Build cross-platform Android and iOS mobile applications from scratch using Dart and Flutter.',
    whatIsThisDomain:
      'Mobile App Development focuses on designing and engineering cross-platform Android and iOS applications using Dart and Flutter, covering UI widgets, state management, REST APIs, local storage, Firebase, and app store publishing.',
    whyLearnThisDomain:
      'Mobile devices are the primary way most people access digital tools. Learning Dart and Flutter lets you build practical Android and iOS apps from a single shared codebase.',
    whoItSuits:
      'Beginners and college students from any stream interested in building Android and iOS mobile applications from scratch.',
    estimatedMonths: 5,
    coreSkills: [
      'Dart Programming',
      'Flutter UI',
      'State Management',
      'REST APIs & Firebase',
      'App Testing & Publishing',
    ],
    toolsAndTechnologies: [
      'Dart',
      'Flutter SDK',
      'Android Studio',
      'Visual Studio Code',
      'Firebase',
      'Git & GitHub',
    ],
    prerequisites: [
      'Basic computer literacy and comfort installing development software.',
      'No prior programming experience required — Dart is taught from scratch in Stage 2.',
    ],
    programmingRequirement: 'Starts from zero prior knowledge (teaches Dart from scratch)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 10,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'Setup, Dart Programming, Flutter UI & Navigation',
        focus: 'Mobile setup, Dart & OOP from scratch, Flutter widget tree, responsive screens, and multi-screen navigation.',
      },
      {
        level: 'Intermediate',
        title: 'State Management, REST APIs & Data Persistence',
        focus: 'Provider/Riverpod state, async Futures/Streams, local SQLite storage, Firebase Firestore, and backend APIs.',
      },
      {
        level: 'Advanced',
        title: 'Auth, Device Features, Testing & Store Publishing',
        focus: 'Firebase authentication, camera/GPS/notifications, mobile security, unit/widget testing, and Play Store/App Store releases.',
      },
    ],
    exampleProjects: [
      {
        title: 'Campus Timetable Mobile Companion',
        level: 'Beginner',
        description: 'Design a clean mobile schedule screen showing daily lectures and study reminders.',
      },
      {
        title: 'Offline Flashcard Study App',
        level: 'Intermediate',
        description: 'Store custom study decks locally on the device using Flutter state and SQLite.',
      },
      {
        title: 'Connected Campus Notes Mobile Client',
        level: 'Advanced',
        description: 'Synchronize personal study checklists with Firebase or a remote REST API and handle offline states.',
      },
    ],
    accentGlyph: 'smartphone',
  },
  {
    id: 'software-testing-qa',
    title: 'Software Testing & QA Automation',
    category: 'Software Development',
    shortDescription:
      'Ensure software reliability through manual testing, SQL & web verification, Postman API testing, Selenium/Playwright automation, and CI/CD quality engineering.',
    whatIsThisDomain:
      'Software Testing & Quality Assurance (QA) is the practice of systematically checking applications for defects, validating APIs and databases, and building automated test frameworks before software reaches users.',
    whyLearnThisDomain:
      'Every software team relies on reliable quality checks. QA skills prepare learners for roles as Junior Software Testers, Manual QA Testers, QA Analysts, and Junior QA Automation Engineers.',
    whoItSuits:
      'Detail-oriented learners from both technical and non-coding backgrounds starting from zero who enjoy finding edge cases and verifying software quality.',
    estimatedMonths: 4,
    coreSkills: [
      'Manual Testing & Bug Reporting',
      'Web & SQL Verification',
      'API Testing (Postman)',
      'Selenium & Playwright',
      'CI/CD & QA Reporting',
    ],
    toolsAndTechnologies: [
      'Postman',
      'SQL',
      'Python / JavaScript',
      'Selenium / Playwright',
      'JMeter',
      'Jira & GitHub Actions',
    ],
    prerequisites: [
      'Analytical reading skills and attention to step-by-step user workflows.',
      'No prior coding or testing knowledge required to start Stage 1.',
    ],
    programmingRequirement: 'Starts from zero (automation scripting taught in Stage 5)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 8,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'Testing Fundamentals, Manual Testing, Web & SQL',
        focus: 'SDLC/STLC, test case design techniques, bug reporting, browser testing, and SQL database verification.',
      },
      {
        level: 'Intermediate',
        title: 'API Testing, Programming & Browser Automation',
        focus: 'HTTP/REST with Postman, Python/JS scripting, Selenium/Playwright, Page Object frameworks, and API/DB validation.',
      },
      {
        level: 'Advanced',
        title: 'Advanced Automation, Performance, Security & CI/CD',
        focus: 'Flaky-test stability, JMeter performance checks, security testing, GitHub Actions CI pipelines, and Jira reporting.',
      },
    ],
    exampleProjects: [
      {
        title: 'Student Registration Test Plan & Checklist',
        level: 'Beginner',
        description: 'Author positive, negative, and boundary test cases for a multi-step signup form.',
      },
      {
        title: 'REST Endpoint Contract Test Collection',
        level: 'Intermediate',
        description: 'Verify status codes, schema fields, and error responses across sample API endpoints.',
      },
      {
        title: 'Automated Login & Dashboard E2E Suite',
        level: 'Advanced',
        description: 'Write stable Playwright scripts covering sign-in, filtering, and route protection.',
      },
    ],
    accentGlyph: 'check',
  },
  {
    id: 'ai-machine-learning',
    title: 'Artificial Intelligence & Machine Learning',
    category: 'AI & Data',
    shortDescription:
      'Learn AI fundamentals, Python, math and statistics, data visualization, machine learning, deep learning, model deployment, and MLOps.',
    whatIsThisDomain:
      'AI & Machine Learning focuses on building predictive models with Python, mathematics, data preprocessing, supervised and unsupervised learning, neural networks, and production deployment APIs.',
    whyLearnThisDomain:
      'Mastering ML fundamentals from Python and statistics through deployment prepares students for roles as Junior Machine Learning Engineers, Junior AI Engineers, and ML-focused Python Developers.',
    whoItSuits:
      'Beginners and college students ready to learn Python, mathematical intuition, and machine learning step by step.',
    estimatedMonths: 6,
    coreSkills: [
      'Python & Math Foundations',
      'NumPy, Pandas & EDA',
      'Supervised & Unsupervised ML',
      'Ensemble & Explainable AI',
      'Deep Learning & MLOps',
    ],
    toolsAndTechnologies: [
      'Python',
      'NumPy & Pandas',
      'Matplotlib & Seaborn',
      'Scikit-learn',
      'XGBoost & LightGBM',
      'Flask / FastAPI',
    ],
    prerequisites: [
      'Basic arithmetic and readiness to learn Python and mathematical concepts step by step.',
      'No prior AI or coding experience required to begin Stage 1.',
    ],
    programmingRequirement: 'Starts from zero (Python taught from scratch in Stage 2)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 10,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'AI Intro, Python, Math, Statistics & Data Visualization',
        focus: 'AI concepts, Python programming, linear algebra, probability, NumPy, Pandas, and exploratory data analysis.',
      },
      {
        level: 'Intermediate',
        title: 'Data Preprocessing, Supervised & Unsupervised ML',
        focus: 'Data cleaning, regression and classification algorithms, clustering, PCA, feature engineering, and hyperparameter tuning.',
      },
      {
        level: 'Advanced',
        title: 'Ensembles, Explainable AI, Deep Learning & MLOps',
        focus: 'XGBoost/LightGBM, SHAP/LIME explainability, neural networks, NLP/CNNs, Flask/FastAPI deployment, and drift monitoring.',
      },
    ],
    exampleProjects: [
      {
        title: 'Exploratory Exam Score Distribution Notebook',
        level: 'Beginner',
        description: 'Use Python and NumPy/Pandas to clean tabular study logs and compute summary metrics.',
      },
      {
        title: 'Housing & Energy Usage Regression Model',
        level: 'Intermediate',
        description: 'Train and evaluate baseline linear and tree models using cross-validation in Scikit-learn.',
      },
      {
        title: 'Handwritten Digit Classifier',
        level: 'Advanced',
        description: 'Build and evaluate a neural network classifier while inspecting confusion matrices.',
      },
    ],
    accentGlyph: 'brain',
  },
  {
    id: 'generative-ai',
    title: 'Generative AI & AI Application Development',
    category: 'AI & Data',
    shortDescription:
      'Learn AI & LLM fundamentals, prompt engineering, Python or JavaScript APIs, embeddings, RAG, AI agents, evaluation, security, and deployment.',
    whatIsThisDomain:
      'Generative AI & AI Application Development teaches students step by step—from understanding LLMs and prompt engineering through REST APIs, embeddings, RAG, AI application frameworks, multi-agent workflows, evaluation, guardrails, optimization, and production deployment.',
    whyLearnThisDomain:
      'Building reliable LLM-powered software prepares students for entry-level directions such as Junior Generative AI Developer, AI Application Developer, and LLM Application Developer.',
    whoItSuits:
      'Beginners and college students ready to learn prompt engineering, Python or JavaScript, APIs, and AI application engineering from scratch.',
    estimatedMonths: 5,
    coreSkills: [
      'Prompt Engineering',
      'LLM APIs & Frameworks',
      'Embeddings & RAG',
      'AI Agents & Multi-Agent Systems',
      'Evaluation, Security & Deployment',
    ],
    toolsAndTechnologies: [
      'Python or JavaScript',
      'REST APIs & JSON',
      'LLM APIs',
      'Vector Databases & Embeddings',
      'LangChain & LlamaIndex',
    ],
    prerequisites: [
      'No prior AI or programming knowledge required to start Stage 1.',
      'Programming and API basics are covered step by step in Stages 3 and 4.',
    ],
    programmingRequirement: 'Starts from zero (Python or JavaScript taught in Stage 3)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 16,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'AI Foundations, Prompt Engineering, Programming & APIs',
        focus: 'AI/LLM basics, prompt engineering, Python or JavaScript programming, HTTP/REST APIs, and environment variables.',
      },
      {
        level: 'Intermediate',
        title: 'LLM APIs, Advanced Prompting, Embeddings, RAG & Frameworks',
        focus: 'LLM API integration, structured JSON prompts, vector search, Retrieval-Augmented Generation, full-stack chat apps, LangChain, and LlamaIndex.',
      },
      {
        level: 'Advanced',
        title: 'AI Agents, Evaluation, Guardrails, Optimization & Deployment',
        focus: 'Function calling, multi-agent workflows, hallucination and RAG evaluation, prompt-injection security, cost optimization, and production monitoring.',
      },
    ],
    exampleProjects: [
      {
        title: 'Structured Study Quiz Generator Prompt Lab',
        level: 'Beginner',
        description: 'Design deterministic prompts that turn lecture notes into schema-validated practice questions.',
      },
      {
        title: 'Syllabus Document Q&A with RAG',
        level: 'Intermediate',
        description: 'Index PDF/Markdown course handouts and retrieve grounded passages before answering.',
      },
      {
        title: 'Server-Proxied AI Study Assistant',
        level: 'Advanced',
        description: 'Build a full-stack wrapper keeping API keys safely on the backend with rate-limit handling.',
      },
    ],
    accentGlyph: 'sparkles',
  },
  {
    id: 'data-analytics-bi',
    title: 'Data Analytics & Business Intelligence',
    category: 'AI & Data',
    shortDescription:
      'Learn Excel, statistics, data visualization, SQL, Python, NumPy, Pandas, EDA, Power BI, DAX, reporting, and data governance.',
    whatIsThisDomain:
      'Data Analytics & Business Intelligence helps beginners learn how to collect, clean, analyze, interpret, and visualize data—from spreadsheets and statistics through SQL, Python, EDA, Power BI, DAX, automation, and production governance.',
    whyLearnThisDomain:
      'Building reliable analytical and BI skills prepares students for entry-level directions such as Junior Data Analyst, Business Intelligence Analyst, Reporting Analyst, and Junior SQL Analyst.',
    whoItSuits:
      'Beginners and college students ready to learn Excel, statistics, SQL, Python, and Power BI step by step.',
    estimatedMonths: 5,
    coreSkills: [
      'Excel & Statistics',
      'Data Visualization',
      'SQL & Query Optimization',
      'Python, NumPy, Pandas & EDA',
      'Power BI, DAX & Reporting',
    ],
    toolsAndTechnologies: [
      'Microsoft Excel',
      'SQL',
      'Python',
      'NumPy & Pandas',
      'Power BI & DAX',
    ],
    prerequisites: [
      'Basic arithmetic and comfort working with tables and percentages.',
      'No prior programming or SQL background required to start Stage 1.',
    ],
    programmingRequirement: 'Starts from zero (SQL and Python taught step by step)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 13,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'Data Analytics Intro, Excel, Statistics & Data Visualization',
        focus: 'Analytics lifecycle, Excel formulas/cleaning/PivotTables, descriptive statistics, probability, and chart selection.',
      },
      {
        level: 'Intermediate',
        title: 'SQL, Python, NumPy, Pandas, EDA, Power BI & DAX',
        focus: 'Relational SQL joins/CTEs/window functions, Python/NumPy/Pandas, Exploratory Data Analysis, Power Query, and DAX modeling.',
      },
      {
        level: 'Advanced',
        title: 'Advanced SQL & Power BI, KPIs, Automation & Data Governance',
        focus: 'Query optimization, row-level security, KPIs, data storytelling, Python reporting automation, ETL, and governance.',
      },
    ],
    exampleProjects: [
      {
        title: 'Campus Library Circulation SQL Study',
        level: 'Beginner',
        description: 'Clean borrowing tables and run GROUP BY queries to analyze monthly usage.',
      },
      {
        title: 'Student Study Hours BI Report',
        level: 'Intermediate',
        description: 'Combine spreadsheet exports in Power BI to track weekly study consistency cleanly.',
      },
      {
        title: 'Multi-Table Retention Analysis Workbook',
        level: 'Advanced',
        description: 'Join user, session, and completion tables using SQL and Python to summarize trends.',
      },
    ],
    imageUrl: '/src/assets/images/domain_data_science_1796925626974.jpg',
    accentGlyph: 'chart',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Ethical Hacking',
    category: 'Infrastructure & Security',
    shortDescription:
      'Learn computer and OS basics, Linux, networking, cybersecurity foundations, web security, authorized ethical hacking labs, SOC, and incident response.',
    whatIsThisDomain:
      'Cybersecurity & Ethical Hacking helps beginners understand computer hardware, operating systems, networking, Linux hardening, OWASP web security, cryptography, authorized lab assessments, SOC monitoring, and incident response.',
    whyLearnThisDomain:
      'Developing strong defensive and authorized testing skills prepares students for entry-level directions such as SOC Analyst L1, Junior Cybersecurity Analyst, Security Operations Trainee, and Junior Vulnerability Assessment Analyst.',
    whoItSuits:
      'Beginners and college students ready to learn IT, networking, Linux, defensive security, and strictly authorized lab testing from scratch.',
    estimatedMonths: 6,
    coreSkills: [
      'OS, Linux & Networking',
      'Security Controls & Network Defense',
      'Web Security & Cryptography',
      'Authorized Lab Assessment',
      'SOC, Incident Response & GRC',
    ],
    toolsAndTechnologies: [
      'Windows & Linux CLI',
      'Wireshark',
      'Nmap & Burp Suite (Authorized Labs)',
      'SIEM & Log Analysis',
      'PKI & TLS',
    ],
    prerequisites: [
      'No prior cybersecurity or Linux experience required to start Stage 1.',
      'Commitment to practicing ethical hacking strictly in owned environments and authorized legal training labs.',
    ],
    programmingRequirement: 'Starts from zero (Command-line and scripting basics taught step by step)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 15,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'IT Fundamentals, Linux, Networking & Security Foundations',
        focus: 'Hardware/OS basics, Windows/Linux CLI, IP/DNS/TCP/UDP, troubleshooting, CIA triad, and access controls.',
      },
      {
        level: 'Intermediate',
        title: 'Network & Web Security, Authorized Lab Testing, Logs & Cryptography',
        focus: 'Firewalls, Linux hardening, OWASP Top 10, Kali/Nmap/Burp Suite in legal labs, SIEM logs, and PKI/TLS.',
      },
      {
        level: 'Advanced',
        title: 'Penetration Testing Methodology, SOC, Forensics, Cloud & GRC',
        focus: 'Scoped assessment reporting, Zero Trust, SOC L1 triage, incident response/forensics, cloud security, and ISO 27001/GRC.',
      },
    ],
    exampleProjects: [
      {
        title: 'Linux File Permission & SSH Hardening Lab',
        level: 'Beginner',
        description: 'Audit user groups, file modes, and service configuration inside a local virtual lab.',
      },
      {
        title: 'OWASP Authentication Checklist Audit',
        level: 'Intermediate',
        description: 'Inspect sample login flows for session handling, rate limiting, and input validation gaps.',
      },
      {
        title: 'Packet Capture & Incident Summary Report',
        level: 'Advanced',
        description: 'Analyze a sample network capture in Wireshark and document findings and defenses.',
      },
    ],
    accentGlyph: 'shield',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Computing & DevOps',
    category: 'Infrastructure & Security',
    shortDescription:
      'Learn cloud computing, Linux administration, containers, deployment, automation and DevOps practices used to build and maintain modern applications.',
    whatIsThisDomain:
      'Cloud Computing & DevOps teaches computer and OS basics, networking, Linux administration, Git/GitHub, AWS/Azure/GCP platforms, Docker, CI/CD, Terraform, Kubernetes, and cloud security.',
    whyLearnThisDomain:
      'Building strong cloud and automation foundations prepares students for entry-level directions such as Junior Cloud Engineer, Cloud Support Associate, DevOps Trainee, and Junior DevOps Engineer.',
    whoItSuits:
      'Beginners and college students curious about cloud platforms, Linux administration, containers, deployment, and DevOps automation.',
    estimatedMonths: 6,
    coreSkills: ['Linux & Networking', 'Git & GitHub', 'Cloud Platforms', 'Docker & Kubernetes', 'CI/CD & IaC'],
    toolsAndTechnologies: ['Linux CLI', 'Git & GitHub Actions', 'AWS / Azure / GCP', 'Docker & Kubernetes', 'Terraform'],
    prerequisites: [
      'No prior cloud infrastructure or DevOps experience required to start Stage 1.',
      'Computer, networking, and Linux command-line basics are taught step by step.',
    ],
    programmingRequirement: 'Starts from zero (CLI, shell scripting, and YAML/IaC taught step by step)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 17,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'OS, Networking, Linux Administration & Git/GitHub',
        focus: 'Computer & OS basics, IP/DNS/HTTP, Linux terminal/permissions/SSH, and Git branching & pull requests.',
      },
      {
        level: 'Intermediate',
        title: 'Cloud Platforms, Compute/Storage, Docker, Deployment & CI/CD',
        focus: 'Cloud models, AWS/Azure/GCP, VMs/storage/VPCs, Docker containers, deployment, GitHub Actions, and Terraform IaC.',
      },
      {
        level: 'Advanced',
        title: 'Kubernetes, Architecture, Cloud Security & Optimization',
        focus: 'Kubernetes pods/services, multi-stage containers, high availability, least-privilege IAM, monitoring, and cost optimization.',
      },
    ],
    exampleProjects: [
      {
        title: 'Containerized Static Web Server',
        level: 'Beginner',
        description: 'Package a clean static study website inside a lightweight Docker container.',
      },
      {
        title: 'GitHub Actions Automated Check Pipeline',
        level: 'Intermediate',
        description: 'Configure CI workflows that automatically run type checks and builds on pull requests.',
      },
      {
        title: 'Multi-Container App & Reverse Proxy Setup',
        level: 'Advanced',
        description: 'Compose frontend, API, and database services locally with clean environment separation.',
      },
    ],
    accentGlyph: 'cloud',
  },
  {
    id: 'networking-infrastructure',
    title: 'Networking & IT Infrastructure',
    category: 'Infrastructure & Security',
    shortDescription:
      'Learn computer networking, routing, switching, server administration, network security, monitoring and enterprise IT infrastructure.',
    whatIsThisDomain:
      'Networking & IT Infrastructure covers computer hardware, OS fundamentals, OSI and TCP/IP models, IP addressing, switching, routing, subnetting, wireless, server administration, security, monitoring, and automation.',
    whyLearnThisDomain:
      'Mastering practical networking and infrastructure administration prepares students for entry-level roles such as Network Support Engineer, Junior Network Administrator, IT Infrastructure Support Engineer, and NOC Engineer.',
    whoItSuits:
      'Beginners, IT, ECE, and computer engineering students interested in computer networks, servers, troubleshooting, and IT infrastructure.',
    estimatedMonths: 6,
    coreSkills: [
      'OSI, TCP/IP & IP Addressing',
      'Switching, Routing & Subnetting',
      'Wireless & Server Administration',
      'Network Security & Monitoring',
      'Automation & Disaster Recovery',
    ],
    toolsAndTechnologies: ['Windows & Linux Servers', 'ping / traceroute', 'VLANs & Routing', 'SNMP & Syslog', 'Python Automation'],
    prerequisites: [
      'No prior networking or server administration knowledge required to start Stage 1.',
      'Hardware, operating systems, binary basics, and CLI diagnostics are taught from scratch.',
    ],
    programmingRequirement: 'Starts from zero (basic CLI and Python automation taught later)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 18,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'Hardware/OS, Networking, OSI/TCP-IP, IP & Troubleshooting',
        focus: 'Computer hardware & OS basics, LAN/WAN, OSI 7-layer model, IPv4/IPv6, TCP/UDP/DNS/DHCP, and ping/traceroute.',
      },
      {
        level: 'Intermediate',
        title: 'Switching, Routing, Subnetting, Wi-Fi, Servers & Security',
        focus: 'VLANs, static/dynamic routing, CIDR/VLSM subnetting, Wi-Fi, Windows/Linux servers, Active Directory, and ACLs/VPNs.',
      },
      {
        level: 'Advanced',
        title: 'Monitoring, OSPF/BGP, Enterprise Design, Automation & Recovery',
        focus: 'SNMP/Syslog monitoring, OSPF/BGP & redundancy, enterprise topology design, Python automation, and disaster recovery.',
      },
    ],
    exampleProjects: [
      {
        title: 'Small Campus Subnetting Plan',
        level: 'Beginner',
        description: 'Design an organized IPv4 addressing and subnet allocation sheet for four lab departments.',
      },
      {
        title: 'DNS & Routing Diagnostic Playbook',
        level: 'Intermediate',
        description: 'Trace packet paths and verify DNS/DHCP behavior across two local virtual machines.',
      },
      {
        title: 'System Health & Backup Checklist Lab',
        level: 'Advanced',
        description: 'Configure service checks, firewall rules, and scheduled backup verification in a Linux VM.',
      },
    ],
    accentGlyph: 'network',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Design & Experience',
    shortDescription:
      'Learn to design useful, attractive and accessible digital experiences through visual design, user research, wireframing, prototyping, interaction design and usability testing.',
    whatIsThisDomain:
      'UI/UX Design guides beginners from visual design principles and Figma fundamentals through wireframing, prototyping, user research, information architecture, design systems, accessibility, usability testing, and developer handoff.',
    whyLearnThisDomain:
      'Developing structured visual and UX skills prepares students for entry-level directions such as Junior UI Designer, Junior UX Designer, UI/UX Designer, and Associate Product Designer.',
    whoItSuits:
      'Beginners and creative analytical students from any stream interested in product design, Figma, user research, and accessible digital experiences.',
    estimatedMonths: 6,
    coreSkills: [
      'Visual Design & Figma',
      'Wireframing & Prototyping',
      'User Research & IA',
      'Responsive Design Systems',
      'Accessibility, Testing & Handoff',
    ],
    toolsAndTechnologies: ['Figma', 'Auto Layout & Variants', 'Design Tokens', 'WCAG Contrast Tools', 'Usability Testing'],
    prerequisites: [
      'No prior design or coding background required to start Stage 1.',
      'Color theory, typography, Figma basics, and UX principles are introduced from scratch.',
    ],
    programmingRequirement: 'None required (HTML/CSS basics covered for developer handoff)',
    difficultyRange: 'Beginner to Advanced',
    moduleCount: 18,
    projectCount: 3,
    stageSummaries: [
      {
        level: 'Beginner',
        title: 'UI/UX Intro, Visual Design, Figma, Elements, Wireframes & Prototypes',
        focus: 'UI vs UX, color & typography, Figma frames & Auto Layout, UI components, wireframing, and clickable prototypes.',
      },
      {
        level: 'Intermediate',
        title: 'User Research, Personas, IA, Usability, Responsive & Design Systems',
        focus: 'Interviews & surveys, personas & journey maps, site maps, Nielsen heuristics, breakpoints, and design token libraries.',
      },
      {
        level: 'Advanced',
        title: 'Advanced Interactions, WCAG, Usability Testing, Handoff & Portfolio',
        focus: 'Micro-interactions, inclusive accessibility, moderated testing, UX metrics/A-B testing, dev handoff, and case studies.',
      },
    ],
    exampleProjects: [
      {
        title: 'Mobile Course Schedule Wireframe Flow',
        level: 'Beginner',
        description: 'Map and wireframe a calm 4-screen mobile study schedule from login to daily tasks.',
      },
      {
        title: 'University Portal Accessibility Audit',
        level: 'Intermediate',
        description: 'Audit contrast ratios, form labels, and navigation grouping on an existing student site.',
      },
      {
        title: 'Reusable Educational Design System in Figma',
        level: 'Advanced',
        description: 'Build typography, color, card, and button component variants with clear spacing specs.',
      },
    ],
    imageUrl: '/src/assets/images/domain_product_design_1796925626343.jpg',
    accentGlyph: 'compass',
  },
];

export const SAMPLE_CAREER_DOMAINS: CareerDomain[] = RAW_CAREER_DOMAINS.map((domain) => {
  const domainStages = ALL_SKILL_ROADMAP_STAGES.filter((s) => s.domainId === domain.id);
  const realModuleCount = domainStages.reduce((sum, stage) => sum + stage.modules.length, 0);
  return {
    ...domain,
    moduleCount: realModuleCount > 0 ? realModuleCount : domain.moduleCount,
  };
});

export const SAMPLE_ROADMAP_STAGES: RoadmapStage[] = ALL_SKILL_ROADMAP_STAGES;

export const SAMPLE_LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'res-mdn-html',
    title: 'HTML: HyperText Markup Language Reference',
    domainId: 'full-stack-web',
    level: 'Beginner',
    format: 'Official Documentation',
    sourceName: 'MDN Web Docs (Mozilla)',
    sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    durationMinutes: 45,
    description:
      'Authoritative reference covering semantic landmarks, forms, tables, and accessible document structure.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-mdn-css',
    title: 'CSS: Cascading Style Sheets, Flexbox & Grid Guide',
    domainId: 'full-stack-web',
    level: 'Beginner',
    format: 'Official Documentation',
    sourceName: 'MDN Web Docs (Mozilla)',
    sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    durationMinutes: 50,
    description:
      'Official CSS reference covering the box model, Flexbox alignment, CSS Grid, and responsive media queries.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-mdn-js',
    title: 'JavaScript Guide & DOM Reference',
    domainId: 'full-stack-web',
    level: 'Beginner',
    format: 'Official Documentation',
    sourceName: 'MDN Web Docs (Mozilla)',
    sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    durationMinutes: 55,
    description:
      'Canonical JavaScript documentation covering functions, arrays, objects, promises, and browser APIs.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-git-book',
    title: 'Pro Git: Git Basics & Branching Concepts',
    domainId: 'full-stack-web',
    level: 'Beginner',
    format: 'Reference Manual',
    sourceName: 'Git Official Book',
    sourceUrl: 'https://git-scm.com/book/en/v2',
    durationMinutes: 60,
    description:
      'Understanding snapshots, commits, branches, merging, and collaborative version history.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-github-docs',
    title: 'GitHub Get Started & Pull Request Documentation',
    domainId: 'full-stack-web',
    level: 'Beginner',
    format: 'Official Documentation',
    sourceName: 'GitHub Docs',
    sourceUrl: 'https://docs.github.com/en/get-started',
    durationMinutes: 35,
    description:
      'Official workflow guides for remote repositories, branching, pushing code, and reviewing pull requests.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-react-docs',
    title: 'Learn React: Describing the UI & Managing State',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    format: 'Interactive Guide',
    sourceName: 'React Official Documentation',
    sourceUrl: 'https://react.dev/learn',
    durationMinutes: 45,
    description:
      'Step-by-step official React learning guide for components, props, hooks, and clean state placement.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-ts-handbook',
    title: 'TypeScript Handbook: Everyday Types & Narrowing',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    format: 'Official Documentation',
    sourceName: 'TypeScript Official Docs',
    sourceUrl: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
    durationMinutes: 50,
    description:
      'Official guide to interfaces, union types, type guards, and predictable data contracts.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-mdn-http',
    title: 'An Overview of HTTP & Web APIs',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    format: 'Official Documentation',
    sourceName: 'MDN Web Docs (Mozilla)',
    sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
    durationMinutes: 40,
    description:
      'Official guide to client-server HTTP messages, request methods, headers, and status codes.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-nodejs-docs',
    title: 'Introduction to Node.js',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    format: 'Official Documentation',
    sourceName: 'Node.js Official Documentation',
    sourceUrl: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
    durationMinutes: 40,
    description:
      'Official introduction to server-side JavaScript runtime concepts, modules, and backend APIs.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-postgres-tutorial',
    title: 'The SQL Language & Relational Tables',
    domainId: 'full-stack-web',
    level: 'Intermediate',
    format: 'Reference Manual',
    sourceName: 'PostgreSQL Official Documentation',
    sourceUrl: 'https://www.postgresql.org/docs/current/tutorial-sql.html',
    durationMinutes: 55,
    description:
      'Foundational relational database concepts, table creation, foreign keys, joins, and aggregate queries.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-vite-guide',
    title: 'Vite Getting Started & Production Build Guide',
    domainId: 'full-stack-web',
    level: 'Advanced',
    format: 'Official Documentation',
    sourceName: 'Vite Official Documentation',
    sourceUrl: 'https://vite.dev/guide/',
    durationMinutes: 35,
    description:
      'Official documentation for modern frontend bundling, environment variables, and static production builds.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-python-docs',
    title: 'Python Official Tutorial: Data Structures',
    domainId: 'data-analytics-bi',
    level: 'Beginner',
    format: 'Official Documentation',
    sourceName: 'Python Software Foundation',
    sourceUrl: 'https://docs.python.org/3/tutorial/datastructures.html',
    durationMinutes: 40,
    description:
      'Lists, dictionaries, comprehensions, and foundational data manipulation structures.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-wcag-guide',
    title: 'Web Content Accessibility Guidelines (WCAG) Overview',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    format: 'Reference Manual',
    sourceName: 'W3C Web Accessibility Initiative',
    sourceUrl: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
    durationMinutes: 35,
    description:
      'Official principles of perceivable, operable, understandable, and robust user interfaces.',
    isOfficialReference: true,
    verificationStatus: 'verified',
  },
  {
    id: 'res-sample-syllabus',
    title: 'Internal Study Checklist: Structuring Weekly Web Revision Notes',
    domainId: 'full-stack-web',
    level: 'Beginner',
    format: 'Study Outline',
    sourceName: 'CareerPilot Internal Study Template (Unverified)',
    sourceUrl: null,
    durationMinutes: 20,
    description:
      'Unverified internal curriculum study outline template — not an externally published reference.',
    isOfficialReference: false,
    verificationStatus: 'unverified',
  },
];

export const SAMPLE_PRACTICE_CHALLENGES: PracticeChallenge[] = [
  {
    id: 'prac-a11y-contrast',
    title: 'Semantic HTML & Accessible Form Labels',
    domainId: 'full-stack-web',
    stageId: 'stage-web-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Stage 1 · Semantic HTML',
    status: 'not_started',
    promptSummary:
      'Practice associating form controls, document landmarks, and accessible labels cleanly.',
    sampleQuestion: {
      question:
        'Why should every interactive form input have an explicit `<label htmlFor="...">` rather than relying solely on placeholder text?',
      options: [
        'Placeholders disappear on input and are not reliable accessible names for screen readers',
        'Placeholders prevent CSS styling from loading',
        'HTML forms cannot submit without a `<label>` tag',
        'Labels automatically encrypt form input values',
      ],
      correctIndex: 0,
      explanation:
        'Explicit labels remain visible while typing and provide a programmatic accessible name for assistive technologies.',
    },
  },
  {
    id: 'prac-css-flex-grid',
    title: 'Flexbox Alignment vs CSS Grid Layout',
    domainId: 'full-stack-web',
    stageId: 'stage-web-2',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Stage 2 · CSS & Responsive Layout',
    status: 'not_started',
    promptSummary:
      'Choose between Flexbox and CSS Grid and prevent box-sizing overflow on responsive cards.',
    sampleQuestion: {
      question:
        'Which CSS property ensures that `padding` and `border` are included inside an element’s declared `width` rather than expanding past 100%?',
      options: [
        'box-sizing: border-box;',
        'display: inline-grid;',
        'overflow: visible;',
        'position: relative;',
      ],
      correctIndex: 0,
      explanation:
        'With `box-sizing: border-box`, padding and borders stay inside the specified width/height, making responsive grids predictable.',
    },
  },
  {
    id: 'prac-js-dom',
    title: 'Safe DOM Updates & Event Handling',
    domainId: 'full-stack-web',
    stageId: 'stage-web-3',
    level: 'Beginner',
    estimatedMinutes: 20,
    conceptFocus: 'Stage 3 · JavaScript & DOM',
    status: 'not_started',
    promptSummary:
      'Practice preventing full-page form reloads and rendering user-submitted strings safely.',
    sampleQuestion: {
      question:
        'When rendering untrusted user text into a DOM element in vanilla JavaScript, which property prevents HTML/script injection?',
      options: [
        'element.textContent = userInput',
        'element.innerHTML = userInput',
        'document.write(userInput)',
        'element.outerHTML = userInput',
      ],
      correctIndex: 0,
      explanation:
        '`textContent` inserts literal text without parsing HTML tags, preventing Cross-Site Scripting (XSS).',
    },
  },
  {
    id: 'prac-git-branching',
    title: 'Git Staging, .gitignore & Feature Branches',
    domainId: 'full-stack-web',
    stageId: 'stage-web-4',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Stage 4 · Git & GitHub',
    status: 'not_started',
    promptSummary:
      'Verify safe version control workflows before committing or opening a pull request.',
    sampleQuestion: {
      question:
        'Which Git command creates a new branch named `feat-study-plan` and switches your working directory to it immediately?',
      options: [
        'git checkout -b feat-study-plan (or git switch -c feat-study-plan)',
        'git commit -m feat-study-plan',
        'git merge feat-study-plan',
        'git push origin main',
      ],
      correctIndex: 0,
      explanation:
        '`git switch -c <branch>` (or `git checkout -b <branch>`) creates a new branch from the current HEAD and switches onto it.',
    },
  },
  {
    id: 'prac-ts-narrowing',
    title: 'React State & TypeScript Union Narrowing',
    domainId: 'full-stack-web',
    stageId: 'stage-web-5',
    level: 'Intermediate',
    estimatedMinutes: 20,
    conceptFocus: 'Stage 5 · React & TypeScript',
    status: 'not_started',
    promptSummary:
      'Identify how TypeScript narrows a discriminated union for loading, error, and populated UI states.',
    sampleQuestion: {
      question:
        'Given `type FetchState<T> = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; data: T }`, which check reliably narrows `state` so `data` is safe to read?',
      options: [
        'Checking `if (state.status === "ready")`',
        'Casting `state as any` before rendering',
        'Using `typeof state === "object"`',
        'Checking `if (state !== null)`',
      ],
      correctIndex: 0,
      explanation:
        'Checking the discriminant property `state.status === "ready"` narrows the union cleanly without unsafe type casts.',
    },
  },
  {
    id: 'prac-rest-api',
    title: 'REST API Status Codes & Server Validation',
    domainId: 'full-stack-web',
    stageId: 'stage-web-6',
    level: 'Intermediate',
    estimatedMinutes: 20,
    conceptFocus: 'Stage 6 · Backend & APIs',
    status: 'not_started',
    promptSummary:
      'Match server error conditions to accurate HTTP status codes and ownership checks.',
    sampleQuestion: {
      question:
        'An authenticated student tries to update another student’s private roadmap record. Which HTTP status code should the server API return?',
      options: ['403 Forbidden', '200 OK', '201 Created', '301 Moved Permanently'],
      correctIndex: 0,
      explanation:
        '401 means unauthenticated; 403 Forbidden means the caller is authenticated but lacks permission to modify that resource.',
    },
  },
  {
    id: 'prac-env-deploy',
    title: 'Production Build & Secret Hygiene Check',
    domainId: 'full-stack-web',
    stageId: 'stage-web-8',
    level: 'Advanced',
    estimatedMinutes: 15,
    conceptFocus: 'Stage 8 · Full-Stack Deployment',
    status: 'not_started',
    promptSummary:
      'Identify where API keys and database credentials belong before deploying a full-stack app.',
    sampleQuestion: {
      question:
        'Where should private API secrets (such as database passwords or third-party secret keys) live in a Vite + Express full-stack app?',
      options: [
        'In server-side environment variables (`process.env`) read only by backend routes',
        'Prefixed with `VITE_` in client React components',
        'Committed inside `package.json`',
        'Hardcoded inside `src/App.tsx`',
      ],
      correctIndex: 0,
      explanation:
        'Any variable prefixed with `VITE_` or inside `src/` is bundled into public browser JavaScript; private secrets must stay on the backend.',
    },
  },
  {
    id: 'prac-sql-groupby',
    title: 'SQL Aggregation & Filtering Logic',
    domainId: 'data-analytics-bi',
    stageId: 'stage-data-1',
    level: 'Beginner',
    estimatedMinutes: 20,
    conceptFocus: 'SQL WHERE vs HAVING',
    status: 'not_started',
    promptSummary:
      'Distinguish row-level filtering before grouping from aggregate filtering after grouping.',
    sampleQuestion: {
      question:
        'Which SQL clause filters groups *after* an aggregate function like `COUNT(*)` has been calculated?',
      options: ['HAVING', 'WHERE', 'ORDER BY', 'DISTINCT'],
      correctIndex: 0,
      explanation:
        'WHERE filters individual rows before grouping; HAVING filters the grouped aggregate results.',
    },
  },
  {
    id: 'prac-ux-hierarchy',
    title: 'Visual Hierarchy & Cognitive Load Check',
    domainId: 'ui-ux-design',
    stageId: 'stage-ux-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Layout & Typography',
    status: 'not_started',
    promptSummary:
      'Evaluate how spacing, contrast, and single primary actions help learners scan complex pages.',
    sampleQuestion: {
      question:
        'When designing a dashboard view with multiple metrics and actions, what best reduces decision fatigue?',
      options: [
        'Establishing one primary focal action and grouping related metrics with clear whitespace',
        'Adding bright colored borders around every single card and badge',
        'Using five different font families for variety',
        'Hiding primary labels until hover',
      ],
      correctIndex: 0,
      explanation:
        'Clear visual hierarchy, restrained accent usage, and generous whitespace make interfaces calmer and faster to parse.',
    },
  },
  {
    id: 'prac-mobile-state',
    title: 'Mobile Null Safety & Responsive Screen Flow',
    domainId: 'mobile-app-development',
    stageId: 'stage-mobile-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Kotlin & Mobile UI',
    status: 'not_started',
    promptSummary:
      'Practice preventing null crashes and designing touch-friendly mobile screens.',
    sampleQuestion: {
      question:
        'Why does Kotlin distinguish between `String` and `String?` in mobile application code?',
      options: [
        'To force explicit handling of potentially missing values at compile time and prevent unexpected null crashes',
        'To double the speed of Wi-Fi downloads automatically',
        'To hide keyboard inputs on Android phones',
        'To replace all layout files with JSON',
      ],
      correctIndex: 0,
      explanation:
        'Compile-time null safety forces developers to safely check or unwrap nullable values before using them.',
    },
  },
  {
    id: 'prac-qa-boundary',
    title: 'Boundary Value Analysis & Test Case Design',
    domainId: 'software-testing-qa',
    stageId: 'stage-qa-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Manual Testing & Boundaries',
    status: 'not_started',
    promptSummary:
      'Select high-impact boundary values when validating numeric or length constraints.',
    sampleQuestion: {
      question:
        'A form accepts daily study hours between 0.5 and 12.0 inclusive. Which values best test the lower boundary?',
      options: [
        '0.4 (invalid), 0.5 (valid), and 0.6 (valid)',
        'Only 5.0 and 6.0',
        'Only empty text and 1000',
        'Testing only valid values inside the middle range',
      ],
      correctIndex: 0,
      explanation:
        'Boundary value analysis focuses right below, right on, and right inside the allowed edge where off-by-one bugs occur.',
    },
  },
  {
    id: 'prac-aiml-split',
    title: 'Train/Test Splitting & Data Leakage Check',
    domainId: 'ai-machine-learning',
    stageId: 'stage-aiml-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'ML Evaluation Hygiene',
    status: 'not_started',
    promptSummary:
      'Identify when preprocessing leaks test set information into model training.',
    sampleQuestion: {
      question:
        'Why should feature scaling (fit_transform) be computed only on the training split rather than the entire dataset first?',
      options: [
        'Computing statistics across the test set leaks unseen test distribution information into training',
        'Because scikit-learn deletes test rows otherwise',
        'Because test sets cannot contain floating-point numbers',
        'Because scaling on training data skips accuracy metrics',
      ],
      correctIndex: 0,
      explanation:
        'Fitting scalers or imputers only on training data keeps the test set genuinely unseen during evaluation.',
    },
  },
  {
    id: 'prac-genai-rag',
    title: 'Grounding LLM Responses with Verified Context',
    domainId: 'generative-ai',
    stageId: 'stage-genai-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Prompting & RAG Grounding',
    status: 'not_started',
    promptSummary:
      'Design prompts and retrieval instructions that minimize unsupported hallucinations.',
    sampleQuestion: {
      question:
        'When building a study assistant over verified syllabus documents, what best reduces fabricated answers?',
      options: [
        'Retrieving relevant source passages (RAG) and instructing the model to state when evidence is missing',
        'Setting temperature to the highest possible value',
        'Removing all context from the prompt',
        'Storing secret API keys inside React components',
      ],
      correctIndex: 0,
      explanation:
        'Retrieval-Augmented Generation grounds answers in retrieved facts and explicit fallback rules.',
    },
  },
  {
    id: 'prac-cyber-cia',
    title: 'CIA Triad & Access Control Fundamentals',
    domainId: 'cybersecurity',
    stageId: 'stage-cyber-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Security Principles',
    status: 'not_started',
    promptSummary:
      'Match defensive security controls to Confidentiality, Integrity, and Availability.',
    sampleQuestion: {
      question:
        'Restricting a database rule so each student can read only their own `users/{uid}` document primarily enforces which security property?',
      options: [
        'Confidentiality (preventing unauthorized disclosure of private data)',
        'Screen resolution scaling',
        'CSS layout alignment',
        'Compiler minification',
      ],
      correctIndex: 0,
      explanation:
        'Owner-scoped access control protects Confidentiality by ensuring private records are visible only to authorized users.',
    },
  },
  {
    id: 'prac-cloud-docker',
    title: 'Containers vs Virtual Machines & Build Hygiene',
    domainId: 'cloud-devops',
    stageId: 'stage-cloud-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'Cloud & Containers',
    status: 'not_started',
    promptSummary:
      'Compare how containers package dependencies reliably across development and cloud environments.',
    sampleQuestion: {
      question:
        'Why do cloud teams package applications inside Docker containers before deploying to services like Cloud Run or ECS?',
      options: [
        'Containers bundle code, runtime, and dependencies together so behavior stays consistent across environments',
        'Containers eliminate the need for any source code',
        'Containers automatically replace HTTPS encryption',
        'Containers prevent Linux permissions from working',
      ],
      correctIndex: 0,
      explanation:
        'Packaging the runtime and dependencies inside an image avoids "works on my machine" drift between laptops and cloud hosts.',
    },
  },
  {
    id: 'prac-net-dns',
    title: 'DNS, Gateways & Packet Routing Logic',
    domainId: 'networking-infrastructure',
    stageId: 'stage-net-1',
    level: 'Beginner',
    estimatedMinutes: 15,
    conceptFocus: 'TCP/IP & DNS',
    status: 'not_started',
    promptSummary:
      'Trace what happens first when a computer resolves a hostname and sends traffic outside its subnet.',
    sampleQuestion: {
      question:
        'Which network service translates a human-readable hostname like `example.org` into an IP address?',
      options: ['DNS (Domain Name System)', 'DHCP', 'ARP', 'MAC switching'],
      correctIndex: 0,
      explanation:
        'DNS resolves domain names into IP addresses so clients know where to send packets.',
    },
  },
];

export const SAMPLE_ASSESSMENTS: AssessmentModule[] = [
  {
    id: 'assess-stage-1-html',
    title: 'Stage 1 Checkpoint: HTML Fundamentals & Semantic Structure',
    domainId: 'full-stack-web',
    stageId: 'stage-web-1',
    level: 'Beginner',
    questionCount: 3,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Semantic Landmarks', 'Heading Outline', 'Accessible Forms'],
    questions: [
      {
        id: 'q-html-1',
        question: 'Which HTML element identifies the primary, unique content region of a web page?',
        options: ['<main>', '<div class="wrapper">', '<section>', '<aside>'],
        correctIndex: 0,
        explanation: '`<main>` marks the dominant content of the document body and helps keyboard/screen reader users skip repetitive navigation.',
      },
      {
        id: 'q-html-2',
        question: 'What is the recommended heading hierarchy on an accessible webpage?',
        options: [
          'Start with one <h1> for the page title and nest <h2>, <h3> sequentially without skipping levels',
          'Use <h4> whenever you want smaller font size regardless of outline',
          'Put multiple <h1> elements inside every paragraph',
          'Replace headings with bold <span> elements',
        ],
        correctIndex: 0,
        explanation: 'Screen readers build a navigable document outline from sequential headings; use CSS for visual sizing.',
      },
      {
        id: 'q-html-3',
        question: 'Which attribute on `<img src="diagram.png">` provides a text alternative when images fail to load or are read aloud?',
        options: ['alt', 'title', 'name', 'aria-hidden'],
        correctIndex: 0,
        explanation: 'The `alt` attribute is the standard accessible text alternative for images.',
      },
    ],
  },
  {
    id: 'assess-stage-2-css',
    title: 'Stage 2 Checkpoint: CSS, Flexbox, Grid & Responsive Design',
    domainId: 'full-stack-web',
    stageId: 'stage-web-2',
    level: 'Beginner',
    questionCount: 3,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Box Model', 'Flexbox vs Grid', 'Media Queries'],
    questions: [
      {
        id: 'q-css-1',
        question: 'Which layout tool is specifically built for two-dimensional rows AND columns simultaneously?',
        options: ['CSS Grid', 'CSS Float', 'Inline-block', 'Text-align'],
        correctIndex: 0,
        explanation: 'CSS Grid controls both rows and columns at once, whereas Flexbox aligns along a single primary axis.',
      },
      {
        id: 'q-css-2',
        question: 'In a mobile-first CSS stylesheet, how do you progressively enhance a 1-column layout into 3 columns on desktop?',
        options: [
          'Default to 1 column and add a `@media (min-width: 1024px)` rule with 3 columns',
          'Use fixed `width: 1200px` on `body`',
          'Set `overflow-x: scroll` on every card',
          'Use `@media (max-width: 200px)` only',
        ],
        correctIndex: 0,
        explanation: 'Mobile-first stylesheets define compact single-column defaults first and expand via `min-width` media queries.',
      },
      {
        id: 'q-css-3',
        question: 'Which CSS property controls spacing *inside* a card between its border and its text content?',
        options: ['padding', 'margin', 'outline-offset', 'z-index'],
        correctIndex: 0,
        explanation: '`padding` creates inner space inside the border; `margin` creates outer space between elements.',
      },
    ],
  },
  {
    id: 'assess-stage-3-js',
    title: 'Stage 3 Checkpoint: JavaScript Fundamentals & DOM',
    domainId: 'full-stack-web',
    stageId: 'stage-web-3',
    level: 'Beginner',
    questionCount: 3,
    durationMinutes: 20,
    status: 'not_started',
    topicsCovered: ['Variables & Functions', 'Array Methods', 'DOM Events'],
    questions: [
      {
        id: 'q-js-1',
        question: 'Which array method creates a new array containing only items that satisfy a boolean condition without modifying the original array?',
        options: ['Array.prototype.filter()', 'Array.prototype.push()', 'Array.prototype.splice()', 'Array.prototype.sort()'],
        correctIndex: 0,
        explanation: '`filter()` returns a new array of matching items, leaving the original array untouched.',
      },
      {
        id: 'q-js-2',
        question: 'What does `event.preventDefault()` do inside a form `submit` event listener?',
        options: [
          'Stops the browser’s default full-page reload so JavaScript can validate and handle submission',
          'Clears all input values automatically',
          'Disables keyboard input on the page',
          'Deletes the form element from the DOM',
        ],
        correctIndex: 0,
        explanation: 'Calling `event.preventDefault()` keeps the single-page app from reloading so JS can run validation and async calls.',
      },
      {
        id: 'q-js-3',
        question: 'Why should you check `if (!response.ok)` after `await fetch(url)`?',
        options: [
          'Because `fetch` only rejects on network failure, not on HTTP 404 or 500 error responses',
          'Because `fetch` automatically parses JSON when `response.ok` is false',
          'Because `response.ok` encrypts the HTTP headers',
          'Because `fetch` is synchronous without `response.ok`',
        ],
        correctIndex: 0,
        explanation: 'HTTP 4xx/5xx responses still resolve the `fetch` promise, so checking `response.ok` is essential for error handling.',
      },
    ],
  },
  {
    id: 'assess-stage-4-git',
    title: 'Stage 4 Checkpoint: Git & GitHub Fundamentals',
    domainId: 'full-stack-web',
    stageId: 'stage-web-4',
    level: 'Beginner',
    questionCount: 3,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Staging & Commits', '.gitignore', 'Branches & Pull Requests'],
    questions: [
      {
        id: 'q-git-1',
        question: 'Which file tells Git not to track `node_modules/` or `.env` files containing local secrets?',
        options: ['.gitignore', 'package.json', 'README.md', '.git/HEAD'],
        correctIndex: 0,
        explanation: '`.gitignore` lists file patterns that Git should leave untracked so generated dependencies and secrets stay out of history.',
      },
      {
        id: 'q-git-2',
        question: 'What is the purpose of `git add <file>` before running `git commit`?',
        options: [
          'To place specific file changes into the staging area for the next commit snapshot',
          'To immediately upload the file to GitHub without a commit message',
          'To delete local branch history',
          'To revert the file back to HEAD',
        ],
        correctIndex: 0,
        explanation: '`git add` stages exactly the changes you want included in the upcoming commit.',
      },
      {
        id: 'q-git-3',
        question: 'Why do developers work on feature branches and open Pull Requests on GitHub?',
        options: [
          'To isolate work in progress, review diffs, and run checks before merging into main',
          'Because Git forbids more than one commit on main',
          'To bypass version history tracking',
          'To compile TypeScript directly inside GitHub',
        ],
        correctIndex: 0,
        explanation: 'Feature branches keep `main` stable while Pull Requests enable focused diff review.',
      },
    ],
  },
  {
    id: 'assess-stage-5-react',
    title: 'Stage 5 Checkpoint: React & TypeScript Components',
    domainId: 'full-stack-web',
    stageId: 'stage-web-5',
    level: 'Intermediate',
    questionCount: 3,
    durationMinutes: 20,
    status: 'not_started',
    topicsCovered: ['Components & Props', 'Hooks & Derived State', 'TypeScript Props'],
    questions: [
      {
        id: 'q-react-1',
        question: 'In React, how should you update an array stored in `useState` when marking a topic completed?',
        options: [
          'Return a new array with `.map()` so React detects the state change immutably',
          'Mutate `topics[0].status = "completed"` directly in place',
          'Modify `document.body.innerHTML` manually',
          'Call `window.location.reload()`',
        ],
        correctIndex: 0,
        explanation: 'React compares state references; creating a new array/object triggers a clean re-render.',
      },
      {
        id: 'q-react-2',
        question: 'Why should dashboard completion percentage usually be derived during render instead of stored in separate `useState`?',
        options: [
          'Derived values stay automatically in sync with source data without duplicate state bugs',
          'Because `useState` cannot hold numbers',
          'Because derived values skip TypeScript checks',
          'Because React deletes numeric state on re-render',
        ],
        correctIndex: 0,
        explanation: 'Single-source-of-truth state prevents progress numbers from ever drifting out of sync.',
      },
      {
        id: 'q-react-3',
        question: 'What should `key` be when rendering a list of roadmap topics in JSX?',
        options: [
          'A stable unique identifier like `topic.id`',
          'The random value `Math.random()`',
          'The array index even when items reorder or filter',
          'No key prop is needed',
        ],
        correctIndex: 0,
        explanation: 'Stable IDs help React preserve component identity across reordering and filtering.',
      },
    ],
  },
  {
    id: 'assess-stage-6-backend',
    title: 'Stage 6 Checkpoint: Backend Development & REST APIs',
    domainId: 'full-stack-web',
    stageId: 'stage-web-6',
    level: 'Intermediate',
    questionCount: 3,
    durationMinutes: 20,
    status: 'not_started',
    topicsCovered: ['HTTP Methods', 'Validation', 'Authorization'],
    questions: [
      {
        id: 'q-api-1',
        question: 'Which HTTP status code is most appropriate when an API successfully creates a new database resource?',
        options: ['201 Created', '404 Not Found', '400 Bad Request', '500 Internal Server Error'],
        correctIndex: 0,
        explanation: '`201 Created` indicates the request succeeded and a new resource was created.',
      },
      {
        id: 'q-api-2',
        question: 'Why must backend routes validate incoming JSON payloads even if the React frontend already validates forms?',
        options: [
          'Clients can be bypassed directly via curl or scripts, so the server must enforce data integrity',
          'Because browsers strip all JSON fields automatically',
          'Because TypeScript runs at runtime on HTTP sockets',
          'Because React forms cannot validate strings',
        ],
        correctIndex: 0,
        explanation: 'Client validation improves UX, while server validation enforces real security and data integrity.',
      },
      {
        id: 'q-api-3',
        question: 'What should a backend route return when required input fields fail validation?',
        options: [
          '400 Bad Request with a clear error message',
          '200 OK with empty data',
          '500 with raw database credentials',
          '403 Forbidden for every typo',
        ],
        correctIndex: 0,
        explanation: '400 Bad Request clearly tells the client that the submitted request payload is invalid.',
      },
    ],
  },
  {
    id: 'assess-stage-7-database',
    title: 'Stage 7 Checkpoint: Database Modeling & Integration',
    domainId: 'full-stack-web',
    stageId: 'stage-web-7',
    level: 'Intermediate',
    questionCount: 3,
    durationMinutes: 20,
    status: 'not_started',
    topicsCovered: ['Keys & Joins', 'Scoped Subcollections', 'Security Rules'],
    questions: [
      {
        id: 'q-db-1',
        question: 'In a relational database, what enforces that every `enrollments.student_id` references an existing row in `students`?',
        options: ['A FOREIGN KEY constraint', 'A CSS Grid track', 'A JSON string', 'An HTTP header'],
        correctIndex: 0,
        explanation: 'Foreign key constraints preserve referential integrity between related tables.',
      },
      {
        id: 'q-db-2',
        question: 'In Firestore, why should private student progress be stored under `/users/{uid}/...` with `request.auth.uid == userId` rules?',
        options: [
          'It isolates each student’s data cleanly and lets security rules block cross-user reads/writes',
          'Because Firestore only supports one collection name',
          'To make every student profile publicly readable',
          'To skip authentication entirely',
        ],
        correctIndex: 0,
        explanation: 'UID-scoped paths and `request.auth.uid == userId` rules prevent unauthorized access across accounts.',
      },
      {
        id: 'q-db-3',
        question: 'Why should growing activity logs be stored in a subcollection rather than an unbounded array inside one user document?',
        options: [
          'Documents have a 1 MB size limit and unbounded arrays cause rising read/write costs',
          'Arrays cannot store strings in Firestore',
          'Subcollections bypass all security rules',
          'Subcollections require zero indexes',
        ],
        correctIndex: 0,
        explanation: 'Subcollections scale cleanly without hitting the 1 MB document limit or rewriting huge arrays.',
      },
    ],
  },
  {
    id: 'assess-stage-8-fullstack',
    title: 'Stage 8 Checkpoint: Full-Stack Integration & Deployment',
    domainId: 'full-stack-web',
    stageId: 'stage-web-8',
    level: 'Advanced',
    questionCount: 3,
    durationMinutes: 20,
    status: 'not_started',
    topicsCovered: ['Auth Lifecycle', 'Production Builds', 'Environment Hygiene'],
    questions: [
      {
        id: 'q-fs-1',
        question: 'Why should private Firestore profile reads wait until Firebase Authentication finishes initializing (`onAuthStateChanged` / token ready)?',
        options: [
          'Reading before auth resolves sends an unauthenticated request (`request.auth == null`), failing security rules',
          'Because Firestore deletes documents if read early',
          'Because Vite disables TypeScript during auth',
          'Because `getDoc` only works after `signOut`',
        ],
        correctIndex: 0,
        explanation: 'Waiting for auth readiness ensures the user’s Firebase Auth token is attached before private Firestore queries run.',
      },
      {
        id: 'q-fs-2',
        question: 'Before deploying a TypeScript + Vite full-stack app, which checks confirm there are no compile or type errors?',
        options: [
          '`tsc --noEmit` and `npm run build`',
          'Refreshing only the landing page',
          'Clearing `.gitignore`',
          'Disabling strict TypeScript checks',
        ],
        correctIndex: 0,
        explanation: 'Running type-checking and the production build verifies clean compilation and bundled assets.',
      },
      {
        id: 'q-fs-3',
        question: 'What happens to a signed-in student’s Firestore progress after logout if routes are protected and session state resets cleanly?',
        options: [
          'The browser session clears and protected pages redirect to Login, while Firestore keeps their saved data for next login',
          'All Firestore records are permanently deleted on logout',
          'Other users inherit the logged-out session',
          'The roadmap resets permanently in Firestore',
        ],
        correctIndex: 0,
        explanation: 'Logout clears client session state and access; Firestore data stays safely persisted under the user’s UID.',
      },
    ],
  },
  {
    id: 'assess-sql-basics',
    title: 'Checkpoint 01: Relational Queries & Data Hygiene',
    domainId: 'data-analytics-bi',
    stageId: 'stage-data-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Filtering', 'Aggregations'],
    questions: [
      {
        id: 'q-da-1',
        question: 'Which SQL clause removes duplicate values from a query result column?',
        options: ['SELECT DISTINCT', 'ORDER BY', 'LIMIT', 'INSERT INTO'],
        correctIndex: 0,
        explanation: '`SELECT DISTINCT` returns unique combinations of selected columns.',
      },
      {
        id: 'q-da-2',
        question: 'Which aggregate metric is least distorted by extreme high outliers in student study hours?',
        options: ['Median', 'Mean', 'Maximum', 'Range'],
        correctIndex: 0,
        explanation: 'The median reflects the middle observation and resists skew from extreme outliers.',
      },
    ],
  },
  {
    id: 'assess-ux-a11y',
    title: 'Checkpoint 01: Usability & Accessibility Standards',
    domainId: 'ui-ux-design',
    stageId: 'stage-ux-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Contrast Ratios', 'Keyboard Focus'],
    questions: [
      {
        id: 'q-ux-1',
        question: 'What is the minimum WCAG AA contrast ratio required for normal body text?',
        options: ['4.5 : 1', '1.5 : 1', '2.0 : 1', '10 : 1'],
        correctIndex: 0,
        explanation: 'WCAG AA specifies at least a 4.5:1 contrast ratio for normal-sized text.',
      },
      {
        id: 'q-ux-2',
        question: 'Why must interactive buttons and links have visible focus styles?',
        options: [
          'So keyboard-only users can always see which control currently has focus',
          'To make images load faster',
          'To replace button text labels',
          'To disable mobile touch scrolling',
        ],
        correctIndex: 0,
        explanation: 'Visible focus rings are essential for keyboard navigation and accessibility.',
      },
    ],
  },
  {
    id: 'assess-mobile-1',
    title: 'Checkpoint 01: Mobile Foundations & Cross-Platform UI',
    domainId: 'mobile-app-development',
    stageId: 'stage-mobile-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Kotlin Null Safety', 'Mobile Layouts'],
    questions: [
      {
        id: 'q-mob-1',
        question: 'What is the recommended minimum touch target size for mobile interactive buttons?',
        options: ['At least 44–48dp so fingers can tap accurately', '8px by 8px', '200px wide only', 'Hidden until hovered'],
        correctIndex: 0,
        explanation: 'Touch targets around 44–48dp prevent accidental mis-taps on handheld devices.',
      },
      {
        id: 'q-mob-2',
        question: 'Why do Flutter and React Native help teams build for Android and iOS?',
        options: [
          'They allow sharing application logic and UI components across mobile platforms from one codebase',
          'They require rewriting every screen in assembly language',
          'They disable offline storage on phones',
          'They only work inside desktop browsers',
        ],
        correctIndex: 0,
        explanation: 'Cross-platform frameworks let teams share UI and business logic across Android and iOS.',
      },
    ],
  },
  {
    id: 'assess-qa-1',
    title: 'Checkpoint 01: Manual Testing & QA Automation Basics',
    domainId: 'software-testing-qa',
    stageId: 'stage-qa-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Test Cases', 'API & UI Assertions'],
    questions: [
      {
        id: 'q-qa-1',
        question: 'Which detail makes a bug report immediately actionable for developers?',
        options: [
          'Exact steps to reproduce, expected vs actual results, and environment details',
          'Writing only "This screen is broken"',
          'Skipping screenshots and network status codes',
          'Testing only on one random click without repeating',
        ],
        correctIndex: 0,
        explanation: 'Clear reproduction steps, expected vs actual output, and environment details let engineers isolate bugs fast.',
      },
      {
        id: 'q-qa-2',
        question: 'Why do Playwright and Selenium suites avoid fragile hardcoded `sleep(5000)` waits?',
        options: [
          'Waiting for explicit element readiness/assertions makes tests faster and far less flaky',
          'Because `sleep` compiles TypeScript',
          'Because browsers reject all assertions',
          'Because manual testing cannot test login pages',
        ],
        correctIndex: 0,
        explanation: 'Condition-based waits proceed as soon as the UI is ready instead of failing on slightly slower CI runs.',
      },
    ],
  },
  {
    id: 'assess-aiml-1',
    title: 'Checkpoint 01: ML Data Prep & Evaluation Hygiene',
    domainId: 'ai-machine-learning',
    stageId: 'stage-aiml-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Data Splits', 'Evaluation Metrics'],
    questions: [
      {
        id: 'q-aiml-1',
        question: 'What indicates a machine learning model is overfitting?',
        options: [
          'Very high accuracy on training data paired with noticeably worse accuracy on unseen validation/test data',
          'Equal performance across training and test sets',
          'Using NumPy arrays for matrix math',
          'Cleaning missing values before fitting',
        ],
        correctIndex: 0,
        explanation: 'Overfitting occurs when a model memorizes training noise and fails to generalize to new data.',
      },
      {
        id: 'q-aiml-2',
        question: 'When classes are heavily imbalanced (e.g., 98% negative, 2% positive), why is raw accuracy misleading?',
        options: [
          'A trivial model predicting only the majority class scores 98% accuracy while missing every positive case',
          'Because accuracy cannot be computed on binary labels',
          'Because precision and recall only apply to linear regression',
          'Because training sets cannot contain negative examples',
        ],
        correctIndex: 0,
        explanation: 'Precision, recall, and F1 measure minority-class detection far better than raw accuracy.',
      },
    ],
  },
  {
    id: 'assess-genai-1',
    title: 'Checkpoint 01: LLM Fundamentals & Grounded AI Apps',
    domainId: 'generative-ai',
    stageId: 'stage-genai-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Prompt Design', 'RAG & API Safety'],
    questions: [
      {
        id: 'q-genai-1',
        question: 'In a Generative AI web application, where should the model API key be stored and used?',
        options: [
          'On the backend server via environment variables, never exposed in frontend browser code',
          'Inside a public React component',
          'Inside `index.html` meta tags',
          'Committed directly to GitHub',
        ],
        correctIndex: 0,
        explanation: 'Backend proxy routes keep private API credentials safe from browser inspection and abuse.',
      },
      {
        id: 'q-genai-2',
        question: 'What problem does Retrieval-Augmented Generation (RAG) primarily solve?',
        options: [
          'Grounding model outputs in up-to-date, verified domain documents retrieved at query time',
          'Replacing CSS stylesheets automatically',
          'Deleting database indexes',
          'Turning off HTTPS encryption',
        ],
        correctIndex: 0,
        explanation: 'RAG supplies relevant source documents in context so the model answers from verified material.',
      },
    ],
  },
  {
    id: 'assess-cyber-1',
    title: 'Checkpoint 01: Security Principles & Defensive Hygiene',
    domainId: 'cybersecurity',
    stageId: 'stage-cyber-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Least Privilege', 'OWASP Basics'],
    questions: [
      {
        id: 'q-cyber-1',
        question: 'What does the Principle of Least Privilege state?',
        options: [
          'Every user and service should receive only the minimum permissions needed to perform its task',
          'Every logged-in student should have admin permissions by default',
          'Passwords should be stored in plain text for easy debugging',
          'Firewalls should leave all TCP ports open',
        ],
        correctIndex: 0,
        explanation: 'Least privilege shrinks the blast radius if an account or service is compromised.',
      },
      {
        id: 'q-cyber-2',
        question: 'Before running any vulnerability scanner or security test on a system, what is mandatory?',
        options: [
          'Explicit written authorization and clear scope boundaries (such as an approved lab)',
          'Scanning random public websites without permission',
          'Disabling audit logging first',
          'Sharing user credentials publicly',
        ],
        correctIndex: 0,
        explanation: 'Ethical security testing strictly requires explicit authorization and defined scope.',
      },
    ],
  },
  {
    id: 'assess-cloud-1',
    title: 'Checkpoint 01: Cloud Architecture, Docker & CI/CD',
    domainId: 'cloud-devops',
    stageId: 'stage-cloud-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['Linux & Containers', 'CI/CD Pipelines'],
    questions: [
      {
        id: 'q-cloud-1',
        question: 'What is the main role of a Continuous Integration (CI) pipeline?',
        options: [
          'Automatically run builds, linting, and tests whenever code is pushed or a pull request opens',
          'Manually FTP files to production without checking errors',
          'Turn off version control branches',
          'Store secrets inside Docker image layers permanently',
        ],
        correctIndex: 0,
        explanation: 'CI catches broken builds and failing tests automatically before changes merge.',
      },
      {
        id: 'q-cloud-2',
        question: 'Which command checks files inside a running Linux server directory including hidden dotfiles like `.env`?',
        options: ['ls -la', 'mkdir -p', 'rm -rf', 'chmod 777'],
        correctIndex: 0,
        explanation: '`ls -la` lists all files including hidden entries along with permissions and ownership.',
      },
    ],
  },
  {
    id: 'assess-net-1',
    title: 'Checkpoint 01: Networking & Infrastructure Diagnostics',
    domainId: 'networking-infrastructure',
    stageId: 'stage-net-1',
    level: 'Beginner',
    questionCount: 2,
    durationMinutes: 15,
    status: 'not_started',
    topicsCovered: ['TCP/IP & Ports', 'DNS & Routing'],
    questions: [
      {
        id: 'q-net-1',
        question: 'Which device connects different IP subnets and forwards packets toward remote networks?',
        options: ['Router', 'Ethernet hub', 'HDMI splitter', 'CSS compiler'],
        correctIndex: 0,
        explanation: 'Routers operate at Layer 3 (Network) to forward IP packets across different subnets.',
      },
      {
        id: 'q-net-2',
        question: 'Which standard TCP port is used by HTTPS encrypted web traffic by default?',
        options: ['443', '22', '53', '3306'],
        correctIndex: 0,
        explanation: 'HTTPS uses port 443 (while SSH uses 22, DNS uses 53, and MySQL defaults to 3306).',
      },
    ],
  },
];

export const SAMPLE_GUIDED_PROJECTS: GuidedProject[] = [
  {
    id: 'proj-study-planner',
    title: 'Personal Full-Stack Study Planner',
    domainId: 'full-stack-web',
    level: 'Beginner',
    estimatedHours: 8,
    status: 'not_started',
    learningOutcome:
      'Apply HTML semantics, responsive CSS Grid, JavaScript DOM/React components, and persistence milestones step by step.',
    skillsPracticed: ['Semantic HTML', 'CSS Grid & Flexbox', 'React Components', 'Database Sync'],
    milestones: [
      { id: 'm1', label: 'Build semantic HTML layout & accessible task form', completed: false },
      { id: 'm2', label: 'Style responsive schedule grid with Flexbox & CSS Grid', completed: false },
      { id: 'm3', label: 'Add interactive React state & status filters', completed: false },
      { id: 'm4', label: 'Persist completed tasks and verify mobile responsiveness', completed: false },
    ],
  },
  {
    id: 'proj-campus-library-sql',
    title: 'Campus Library Borrowing Analysis',
    domainId: 'data-analytics-bi',
    level: 'Beginner',
    estimatedHours: 6,
    status: 'not_started',
    learningOutcome:
      'Explore relational joins, cohort grouping, and clean summary tables using a sample dataset.',
    skillsPracticed: ['SQL Joins', 'Aggregations', 'Summary Tables'],
    milestones: [
      { id: 'm1', label: 'Inspect table schemas & foreign keys', completed: false },
      { id: 'm2', label: 'Write monthly circulation summary queries', completed: false },
      { id: 'm3', label: 'Document findings in a structured brief', completed: false },
    ],
  },
  {
    id: 'proj-design-audit',
    title: 'University Portal Accessibility Audit',
    domainId: 'ui-ux-design',
    level: 'Beginner',
    estimatedHours: 5,
    status: 'not_started',
    learningOutcome:
      'Conduct a heuristic and WCAG contrast review of an existing student registration workflow.',
    skillsPracticed: ['Heuristic Evaluation', 'Contrast Auditing', 'Wireframe Revision'],
    milestones: [
      { id: 'm1', label: 'Document current registration flow', completed: false },
      { id: 'm2', label: 'Log contrast and label findings', completed: false },
      { id: 'm3', label: 'Redesign key steps with clean hierarchy', completed: false },
    ],
  },
];

export const SAMPLE_PROJECT_IDEAS: ProjectIdea[] = [
  {
    id: 'idea-web-semantic-portfolio',
    title: 'Semantic Student Study Notebook',
    domainId: 'full-stack-web',
    difficulty: 'Beginner',
    skillsRequired: ['Semantic HTML5', 'CSS Box Model', 'Accessible Forms'],
    description:
      'Build a multi-section personal study page with semantic landmarks, structured headings, and an accessible weekly reflection form.',
    estimatedHours: 4,
  },
  {
    id: 'idea-web-responsive-planner',
    title: 'Responsive Weekly Study Timetable',
    domainId: 'full-stack-web',
    difficulty: 'Beginner',
    skillsRequired: ['CSS Flexbox', 'CSS Grid', 'Responsive Breakpoints'],
    description:
      'Design a mobile-first weekly timetable layout that adapts smoothly between single-column mobile cards and a multi-column desktop grid.',
    estimatedHours: 5,
  },
  {
    id: 'idea-web-flashcard-dom',
    title: 'Interactive Topic Flashcard Deck',
    domainId: 'full-stack-web',
    difficulty: 'Beginner',
    skillsRequired: ['JavaScript DOM', 'Event Listeners', 'Git & GitHub'],
    description:
      'Create a browser-based concept flashcard deck where students filter topics, flip cards, and track daily revision rounds cleanly.',
    estimatedHours: 6,
  },
  {
    id: 'idea-web-react-tracker',
    title: 'Component-Based Course Syllabus Explorer',
    domainId: 'full-stack-web',
    difficulty: 'Intermediate',
    skillsRequired: ['React Components', 'TypeScript', 'Derived State'],
    description:
      'Organize syllabus modules into reusable React components with level filtering, search, and clean TypeScript interfaces.',
    estimatedHours: 8,
  },
  {
    id: 'idea-web-fullstack-notes',
    title: 'Authenticated Study Notes API & Web App',
    domainId: 'full-stack-web',
    difficulty: 'Advanced',
    skillsRequired: ['REST APIs', 'Database Schemas', 'Authentication'],
    description:
      'Connect a React frontend to validated backend endpoints and a database so learners can store personal study notes privately.',
    estimatedHours: 12,
  },
  {
    id: 'idea-data-library-sql',
    title: 'Campus Library Circulation Analysis',
    domainId: 'data-analytics',
    difficulty: 'Beginner',
    skillsRequired: ['SQL SELECT', 'GROUP BY', 'Data Hygiene'],
    description:
      'Clean sample borrowing logs and write aggregate SQL queries to summarize book demand across academic departments.',
    estimatedHours: 5,
  },
  {
    id: 'idea-data-study-habits',
    title: 'Student Study Hours Summary Report',
    domainId: 'data-analytics',
    difficulty: 'Beginner',
    skillsRequired: ['Descriptive Statistics', 'Spreadsheets', 'Chart Selection'],
    description:
      'Compare weekly study durations using medians, quartiles, and clear bar charts without misleading axis scales.',
    estimatedHours: 4,
  },
  {
    id: 'idea-data-pandas-cohort',
    title: 'Course Completion Funnel Workbook',
    domainId: 'data-analytics',
    difficulty: 'Intermediate',
    skillsRequired: ['Python & Pandas', 'Table Joins', 'Visual Encoding'],
    description:
      'Merge module completion CSV exports in Pandas to pinpoint where learners spend the most study time.',
    estimatedHours: 7,
  },
  {
    id: 'idea-ux-registration-audit',
    title: 'Student Portal Accessibility Audit',
    domainId: 'product-ux-design',
    difficulty: 'Beginner',
    skillsRequired: ['WCAG Contrast', 'Form Labels', 'Task Flows'],
    description:
      'Review an existing multi-step signup flow for keyboard navigation, clear error copy, and readable color contrast.',
    estimatedHours: 4,
  },
  {
    id: 'idea-ux-syllabus-wireframe',
    title: 'Mobile-First Learning Roadmap Wireframes',
    domainId: 'product-ux-design',
    difficulty: 'Beginner',
    skillsRequired: ['Information Architecture', 'Wireframing', 'Visual Hierarchy'],
    description:
      'Sketch and structure a calm mobile layout for browsing multi-stage curriculum modules without badge clutter.',
    estimatedHours: 5,
  },
  {
    id: 'idea-ux-design-tokens',
    title: 'Educational Typography & Spacing System',
    domainId: 'product-ux-design',
    difficulty: 'Intermediate',
    skillsRequired: ['Design Systems', 'Type Scale', 'Component States'],
    description:
      'Define a reusable color, spacing, and button state specification tailored for distraction-free study apps.',
    estimatedHours: 6,
  },
  {
    id: 'idea-cloud-linux-dotfiles',
    title: 'Linux CLI Study Environment Script',
    domainId: 'cloud-devops-basics',
    difficulty: 'Beginner',
    skillsRequired: ['Linux Shell', 'File Permissions', 'Git Workflows'],
    description:
      'Document and organize repeatable shell commands for setting up local coding folders, aliases, and clean Git configs.',
    estimatedHours: 4,
  },
  {
    id: 'idea-cloud-http-inspector',
    title: 'HTTP Status & Header Diagnostic Guide',
    domainId: 'cloud-devops-basics',
    difficulty: 'Beginner',
    skillsRequired: ['HTTP Networking', 'curl CLI', 'Status Codes'],
    description:
      'Build a structured reference project demonstrating how client requests, headers, and status codes behave across endpoints.',
    estimatedHours: 5,
  },
  {
    id: 'idea-cloud-container-static',
    title: 'Containerized Static Web Build Pipeline',
    domainId: 'cloud-devops-basics',
    difficulty: 'Intermediate',
    skillsRequired: ['Containers', 'Environment Config', 'CI Checks'],
    description:
      'Package a static web app cleanly with build verification steps and environment variable separation.',
    estimatedHours: 7,
  },
  {
    id: 'idea-biz-campus-workflow',
    title: 'Campus Club Event Process Map',
    domainId: 'business-systems',
    difficulty: 'Beginner',
    skillsRequired: ['Process Mapping', 'Requirement Specs', 'Stakeholder Writing'],
    description:
      'Map end-to-end steps from event proposal to post-event feedback using structured requirement checklists.',
    estimatedHours: 4,
  },
  {
    id: 'idea-biz-kpi-tree',
    title: 'Learning Engagement Metric Tree',
    domainId: 'business-systems',
    difficulty: 'Beginner',
    skillsRequired: ['KPI Trees', 'SQL Basics', 'Structured Framing'],
    description:
      'Break down weekly learning consistency into clear, measurable leading indicators for a student study app.',
    estimatedHours: 5,
  },
  {
    id: 'idea-biz-prd-brief',
    title: 'Feature Specification Brief: Study Reminders',
    domainId: 'business-systems',
    difficulty: 'Intermediate',
    skillsRequired: ['Product Requirements', 'Edge-Case Framing', 'Success Metrics'],
    description:
      'Author a concise product specification covering user goals, non-goals, edge cases, and verification criteria.',
    estimatedHours: 6,
  },
  {
    id: 'idea-iot-led-timing',
    title: 'State-Machine LED Study Timer Prototype',
    domainId: 'embedded-iot',
    difficulty: 'Beginner',
    skillsRequired: ['C Fundamentals', 'Digital Logic', 'Timer Interrupts'],
    description:
      'Write clean C state-machine logic to drive a physical 25-minute focus / 5-minute break LED study indicator.',
    estimatedHours: 5,
  },
  {
    id: 'idea-iot-serial-logger',
    title: 'Serial Temperature Sensor Calibration Log',
    domainId: 'embedded-iot',
    difficulty: 'Beginner',
    skillsRequired: ['Serial UART', 'Sensor Calibration', 'Data Formatting'],
    description:
      'Read raw sensor samples over serial output, apply offset calibration, and log clean timestamped readings.',
    estimatedHours: 6,
  },
  {
    id: 'idea-iot-i2c-display',
    title: 'I2C Display Desk Environmental Monitor',
    domainId: 'embedded-iot',
    difficulty: 'Intermediate',
    skillsRequired: ['I2C Protocol', 'Circuit Debugging', 'Low-Power Loops'],
    description:
      'Interface an I2C sensor and compact screen to display ambient room conditions during study sessions.',
    estimatedHours: 8,
  },
];

export const SAMPLE_TODAY_PLAN: TodayPlanItem[] = [
  {
    id: 'plan-topic-web-t1',
    title: 'Computer and Internet Fundamentals',
    type: 'Concept Study',
    durationMinutes: 45,
    status: 'not_started',
    targetRoute: '/roadmap',
    topicId: 'web-t1',
    stageLabel: 'Stage 1: Computer and Web Fundamentals',
  },
  {
    id: 'plan-topic-web-t2',
    title: 'Introduction to Web Development',
    type: 'Concept Study',
    durationMinutes: 45,
    status: 'not_started',
    targetRoute: '/roadmap',
    topicId: 'web-t2',
    stageLabel: 'Stage 1: Computer and Web Fundamentals',
  },
];

export const SAMPLE_WEEKLY_GOALS: WeeklyGoal[] = [
  {
    id: 'wg-topics',
    title: 'Roadmap Topics Completed',
    currentValue: 0,
    targetValue: 4,
    unit: 'topics',
  },
];

export const SAMPLE_RECENT_ACTIVITIES: LearningActivity[] = [];

export const SAMPLE_ADMIN_SUMMARIES: AdminDomainSummary[] = SAMPLE_CAREER_DOMAINS.map(
  (domain, idx) => ({
    id: `adm-${idx + 1}`,
    domainTitle: domain.title,
    category: domain.category,
    roadmapStages: ALL_SKILL_ROADMAP_STAGES.filter((s) => s.domainId === domain.id).length,
    practiceSets: SAMPLE_PRACTICE_CHALLENGES.filter((p) => p.domainId === domain.id).length,
    guidedProjects: SAMPLE_GUIDED_PROJECTS.filter((g) => g.domainId === domain.id).length,
    reviewStatus: 'Published' as const,
    lastUpdated: 'Dec 2026',
  })
);
