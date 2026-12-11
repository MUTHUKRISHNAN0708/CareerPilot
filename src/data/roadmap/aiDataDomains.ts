import { RoadmapStage } from '../../types/careerpilot';
import { buildSkillStage } from './roadmapBuilder';

export const AI_DATA_ROADMAP_STAGES: RoadmapStage[] = [
  // =========================================================================
  // 4. ARTIFICIAL INTELLIGENCE & MACHINE LEARNING (10 Stages, 18 Topics)
  // =========================================================================
  buildSkillStage({
    id: 'aiml-stage-1',
    domainId: 'ai-machine-learning',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Introduction to AI',
    objective:
      'Start from zero prior knowledge to understand artificial intelligence, machine learning types, and how AI systems are developed.',
    modules: [
      {
        id: 'aiml-m1',
        title: 'Stage 1: Introduction to AI',
        description: 'Understand artificial intelligence, machine learning types, and real-world applications.',
        topics: [
          {
            id: 'aiml-t1',
            title: 'Artificial Intelligence Fundamentals',
            summary:
              'Understand artificial intelligence, its major branches and how machine learning systems work.',
            subtopics: [
              'What is Artificial Intelligence?',
              'History and applications of AI',
              'AI vs Machine Learning vs Deep Learning',
              'Types of machine learning',
              'Supervised learning',
              'Unsupervised learning',
              'Reinforcement learning',
              'AI development workflow',
              'Real-world AI applications',
              'Limitations of AI',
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
    id: 'aiml-stage-2',
    domainId: 'ai-machine-learning',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Python Programming',
    objective:
      'Learn Python programming from scratch so you can manipulate data, build modular scripts, and solve machine learning problems.',
    modules: [
      {
        id: 'aiml-m2',
        title: 'Stage 2: Python Programming',
        description: 'Build strong Python programming foundations for data and machine learning.',
        topics: [
          {
            id: 'aiml-t2',
            title: 'Python Programming Fundamentals',
            summary:
              'Build the programming foundation required to work with data and machine learning algorithms.',
            subtopics: [
              'Introduction to Python',
              'Variables and data types',
              'Operators',
              'Conditional statements',
              'Loops',
              'Functions',
              'Lists, tuples, sets and dictionaries',
              'String handling',
              'File handling',
              'Exception handling',
              'Modules and packages',
              'Object-oriented programming fundamentals',
              'Problem-solving with Python',
            ],
            prerequisites: ['Artificial Intelligence Fundamentals'],
            estimatedHours: 6,
            suggestedTimeLabel: '6 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-3',
    domainId: 'ai-machine-learning',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Mathematics and Statistics',
    objective:
      'Build the core algebra, linear algebra, calculus, statistics, and probability intuition behind machine learning algorithms.',
    modules: [
      {
        id: 'aiml-m3',
        title: 'Stage 3: Mathematics and Statistics',
        description: 'Master essential math, probability, and statistics for machine learning.',
        topics: [
          {
            id: 'aiml-t3',
            title: 'Mathematics for Machine Learning',
            summary:
              'Learn the mathematical concepts used to understand machine learning algorithms.',
            subtopics: [
              'Basic algebra',
              'Equations and inequalities',
              'Functions and graphs',
              'Coordinate systems',
              'Vectors',
              'Matrices',
              'Matrix operations',
              'Linear algebra fundamentals',
              'Derivatives and differentiation concepts',
              'Partial derivatives and gradients',
              'Introduction to optimization',
            ],
            prerequisites: ['Python Programming Fundamentals'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
          {
            id: 'aiml-t4',
            title: 'Statistics and Probability',
            summary:
              'Understand how data is measured, interpreted and used to make predictions.',
            subtopics: [
              'Descriptive and inferential statistics',
              'Mean, median and mode',
              'Range, variance and standard deviation',
              'Probability fundamentals',
              'Conditional probability',
              'Probability distributions',
              'Sampling',
              'Correlation',
              'Covariance',
              'Statistical interpretation',
              'Introduction to hypothesis testing',
            ],
            prerequisites: ['Mathematics for Machine Learning'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-4',
    domainId: 'ai-machine-learning',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: Data Handling and Visualization',
    objective:
      'Load, clean, transform, and visually explore structured datasets using NumPy, Pandas, Matplotlib, and Seaborn.',
    modules: [
      {
        id: 'aiml-m4',
        title: 'Stage 4: Data Handling and Visualization',
        description: 'Handle tabular datasets with NumPy/Pandas and uncover insights with EDA.',
        topics: [
          {
            id: 'aiml-t5',
            title: 'NumPy and Pandas',
            summary:
              'Learn to load, organize, clean and manipulate datasets using Python libraries.',
            subtopics: [
              'Introduction to NumPy',
              'Arrays and array operations',
              'Indexing and slicing',
              'Introduction to Pandas',
              'Series and DataFrames',
              'Reading CSV and Excel files',
              'Selecting and filtering data',
              'Sorting and grouping',
              'Handling missing values',
              'Removing duplicate data',
              'Basic data transformation',
            ],
            prerequisites: ['Statistics and Probability'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
          {
            id: 'aiml-t6',
            title: 'Data Visualization and Exploratory Data Analysis',
            summary:
              'Learn to visualize datasets, identify patterns and understand data before model development.',
            subtopics: [
              'Why data visualization is important',
              'Matplotlib fundamentals',
              'Seaborn fundamentals',
              'Bar charts and line charts',
              'Histograms',
              'Scatter plots',
              'Box plots',
              'Understanding distributions',
              'Detecting patterns and outliers',
              'Exploratory Data Analysis (EDA)',
              'Interpreting data insights',
            ],
            prerequisites: ['NumPy and Pandas'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-5',
    domainId: 'ai-machine-learning',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: Data Preparation and Machine Learning',
    objective:
      'Clean and transform raw datasets safely without data leakage and understand core machine learning training and evaluation principles.',
    modules: [
      {
        id: 'aiml-m5',
        title: 'Stage 5: Data Preparation and Machine Learning',
        description: 'Master data preprocessing and core machine learning concepts.',
        topics: [
          {
            id: 'aiml-t7',
            title: 'Data Preprocessing',
            summary:
              'Prepare raw datasets for machine learning by cleaning and transforming their data.',
            subtopics: [
              'Understanding raw datasets',
              'Data cleaning',
              'Handling missing values',
              'Handling duplicate records',
              'Encoding categorical variables',
              'Feature scaling',
              'Normalization and standardization',
              'Handling outliers',
              'Train-test splitting',
              'Data leakage and how to prevent it using pipelines',
              'Preparing data for machine learning',
            ],
            prerequisites: ['Data Visualization and Exploratory Data Analysis'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'aiml-t8',
            title: 'Machine Learning Fundamentals',
            summary:
              'Understand how machine learning models learn from data and how their performance is evaluated.',
            subtopics: [
              'What is machine learning?',
              'Features and target variables',
              'Training and testing datasets',
              'Training, validation and testing',
              'Model fitting and prediction',
              'Overfitting and underfitting',
              'Bias and variance',
              'Model evaluation',
              'Generalization',
              'Selecting an appropriate algorithm',
            ],
            prerequisites: ['Data Preprocessing'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-6',
    domainId: 'ai-machine-learning',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: Supervised Learning',
    objective:
      'Train and evaluate supervised regression and classification algorithms to predict numerical values and categories.',
    modules: [
      {
        id: 'aiml-m6',
        title: 'Stage 6: Supervised Learning',
        description: 'Build and evaluate regression and classification models.',
        topics: [
          {
            id: 'aiml-t9',
            title: 'Regression Algorithms',
            summary:
              'Learn regression algorithms used to predict continuous numerical values.',
            subtopics: [
              'Introduction to regression',
              'Linear regression',
              'Multiple linear regression',
              'Polynomial regression',
              'Training regression models',
              'Prediction and interpretation',
              'Mean Absolute Error (MAE)',
              'Mean Squared Error (MSE)',
              'Root Mean Squared Error (RMSE)',
              'R-squared',
              'Regression model evaluation',
            ],
            prerequisites: ['Machine Learning Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'aiml-t10',
            title: 'Classification Algorithms',
            summary:
              'Learn classification algorithms used to predict categories and evaluate classification performance.',
            subtopics: [
              'Introduction to classification',
              'Logistic regression',
              'Decision trees',
              'Random forest',
              'K-Nearest Neighbors (KNN)',
              'Support Vector Machines (SVM)',
              'Classification model training',
              'Confusion matrix',
              'Accuracy',
              'Precision and recall',
              'F1-score',
              'ROC and AUC fundamentals',
            ],
            prerequisites: ['Regression Algorithms'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-7',
    domainId: 'ai-machine-learning',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Unsupervised Learning and Model Improvement',
    objective:
      'Discover hidden patterns with clustering and dimensionality reduction and systematically improve models via feature engineering and tuning.',
    modules: [
      {
        id: 'aiml-m7',
        title: 'Stage 7: Unsupervised Learning and Model Improvement',
        description: 'Master clustering, PCA, feature engineering, and hyperparameter optimization.',
        topics: [
          {
            id: 'aiml-t11',
            title: 'Clustering and Dimensionality Reduction',
            summary:
              'Understand how to discover patterns and groups in datasets without predefined target labels.',
            subtopics: [
              'Introduction to unsupervised learning',
              'Clustering fundamentals',
              'K-Means clustering',
              'Hierarchical clustering',
              'DBSCAN',
              'Cluster evaluation',
              'Principal Component Analysis (PCA)',
              'Dimensionality reduction',
              'Applications of clustering',
            ],
            prerequisites: ['Classification Algorithms'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'aiml-t12',
            title: 'Feature Engineering and Model Optimization',
            summary:
              'Learn to improve machine learning models through better features and parameter selection.',
            subtopics: [
              'Feature engineering fundamentals',
              'Feature selection',
              'Feature extraction',
              'Handling imbalanced datasets and appropriate metrics (PR-AUC, F1, recall)',
              'Cross-validation',
              'Hyperparameter tuning',
              'Grid search',
              'Randomized search',
              'Model comparison',
              'Improving model performance',
            ],
            prerequisites: ['Clustering and Dimensionality Reduction'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-8',
    domainId: 'ai-machine-learning',
    level: 'Advanced',
    orderIndex: 8,
    title: 'Stage 8: Advanced Machine Learning',
    objective:
      'Combine strong ensemble models like XGBoost and LightGBM and interpret model decisions using explainable and responsible AI methods.',
    modules: [
      {
        id: 'aiml-m8',
        title: 'Stage 8: Advanced Machine Learning',
        description: 'Master ensemble learning and explainable AI techniques.',
        topics: [
          {
            id: 'aiml-t13',
            title: 'Ensemble Learning',
            summary:
              'Understand how combining multiple models can improve prediction performance.',
            subtopics: [
              'Introduction to ensemble learning',
              'Bagging',
              'Boosting',
              'Random Forest',
              'Gradient Boosting',
              'AdaBoost',
              'XGBoost',
              'LightGBM',
              'Model stacking fundamentals',
              'Comparing ensemble algorithms',
            ],
            prerequisites: ['Feature Engineering and Model Optimization'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'aiml-t14',
            title: 'Explainable AI',
            summary:
              'Learn how to understand and explain the predictions made by machine learning models.',
            subtopics: [
              'Why model explainability matters',
              'Model interpretability',
              'Feature importance',
              'SHAP fundamentals',
              'LIME fundamentals',
              'Local and global explanations',
              'Explaining model predictions',
              'Model limitations and bias',
              'AI fairness and data privacy fundamentals',
              'Responsible AI principles',
            ],
            prerequisites: ['Ensemble Learning'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-9',
    domainId: 'ai-machine-learning',
    level: 'Advanced',
    orderIndex: 9,
    title: 'Stage 9: Deep Learning and AI Specializations',
    objective:
      'Understand neural network training and explore major AI specializations including Natural Language Processing, Computer Vision, and time-series.',
    modules: [
      {
        id: 'aiml-m9',
        title: 'Stage 9: Deep Learning and AI Specializations',
        description: 'Learn neural networks, backpropagation, NLP, Computer Vision, and time-series.',
        topics: [
          {
            id: 'aiml-t15',
            title: 'Neural Networks and Deep Learning',
            summary:
              'Understand the fundamentals of neural networks and how deep learning models are trained.',
            subtopics: [
              'Introduction to deep learning',
              'Artificial neurons',
              'Neural network architecture',
              'Input, hidden and output layers',
              'Activation functions',
              'Forward propagation',
              'Backpropagation',
              'Loss functions',
              'Optimizers',
              'Training neural networks',
              'Overfitting and regularization',
            ],
            prerequisites: ['Explainable AI'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
          {
            id: 'aiml-t16',
            title: 'AI Specializations',
            summary:
              'Explore major AI specializations and their practical applications.',
            subtopics: [
              'Introduction to Natural Language Processing (NLP)',
              'Text preprocessing',
              'Tokenization and text representation',
              'Text classification',
              'Introduction to Computer Vision',
              'Image preprocessing',
              'Image classification',
              'Convolutional Neural Networks (CNNs)',
              'Time-series analysis fundamentals',
              'Practical applications of AI specializations',
            ],
            prerequisites: ['Neural Networks and Deep Learning'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'aiml-stage-10',
    domainId: 'ai-machine-learning',
    level: 'Advanced',
    orderIndex: 10,
    title: 'Stage 10: Model Deployment and MLOps',
    objective:
      'Serve trained ML models behind production prediction APIs and monitor versions, drift, and reliability in live systems.',
    modules: [
      {
        id: 'aiml-m10',
        title: 'Stage 10: Model Deployment and MLOps',
        description: 'Deploy models with Flask/FastAPI and maintain production ML systems with MLOps.',
        topics: [
          {
            id: 'aiml-t17',
            title: 'Machine Learning Model Deployment',
            summary:
              'Learn how to make trained machine learning models accessible through applications and APIs.',
            subtopics: [
              'Saving trained models',
              'Model serialization',
              'Pickle and joblib fundamentals',
              'Building prediction APIs',
              'Flask fundamentals',
              'FastAPI fundamentals',
              'Integrating models into applications',
              'Testing prediction endpoints',
              'Model deployment fundamentals',
              'Handling prediction requests',
            ],
            prerequisites: ['AI Specializations'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'aiml-t18',
            title: 'MLOps and Production Machine Learning',
            summary:
              'Understand how machine learning models are maintained and monitored after deployment.',
            subtopics: [
              'Introduction to MLOps',
              'Model versioning',
              'Dataset versioning',
              'Experiment tracking',
              'Reproducible ML experiments and pipelines',
              'Model monitoring',
              'Data drift and concept drift',
              'Model performance monitoring',
              'Model retraining',
              'Deployment lifecycle',
              'Production reliability',
              'Responsible model maintenance',
            ],
            prerequisites: ['Machine Learning Model Deployment'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 5. GENERATIVE AI & AI APPLICATION DEVELOPMENT
  // =========================================================================
  buildSkillStage({
    id: 'genai-stage-1',
    domainId: 'generative-ai',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Introduction to Artificial Intelligence and Generative AI',
    objective:
      'Understand what artificial intelligence and generative AI are, how they differ, and where they are used.',
    modules: [
      {
        id: 'genai-m1',
        title: 'Stage 1: Introduction to Artificial Intelligence and Generative AI',
        description:
          'Understand AI, Machine Learning, Deep Learning, Generative AI, LLMs, and AI limitations.',
        topics: [
          {
            id: 'genai-t1',
            title: 'AI and Generative AI Fundamentals',
            summary:
              'Understand what artificial intelligence and generative AI are, how they differ, and where they are used.',
            subtopics: [
              'What is Artificial Intelligence?',
              'Types and applications of AI.',
              'What is Machine Learning?',
              'What is Deep Learning?',
              'What is Generative AI?',
              'Generative AI vs traditional AI.',
              'Introduction to Large Language Models (LLMs).',
              'Everyday applications of generative AI.',
              'Limitations of AI and hallucinations.',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-2',
    domainId: 'generative-ai',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Prompt Engineering',
    objective:
      'Learn how to communicate effectively with AI models by writing clear and structured instructions.',
    modules: [
      {
        id: 'genai-m2',
        title: 'Stage 2: Prompt Engineering',
        description:
          'Write clear prompts with context, examples, roles, and structured output formatting.',
        topics: [
          {
            id: 'genai-t2',
            title: 'Prompt Engineering Fundamentals',
            summary:
              'Learn how to communicate effectively with AI models by writing clear and structured instructions.',
            subtopics: [
              'What is a prompt?',
              'Writing clear and specific prompts.',
              'Giving context and instructions.',
              'Using examples in prompts.',
              'Zero-shot and few-shot prompting.',
              'Role-based prompting.',
              'Structured output prompting.',
              'Improving and refining prompts.',
            ],
            prerequisites: ['AI and Generative AI Fundamentals'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-3',
    domainId: 'generative-ai',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Programming Fundamentals for AI Applications',
    objective:
      'Learn the programming basics needed to build applications that communicate with AI models.',
    modules: [
      {
        id: 'genai-m3',
        title: 'Stage 3: Programming Fundamentals for AI Applications',
        description:
          'Build foundational Python or JavaScript programming, JSON, and file-handling skills.',
        topics: [
          {
            id: 'genai-t3',
            title: 'Python or JavaScript Programming for AI',
            summary:
              'Learn the programming basics needed to build applications that communicate with AI models.',
            subtopics: [
              'Variables and data types.',
              'Operators and conditional statements.',
              'Loops and functions.',
              'Lists, dictionaries, arrays, and objects.',
              'Modules and packages.',
              'Exception handling.',
              'JSON data handling.',
              'Basic file handling.',
            ],
            prerequisites: ['Prompt Engineering Fundamentals'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-4',
    domainId: 'generative-ai',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: Web and API Fundamentals',
    objective:
      'Understand how applications communicate with external AI services through APIs.',
    modules: [
      {
        id: 'genai-m4',
        title: 'Stage 4: Web and API Fundamentals',
        description:
          'Learn HTTP, REST APIs, JSON requests/responses, status codes, and environment variables.',
        topics: [
          {
            id: 'genai-t4',
            title: 'APIs and Web Application Fundamentals',
            summary:
              'Understand how applications communicate with external AI services through APIs.',
            subtopics: [
              'Client and server concepts.',
              'HTTP and HTTPS basics.',
              'Request and response.',
              'REST API fundamentals.',
              'JSON request and response formats.',
              'API endpoints and methods.',
              'API keys and environment variables.',
              'HTTP status codes and API errors.',
              'Basic frontend and backend communication.',
            ],
            prerequisites: ['Python or JavaScript Programming for AI'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-5',
    domainId: 'generative-ai',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: Working with Large Language Models',
    objective:
      'Learn how to connect applications to LLM providers and send prompts to AI models.',
    modules: [
      {
        id: 'genai-m5',
        title: 'Stage 5: Working with Large Language Models',
        description:
          'Connect apps to LLM APIs, configure parameters, and manage tokens, rate limits, and errors.',
        topics: [
          {
            id: 'genai-t5',
            title: 'Large Language Model APIs',
            summary:
              'Learn how to connect applications to LLM providers and send prompts to AI models.',
            subtopics: [
              'How LLM APIs work.',
              'Connecting to an LLM provider.',
              'Sending prompts and receiving responses.',
              'System, developer, and user instructions.',
              'Tokens and context windows.',
              'Temperature and model parameters.',
              'Handling API responses and errors.',
              'API rate limits and usage costs.',
            ],
            prerequisites: ['APIs and Web Application Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-6',
    domainId: 'generative-ai',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: Advanced Prompt Design and Structured Responses',
    objective:
      'Build reliable prompts that produce consistent, structured, and useful AI responses.',
    modules: [
      {
        id: 'genai-m6',
        title: 'Stage 6: Advanced Prompt Design and Structured Responses',
        description:
          'Design templates, multi-turn context management, JSON/schema outputs, and prompt chains.',
        topics: [
          {
            id: 'genai-t6',
            title: 'Advanced Prompt Engineering',
            summary:
              'Build reliable prompts that produce consistent, structured, and useful AI responses.',
            subtopics: [
              'Advanced prompt structures.',
              'Multi-turn conversations.',
              'Context management.',
              'Prompt templates.',
              'Output formatting.',
              'JSON and schema-based responses.',
              'Prompt chaining.',
              'Testing and improving prompts.',
            ],
            prerequisites: ['Large Language Model APIs'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-7',
    domainId: 'generative-ai',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Embeddings and Semantic Search',
    objective:
      'Understand how AI applications convert information into numerical representations and search by meaning.',
    modules: [
      {
        id: 'genai-m7',
        title: 'Stage 7: Embeddings and Semantic Search',
        description:
          'Learn embeddings, cosine similarity, document chunking, and vector database retrieval.',
        topics: [
          {
            id: 'genai-t7',
            title: 'Embeddings and Vector Databases',
            summary:
              'Understand how AI applications convert information into numerical representations and search by meaning.',
            subtopics: [
              'What are embeddings?',
              'Text embeddings.',
              'Vector similarity.',
              'Semantic search.',
              'Cosine similarity fundamentals.',
              'Vector database concepts.',
              'Chunking documents.',
              'Storing and retrieving embeddings.',
            ],
            prerequisites: ['Advanced Prompt Engineering'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-8',
    domainId: 'generative-ai',
    level: 'Intermediate',
    orderIndex: 8,
    title: 'Stage 8: Retrieval-Augmented Generation',
    objective:
      'Learn how AI applications retrieve relevant information from external documents before generating answers.',
    modules: [
      {
        id: 'genai-m8',
        title: 'Stage 8: Retrieval-Augmented Generation',
        description:
          'Build end-to-end RAG pipelines from document ingestion and chunking to grounded answers.',
        topics: [
          {
            id: 'genai-t8',
            title: 'Retrieval-Augmented Generation (RAG)',
            summary:
              'Learn how AI applications retrieve relevant information from external documents before generating answers.',
            subtopics: [
              'What is RAG?',
              'Why RAG is needed.',
              'Document ingestion.',
              'Document preprocessing.',
              'Text chunking.',
              'Embedding generation.',
              'Vector search and retrieval.',
              'Retrieval filtering and reranking fundamentals.',
              'Adding retrieved context to prompts.',
              'Generating source-grounded responses with citations.',
              'Basic RAG evaluation.',
            ],
            prerequisites: ['Embeddings and Vector Databases'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-9',
    domainId: 'generative-ai',
    level: 'Intermediate',
    orderIndex: 9,
    title: 'Stage 9: AI Application Development',
    objective:
      'Understand the architecture and essential components of applications powered by generative AI.',
    modules: [
      {
        id: 'genai-m9',
        title: 'Stage 9: AI Application Development',
        description:
          'Connect frontends, backends, chat interfaces, streaming, databases, and basic security.',
        topics: [
          {
            id: 'genai-t9',
            title: 'Building AI-Powered Applications',
            summary:
              'Understand the architecture and essential components of applications powered by generative AI.',
            subtopics: [
              'AI application architecture.',
              'Frontend and backend integration.',
              'Building AI chat interfaces.',
              'Conversation history management.',
              'File and document input.',
              'Streaming AI responses.',
              'Handling loading states and errors.',
              'Basic application security.',
              'Connecting application databases.',
            ],
            prerequisites: ['Retrieval-Augmented Generation (RAG)'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-10',
    domainId: 'generative-ai',
    level: 'Intermediate',
    orderIndex: 10,
    title: 'Stage 10: AI Development Frameworks',
    objective:
      'Understand frameworks that help developers build applications using language models and retrieval systems.',
    modules: [
      {
        id: 'genai-m10',
        title: 'Stage 10: AI Development Frameworks',
        description:
          'Explore LangChain, LlamaIndex, document loaders, chains, and retrieval components.',
        topics: [
          {
            id: 'genai-t10',
            title: 'AI Application Frameworks',
            summary:
              'Understand frameworks that help developers build applications using language models and retrieval systems.',
            subtopics: [
              'Why AI frameworks are used.',
              'LangChain fundamentals.',
              'LlamaIndex fundamentals.',
              'Chains and components.',
              'Document loaders.',
              'Retrieval components.',
              'AI orchestration workflows and tools.',
              'Framework-based application architecture.',
              'Choosing suitable tools for an AI application.',
            ],
            prerequisites: ['Building AI-Powered Applications'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-11',
    domainId: 'generative-ai',
    level: 'Advanced',
    orderIndex: 11,
    title: 'Stage 11: AI Agents and Tool Calling',
    objective:
      'Learn how AI systems can select and use tools to perform tasks based on user instructions.',
    modules: [
      {
        id: 'genai-m11',
        title: 'Stage 11: AI Agents and Tool Calling',
        description:
          'Design agent architectures with function calling, external tools, planning, and memory.',
        topics: [
          {
            id: 'genai-t11',
            title: 'AI Agents and Function Calling',
            summary:
              'Learn how AI systems can select and use tools to perform tasks based on user instructions.',
            subtopics: [
              'What are AI agents?',
              'AI agents vs traditional chatbots.',
              'Agent architecture.',
              'Tool and function calling.',
              'Connecting external tools.',
              'Agent planning and execution.',
              'Memory in AI agents.',
              'Controlled execution, step limits, and safe tool boundaries.',
              'Handling tool errors and permissions.',
            ],
            prerequisites: ['AI Application Frameworks'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-12',
    domainId: 'generative-ai',
    level: 'Advanced',
    orderIndex: 12,
    title: 'Stage 12: Multi-Agent Systems and Workflows',
    objective:
      'Understand how multiple AI agents can collaborate to complete complex tasks.',
    modules: [
      {
        id: 'genai-m12',
        title: 'Stage 12: Multi-Agent Systems and Workflows',
        description:
          'Coordinate agent roles, task delegation, sequential/parallel workflows, and shared state.',
        topics: [
          {
            id: 'genai-t12',
            title: 'Multi-Agent Systems',
            summary:
              'Understand how multiple AI agents can collaborate to complete complex tasks.',
            subtopics: [
              'Multi-agent system fundamentals.',
              'Agent roles and responsibilities.',
              'Agent communication.',
              'Task delegation.',
              'Sequential and parallel workflows.',
              'Coordination and shared state.',
              'Failure handling.',
              'Basic multi-agent evaluation.',
            ],
            prerequisites: ['AI Agents and Function Calling'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-13',
    domainId: 'generative-ai',
    level: 'Advanced',
    orderIndex: 13,
    title: 'Stage 13: AI Evaluation and Reliability',
    objective:
      'Learn how to measure the accuracy, quality, consistency, and reliability of AI-generated results.',
    modules: [
      {
        id: 'genai-m13',
        title: 'Stage 13: AI Evaluation and Reliability',
        description:
          'Measure hallucination rates, RAG retrieval relevance, test datasets, and response quality.',
        topics: [
          {
            id: 'genai-t13',
            title: 'Evaluating AI Applications',
            summary:
              'Learn how to measure the accuracy, quality, consistency, and reliability of AI-generated results.',
            subtopics: [
              'Why AI evaluation matters.',
              'Response accuracy and relevance.',
              'Hallucination detection and automated response validation.',
              'RAG retrieval quality and groundedness evaluation.',
              'Context relevance.',
              'Automated and human evaluation.',
              'Test datasets and evaluation metrics.',
              'Monitoring response quality.',
            ],
            prerequisites: ['Multi-Agent Systems'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-14',
    domainId: 'generative-ai',
    level: 'Advanced',
    orderIndex: 14,
    title: 'Stage 14: AI Security and Guardrails',
    objective:
      'Understand common risks in AI applications and how to protect applications and users.',
    modules: [
      {
        id: 'genai-m14',
        title: 'Stage 14: AI Security and Guardrails',
        description:
          'Prevent prompt injection, sensitive data exposure, and insecure tool execution with guardrails.',
        topics: [
          {
            id: 'genai-t14',
            title: 'AI Application Security',
            summary:
              'Understand common risks in AI applications and how to protect applications and users.',
            subtopics: [
              'Prompt injection.',
              'Sensitive information exposure.',
              'Insecure tool execution.',
              'Input and output validation.',
              'AI guardrails.',
              'Human-in-the-loop review and approval gates.',
              'Access control and permissions.',
              'Secure API key management.',
              'Responsible AI practices.',
            ],
            prerequisites: ['Evaluating AI Applications'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-15',
    domainId: 'generative-ai',
    level: 'Advanced',
    orderIndex: 15,
    title: 'Stage 15: AI Performance and Cost Optimization',
    objective:
      'Learn how to improve the speed, scalability, and cost efficiency of AI-powered applications.',
    modules: [
      {
        id: 'genai-m15',
        title: 'Stage 15: AI Performance and Cost Optimization',
        description:
          'Optimize token usage, caching, model selection, rate limits, latency, and scaling.',
        topics: [
          {
            id: 'genai-t15',
            title: 'AI Application Optimization',
            summary:
              'Learn how to improve the speed, scalability, and cost efficiency of AI-powered applications.',
            subtopics: [
              'Token usage optimization.',
              'Context window management.',
              'Prompt optimization.',
              'Model selection.',
              'Caching.',
              'Rate-limit handling.',
              'Response latency.',
              'Cost monitoring.',
              'Scaling AI applications.',
            ],
            prerequisites: ['AI Application Security'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'genai-stage-16',
    domainId: 'generative-ai',
    level: 'Advanced',
    orderIndex: 16,
    title: 'Stage 16: Deployment and Monitoring',
    objective:
      'Understand how to prepare AI applications for real-world use and monitor them after deployment.',
    modules: [
      {
        id: 'genai-m16',
        title: 'Stage 16: Deployment and Monitoring',
        description:
          'Deploy AI applications to production with logging, error tracking, and responsible updates.',
        topics: [
          {
            id: 'genai-t16',
            title: 'Deploying and Maintaining AI Applications',
            summary:
              'Understand how to prepare AI applications for real-world use and monitor them after deployment.',
            subtopics: [
              'Application deployment fundamentals.',
              'Environment configuration.',
              'Production API management.',
              'Logging and monitoring.',
              'Error tracking.',
              'Performance monitoring.',
              'Version management.',
              'Application maintenance.',
              'Responsible updates to AI models and prompts.',
            ],
            prerequisites: ['AI Application Optimization'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 6. DATA ANALYTICS & BUSINESS INTELLIGENCE
  // =========================================================================
  buildSkillStage({
    id: 'data-stage-1',
    domainId: 'data-analytics-bi',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Introduction to Data Analytics',
    objective:
      'Understand what data analytics is and how organizations use data to make decisions.',
    modules: [
      {
        id: 'data-m1',
        title: 'Stage 1: Introduction to Data Analytics',
        description:
          'Learn data types, analytics categories, the analytics lifecycle, BI basics, and analyst responsibilities.',
        topics: [
          {
            id: 'data-t1',
            title: 'Introduction to Data Analytics',
            summary:
              'Understand what data analytics is and how organizations use data to make decisions.',
            subtopics: [
              'What is data?',
              'What is data analytics?',
              'Types of data.',
              'Structured and unstructured data.',
              'Descriptive, diagnostic, predictive, and prescriptive analytics.',
              'Data analytics lifecycle.',
              'Business requirements, problem definition, and analytical questions.',
              'Introduction to business intelligence.',
              'Common responsibilities of a data analyst.',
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
    id: 'data-stage-2',
    domainId: 'data-analytics-bi',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Spreadsheet Fundamentals',
    objective:
      'Learn spreadsheet organization, core Excel formulas, data cleaning, lookups, PivotTables, and basic dashboards.',
    modules: [
      {
        id: 'data-m2',
        title: 'Stage 2: Spreadsheet Fundamentals',
        description:
          'Master Excel basics, formulas, data cleaning, lookups, PivotTables, and PivotCharts.',
        topics: [
          {
            id: 'data-t2',
            title: 'Microsoft Excel Fundamentals',
            summary:
              'Learn spreadsheet basics and how to organize and work with data.',
            subtopics: [
              'Excel interface and workbooks.',
              'Rows, columns, cells, and ranges.',
              'Data entry and formatting.',
              'Basic formulas and operators.',
              'SUM, AVERAGE, MIN, and MAX.',
              'COUNT and COUNTA.',
              'IF and logical functions.',
              'Sorting and filtering.',
              'Excel Tables and structured references.',
              'Basic charts.',
            ],
            prerequisites: ['Introduction to Data Analytics'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'data-t3',
            title: 'Excel Data Cleaning and Analysis',
            summary:
              'Learn how to clean spreadsheet data and analyze it using commonly used Excel features.',
            subtopics: [
              'Identifying missing values.',
              'Removing duplicate records.',
              'Text cleaning functions.',
              'Date and number formatting.',
              'Conditional formatting.',
              'Data validation.',
              'VLOOKUP and XLOOKUP.',
              'INDEX and MATCH.',
              'PivotTables.',
              'PivotCharts.',
              'Basic dashboard creation.',
            ],
            prerequisites: ['Microsoft Excel Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-3',
    domainId: 'data-analytics-bi',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Statistics for Data Analytics',
    objective:
      'Understand the statistical concepts required to interpret data correctly.',
    modules: [
      {
        id: 'data-m3',
        title: 'Stage 3: Statistics for Data Analytics',
        description:
          'Build intuition for descriptive statistics, probability, distributions, correlation, and hypothesis testing.',
        topics: [
          {
            id: 'data-t4',
            title: 'Statistics and Probability Fundamentals',
            summary:
              'Understand the statistical concepts required to interpret data correctly.',
            subtopics: [
              'Population and sample.',
              'Mean, median, and mode.',
              'Range and variance.',
              'Standard deviation.',
              'Percentages and ratios.',
              'Basic probability.',
              'Distributions.',
              'Outliers.',
              'Correlation vs causation.',
              'Basic hypothesis-testing concepts.',
            ],
            prerequisites: ['Excel Data Cleaning and Analysis'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-4',
    domainId: 'data-analytics-bi',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: Data Visualization Fundamentals',
    objective:
      'Learn how to present data clearly through charts and visual representations.',
    modules: [
      {
        id: 'data-m4',
        title: 'Stage 4: Data Visualization Fundamentals',
        description:
          'Select accurate chart types, label clearly, avoid misleading visuals, and tell basic data stories.',
        topics: [
          {
            id: 'data-t5',
            title: 'Data Visualization and Chart Selection',
            summary:
              'Learn how to present data clearly through charts and visual representations.',
            subtopics: [
              'Why data visualization matters.',
              'Bar and column charts.',
              'Line charts.',
              'Pie charts and their limitations.',
              'Histograms.',
              'Scatter plots.',
              'Choosing the right chart.',
              'Labels, titles, and legends.',
              'Avoiding misleading visualizations.',
              'Basic data storytelling.',
            ],
            prerequisites: ['Statistics and Probability Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-5',
    domainId: 'data-analytics-bi',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: SQL Fundamentals',
    objective:
      'Retrieve, filter, aggregate, and join relational database tables with SQL.',
    modules: [
      {
        id: 'data-m5',
        title: 'Stage 5: SQL Fundamentals',
        description:
          'Master relational database queries from SELECT and GROUP BY to joins, CTEs, and window functions.',
        topics: [
          {
            id: 'data-t6',
            title: 'SQL and Relational Database Fundamentals',
            summary:
              'Learn how to retrieve and manage data stored in relational databases.',
            subtopics: [
              'Database fundamentals.',
              'Tables, rows, and columns.',
              'Primary and foreign keys.',
              'SQL syntax.',
              'SELECT and DISTINCT.',
              'WHERE and filtering.',
              'ORDER BY.',
              'INSERT, UPDATE, and DELETE.',
              'Aggregate functions.',
              'GROUP BY and HAVING.',
            ],
            prerequisites: ['Data Visualization and Chart Selection'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'data-t7',
            title: 'Intermediate SQL for Data Analysis',
            summary:
              'Learn how to combine data from multiple tables and write more advanced analytical queries.',
            subtopics: [
              'INNER JOIN.',
              'LEFT JOIN, RIGHT JOIN, and FULL JOIN.',
              'Self joins.',
              'Subqueries.',
              'Common Table Expressions (CTEs).',
              'CASE statements.',
              'Date and string functions.',
              'Window functions.',
              'ROW_NUMBER, RANK, and DENSE_RANK.',
              'Analytical query concepts.',
            ],
            prerequisites: ['SQL and Relational Database Fundamentals'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-6',
    domainId: 'data-analytics-bi',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: Python for Data Analytics',
    objective:
      'Learn Python programming fundamentals and use NumPy and Pandas to clean, reshape, and analyze datasets.',
    modules: [
      {
        id: 'data-m6',
        title: 'Stage 6: Python for Data Analytics',
        description:
          'Build foundational Python coding skills and manipulate tabular datasets with NumPy and Pandas.',
        topics: [
          {
            id: 'data-t8',
            title: 'Python Programming Fundamentals for Analytics',
            summary:
              'Learn Python programming concepts used in data analysis.',
            subtopics: [
              'Python installation and environment.',
              'Variables and data types.',
              'Operators and expressions.',
              'Conditional statements.',
              'Loops.',
              'Functions.',
              'Lists, tuples, sets, and dictionaries.',
              'File handling.',
              'Exception handling.',
              'Introduction to Jupyter Notebook.',
            ],
            prerequisites: ['Intermediate SQL for Data Analysis'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
          {
            id: 'data-t9',
            title: 'NumPy and Pandas',
            summary:
              'Learn the Python libraries commonly used to manipulate and analyze datasets.',
            subtopics: [
              'Introduction to NumPy.',
              'NumPy arrays.',
              'Array operations.',
              'Introduction to Pandas.',
              'Series and DataFrames.',
              'Reading CSV and Excel files.',
              'Selecting and filtering data.',
              'Handling missing values.',
              'Removing duplicates.',
              'Grouping and aggregation.',
              'Merging and joining datasets.',
            ],
            prerequisites: ['Python Programming Fundamentals for Analytics'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-7',
    domainId: 'data-analytics-bi',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Exploratory Data Analysis',
    objective:
      'Learn how to examine datasets, discover patterns, and identify unusual values before drawing conclusions.',
    modules: [
      {
        id: 'data-m7',
        title: 'Stage 7: Exploratory Data Analysis',
        description:
          'Perform structured univariate, bivariate, and multivariate data exploration and outlier checks.',
        topics: [
          {
            id: 'data-t10',
            title: 'Exploratory Data Analysis (EDA)',
            summary:
              'Learn how to examine datasets, discover patterns, and identify unusual values before drawing conclusions.',
            subtopics: [
              'Understanding a dataset.',
              'Data quality checks.',
              'Univariate analysis.',
              'Bivariate analysis.',
              'Multivariate analysis fundamentals.',
              'Distribution analysis.',
              'Outlier detection.',
              'Correlation analysis.',
              'Exploratory visualization.',
              'Communicating initial findings.',
            ],
            prerequisites: ['NumPy and Pandas'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-8',
    domainId: 'data-analytics-bi',
    level: 'Intermediate',
    orderIndex: 8,
    title: 'Stage 8: Power BI Fundamentals',
    objective:
      'Transform datasets with Power Query, build star-schema data models, write DAX measures, and design interactive dashboards.',
    modules: [
      {
        id: 'data-m8',
        title: 'Stage 8: Power BI Fundamentals',
        description:
          'Create interactive Power BI reports backed by clean data models and DAX calculations.',
        topics: [
          {
            id: 'data-t11',
            title: 'Power BI and Interactive Dashboards',
            summary:
              'Learn how to use Power BI to transform data and create interactive reports.',
            subtopics: [
              'Introduction to business intelligence tools.',
              'Power BI Desktop interface.',
              'Connecting data sources.',
              'Importing Excel and CSV data.',
              'Power Query Editor and data connections.',
              'Data cleaning and transformation.',
              'Creating charts and visualizations.',
              'Filters and slicers.',
              'Report pages.',
              'Dashboard usability, layout clarity, and accessibility.',
            ],
            prerequisites: ['Exploratory Data Analysis (EDA)'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'data-t12',
            title: 'Data Modeling and DAX',
            summary:
              'Understand how to organize related data and create calculations in Power BI.',
            subtopics: [
              'Data modeling fundamentals.',
              'Fact and dimension tables.',
              'Relationships between tables.',
              'Star schema.',
              'Measures and calculated columns.',
              'DAX fundamentals.',
              'SUM, COUNT, and AVERAGE.',
              'CALCULATE.',
              'Filter context.',
              'Basic time-intelligence concepts.',
            ],
            prerequisites: ['Power BI and Interactive Dashboards'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-9',
    domainId: 'data-analytics-bi',
    level: 'Advanced',
    orderIndex: 9,
    title: 'Stage 9: Advanced SQL and Data Optimization',
    objective:
      'Learn how to write efficient SQL queries and work with more complex analytical requirements.',
    modules: [
      {
        id: 'data-m9',
        title: 'Stage 9: Advanced SQL and Data Optimization',
        description:
          'Use advanced window functions, execution plans, indexes, views, and integrity constraints.',
        topics: [
          {
            id: 'data-t13',
            title: 'Advanced SQL and Query Optimization',
            summary:
              'Learn how to write efficient SQL queries and work with more complex analytical requirements.',
            subtopics: [
              'Advanced window functions.',
              'Complex CTEs.',
              'Query execution plans.',
              'Index fundamentals.',
              'Query optimization.',
              'Performance considerations.',
              'Views.',
              'Stored procedures fundamentals.',
              'Data integrity and constraints.',
            ],
            prerequisites: ['Data Modeling and DAX'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-10',
    domainId: 'data-analytics-bi',
    level: 'Advanced',
    orderIndex: 10,
    title: 'Stage 10: Advanced Power BI',
    objective:
      'Learn advanced reporting concepts and how to publish and maintain professional BI reports.',
    modules: [
      {
        id: 'data-m10',
        title: 'Stage 10: Advanced Power BI',
        description:
          'Implement advanced DAX, row-level security, drill-through interactions, and scheduled refreshes.',
        topics: [
          {
            id: 'data-t14',
            title: 'Advanced Business Intelligence and Power BI',
            summary:
              'Learn advanced reporting concepts and how to publish and maintain professional BI reports.',
            subtopics: [
              'Advanced DAX.',
              'Advanced time intelligence.',
              'Drill-downs, drill-through, and cross-filtering.',
              'Bookmarks and interactions.',
              'Row-level security.',
              'Basic BI workspace governance and permissions.',
              'Dashboard usability, accessibility, and report performance.',
              'Power BI Service fundamentals.',
              'Publishing reports.',
              'Scheduled refresh.',
              'Sharing and maintaining reports.',
            ],
            prerequisites: ['Advanced SQL and Query Optimization'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-11',
    domainId: 'data-analytics-bi',
    level: 'Advanced',
    orderIndex: 11,
    title: 'Stage 11: Business Analysis and Reporting',
    objective:
      'Align analytical metrics with business objectives and communicate actionable findings clearly.',
    modules: [
      {
        id: 'data-m11',
        title: 'Stage 11: Business Analysis and Reporting',
        description:
          'Define KPIs accurately and deliver clear evidence-backed reporting for stakeholders.',
        topics: [
          {
            id: 'data-t15',
            title: 'Business Metrics and KPIs',
            summary:
              'Learn how to connect data analysis with business goals and performance measurement.',
            subtopics: [
              'What are business metrics?',
              'What are KPIs?',
              'Defining measurable objectives.',
              'Revenue and growth metrics.',
              'Customer and operational metrics.',
              'Conversion and retention metrics.',
              'Choosing relevant KPIs.',
              'Interpreting KPI trends.',
              'Avoiding misleading conclusions.',
            ],
            prerequisites: ['Advanced Business Intelligence and Power BI'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'data-t16',
            title: 'Data Storytelling and Professional Reporting',
            summary:
              'Learn how to explain analytical findings clearly so decision-makers can understand and act on them.',
            subtopics: [
              'Turning analysis into insights.',
              'Identifying key findings.',
              'Building clear reports.',
              'Presenting charts effectively.',
              'Writing analytical summaries.',
              'Communicating uncertainty.',
              'Explaining recommendations using evidence.',
              'Presenting findings to stakeholders.',
            ],
            prerequisites: ['Business Metrics and KPIs'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-12',
    domainId: 'data-analytics-bi',
    level: 'Advanced',
    orderIndex: 12,
    title: 'Stage 12: Data Integration and Automation',
    objective:
      'Understand how to automate recurring data tasks and combine information from different sources.',
    modules: [
      {
        id: 'data-m12',
        title: 'Stage 12: Data Integration and Automation',
        description:
          'Automate recurring analysis, connect APIs, and understand ETL and pipeline fundamentals.',
        topics: [
          {
            id: 'data-t17',
            title: 'Data Automation and Integration',
            summary:
              'Understand how to automate recurring data tasks and combine information from different sources.',
            subtopics: [
              'Data import and export.',
              'Working with APIs.',
              'Data integration fundamentals.',
              'Automating repetitive analysis.',
              'Python-based reporting automation.',
              'Scheduled data refresh.',
              'ETL fundamentals.',
              'Basic data pipeline concepts.',
            ],
            prerequisites: ['Data Storytelling and Professional Reporting'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'data-stage-13',
    domainId: 'data-analytics-bi',
    level: 'Advanced',
    orderIndex: 13,
    title: 'Stage 13: Production Analytics and Governance',
    objective:
      'Understand the practices needed to maintain reliable, secure, and trustworthy analytical systems.',
    modules: [
      {
        id: 'data-m13',
        title: 'Stage 13: Production Analytics and Governance',
        description:
          'Maintain data quality, documentation, privacy, lineage, and reproducible reporting workflows.',
        topics: [
          {
            id: 'data-t18',
            title: 'Production Analytics and Data Governance',
            summary:
              'Understand the practices needed to maintain reliable, secure, and trustworthy analytical systems.',
            subtopics: [
              'Data quality management.',
              'Data validation.',
              'Data documentation.',
              'Data governance fundamentals.',
              'Data privacy and security.',
              'Access control.',
              'Data lineage fundamentals.',
              'Reproducible analysis.',
              'Maintaining analytical reports.',
              'Professional practices for data analysts.',
            ],
            prerequisites: ['Data Automation and Integration'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),
];
