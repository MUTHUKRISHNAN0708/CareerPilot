import { TopicPracticeExercise } from './types';

export const AIML_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  // Stage 1: Introduction to AI
  {
    id: 'aiml-t1-p1',
    orderInTopic: 1,
    title: 'Classify Real-World Problems into ML Learning Paradigms',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-1',
    topicId: 'aiml-t1',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Distinguish supervised learning, unsupervised learning, and reinforcement learning across practical tasks.',
    problemStatement:
      'Match each of these three scenarios to Supervised, Unsupervised, or Reinforcement Learning and justify why in one line each:\n1. Predicting apartment sale prices from labeled historical sales.\n2. Grouping online shoppers into natural behavioral segments with no pre-existing labels.\n3. Training a warehouse robot through trial-and-error reward signals.',
    instructions: [
      'Assign Supervised Learning to scenario 1, Unsupervised Learning to scenario 2, and Reinforcement Learning to scenario 3.',
      'Briefly note labels vs. unlabeled structure vs. reward feedback.',
    ],
    inputLabel: 'Learning paradigm classification',
    inputPlaceholder: '1. Supervised... 2. Unsupervised... 3. Reinforcement...',
    expectedOutputOrCriteria: 'Correctly maps all three paradigms with labels/patterns/rewards rationale.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies Supervised learning', regexSource: 'supervised', flags: 'i' },
        { label: 'Identifies Unsupervised learning', regexSource: 'unsupervised', flags: 'i' },
        { label: 'Identifies Reinforcement learning', regexSource: 'reinforcement', flags: 'i' },
        { label: 'Mentions labels or reward feedback', regexSource: 'label|reward', flags: 'i' },
      ],
    },
    hints: [
      'Look at whether ground-truth answers (labels) exist in the dataset or if the agent learns by interacting with an environment.',
    ],
    solution:
      '1. Supervised Learning: historical sale prices provide labeled target answers.\n2. Unsupervised Learning: no labels exist, so clustering discovers hidden customer segments.\n3. Reinforcement Learning: the robot learns optimal actions by maximizing cumulative reward in an environment.',
    solutionExplanation: 'Selecting the right ML paradigm is the first step in framing any AI engineering problem.',
  },
  {
    id: 'aiml-t1-p2',
    orderInTopic: 2,
    title: 'Identify Core Stages of the AI Development Workflow',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-1',
    topicId: 'aiml-t1',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Order the end-to-end machine learning lifecycle from problem framing to monitoring.',
    problemStatement:
      'Put these four ML workflow steps in logical chronological order using their numbers separated by commas:\n(1) Model training & evaluation, (2) Deployment & drift monitoring, (3) Problem definition & data collection, (4) Data cleaning & preprocessing.',
    instructions: [
      'Reply ONLY with the four numbers in order, separated by commas (for example: 1, 2, 3, 4).',
    ],
    inputLabel: 'Ordered step numbers',
    inputPlaceholder: 'e.g., 3, 4, 1, 2',
    expectedOutputOrCriteria: 'Exact chronological order of ML project workflow stages.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['3, 4, 1, 2', '3,4,1,2', '3 4 1 2'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'You cannot train a model before collecting and cleaning the dataset.',
    ],
    solution: '3, 4, 1, 2',
    solutionExplanation: 'Every reliable ML project moves from Problem Definition & Data Collection (3) -> Data Cleaning (4) -> Training & Evaluation (1) -> Deployment & Monitoring (2).',
  },

  // Stage 2: Python Programming
  {
    id: 'aiml-t2-p1',
    orderInTopic: 1,
    title: 'Write a Python Dictionary Frequency Counter Function',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-2',
    topicId: 'aiml-t2',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Use Python functions, loops, and dictionaries to summarize categorical label distributions.',
    problemStatement:
      'Write a Python function `count_labels(labels)` that accepts a list of class strings (e.g., `["spam", "ham", "spam"]`) and returns a dictionary mapping each label to its count.',
    instructions: [
      'Define `def count_labels(labels):`.',
      'Initialize an empty dictionary `counts = {}` and loop over `labels`.',
      'Increment counts cleanly (e.g., `counts[label] = counts.get(label, 0) + 1`) and `return counts`.',
    ],
    starterPrompt: 'def count_labels(labels):\n    # Return dictionary of label -> count\n    pass',
    inputLabel: 'Python function implementation',
    inputPlaceholder: 'def count_labels(labels): ...',
    expectedOutputOrCriteria: 'Function looping through labels and returning count dictionary.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines count_labels(labels)', regexSource: 'def\\s+count_labels\\s*\\(\\s*labels\\s*\\)', flags: '' },
        { label: 'Loops over labels', regexSource: 'for\\s+\\w+\\s+in\\s+labels', flags: '' },
        { label: 'Returns counts dictionary', regexSource: 'return\\s+', flags: '' },
      ],
    },
    hints: [
      '`counts.get(label, 0) + 1` avoids `KeyError` on the first occurrence of a label.',
    ],
    solution:
      'def count_labels(labels):\n    counts = {}\n    for label in labels:\n        counts[label] = counts.get(label, 0) + 1\n    return counts',
    solutionExplanation: 'Inspecting class counts with dictionaries helps detect class imbalance before training models.',
  },
  {
    id: 'aiml-t2-p2',
    orderInTopic: 2,
    title: 'Trace Python List Comprehension Output',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-2',
    topicId: 'aiml-t2',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Read Python list filtering and transformation logic accurately.',
    problemStatement:
      'What does the following Python snippet print?\n```python\nscores = [45, 72, 88, 60]\npassed = [s for s in scores if s >= 70]\nprint(len(passed))\n```',
    instructions: [
      'Enter ONLY the exact printed integer.',
    ],
    inputLabel: 'Printed integer',
    inputPlaceholder: 'e.g., 2',
    expectedOutputOrCriteria: 'Exact length of filtered list.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['2'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Count how many elements in `[45, 72, 88, 60]` are greater than or equal to 70.',
    ],
    solution: '2',
    solutionExplanation: 'Only `72` and `88` satisfy `s >= 70`, so `len(passed)` is `2`.',
  },

  // Stage 3: Mathematics and Statistics
  {
    id: 'aiml-t3-p1',
    orderInTopic: 1,
    title: 'Compute a Dot Product and Explain Matrix Shape Compatibility',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-3',
    topicId: 'aiml-t3',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Calculate vector dot products used inside linear models and neural network layers.',
    problemStatement:
      'Given input feature vector `x = [2, 3, -1]` and weight vector `w = [4, 1, 5]`, compute the dot product `x · w = x1*w1 + x2*w2 + x3*w3`.',
    instructions: [
      'Enter ONLY the single numeric result.',
    ],
    inputLabel: 'Dot product value',
    inputPlaceholder: 'e.g., 6',
    expectedOutputOrCriteria: 'Exact numeric dot product of x and w.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['6'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Multiply element-by-element: (2 * 4) + (3 * 1) + (-1 * 5).',
    ],
    solution: '6',
    solutionExplanation: '`2*4 + 3*1 + (-1)*5 = 8 + 3 - 5 = 6`. Linear layers compute thousands of these dot products in parallel.',
  },
  {
    id: 'aiml-t3-p2',
    orderInTopic: 2,
    title: 'Interpret Gradient Descent Direction from Derivatives',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-3',
    topicId: 'aiml-t3',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Explain how partial derivatives guide parameter updates during gradient descent optimization.',
    problemStatement:
      'During model training, the derivative of the loss `L` with respect to weight `w` is positive (`dL/dw = +4.5`). Using gradient descent (`w_new = w - lr * dL/dw`), should `w` increase or decrease to reduce loss, and why?',
    instructions: [
      'State clearly that `w` decreases.',
      'Explain that subtracting a positive gradient moves opposite the slope toward lower loss.',
    ],
    inputLabel: 'Gradient update reasoning',
    inputPlaceholder: 'w should decrease because...',
    expectedOutputOrCriteria: 'States w decreases and explains moving opposite positive gradient minimizes loss.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'States weight decreases', regexSource: 'decrease|smaller|lower|reduce', flags: 'i' },
        { label: 'References subtracting gradient / negative slope direction', regexSource: 'subtract|opposite|negative|downhill', flags: 'i' },
      ],
    },
    hints: [
      'Plug `+4.5` and a positive learning rate `lr = 0.1` into `w - lr * (+4.5)`.',
    ],
    solution:
      'Weight `w` should decrease. Because `dL/dw = +4.5` is positive, increasing `w` increases the loss, so gradient descent subtracts `lr * (+4.5)` to move downhill opposite the gradient toward the minimum loss.',
    solutionExplanation: 'Gradients point in the direction of steepest ascent; subtracting them walks optimization downhill.',
  },
  {
    id: 'aiml-t4-p1',
    orderInTopic: 1,
    title: 'Choose Mean vs. Median When Outliers Skew Income Data',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-3',
    topicId: 'aiml-t4',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Compare sensitivity of mean, median, and standard deviation to extreme outliers.',
    problemStatement:
      'Monthly salaries (in USD) for 5 junior team members are `[3000, 3200, 3100, 3300, 45000]` (the last entry is an executive bonus outlier). Should you report the mean or the median as the typical salary, and what happens to standard deviation?',
    instructions: [
      'Select the median (`3200`) and explain why the mean is distorted upward by `45000`.',
      'Explain that standard deviation becomes inflated due to the squared distance from the outlier.',
    ],
    inputLabel: 'Statistical summary explanation',
    inputPlaceholder: 'Report the median because... Standard deviation increases because...',
    expectedOutputOrCriteria: 'Chooses median over mean due to outlier skew and notes inflated standard deviation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Selects median', regexSource: 'median', flags: 'i' },
        { label: 'Explains outlier skewing the mean', regexSource: 'outlier|skew', flags: 'i' },
        { label: 'Notes inflated standard deviation / spread', regexSource: 'standard deviation|variance|spread', flags: 'i' },
      ],
    },
    hints: [
      'Sort the five values first: `[3000, 3100, 3200, 3300, 45000]`. Notice how the middle value stays untouched by `45000`.',
    ],
    solution:
      'Report the median (`$3,200`) because the extreme `$45,000` outlier pulls the mean upward to `$11,520`, which misrepresents the typical junior salary. Standard deviation also becomes heavily inflated because squared deviations magnify the outlier.',
    solutionExplanation: 'Understanding skewed distributions helps analysts pick robust summary statistics and outlier-resistant preprocessing.',
  },
  {
    id: 'aiml-t4-p2',
    orderInTopic: 2,
    title: 'Calculate Conditional Probability from a Diagnostic Table',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-3',
    topicId: 'aiml-t4',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Compute conditional probabilities `P(A | B)` from contingency counts.',
    problemStatement:
      'In a dataset of 100 emails, 40 emails contain the word `"lottery"`, and 30 of those `"lottery"` emails are spam (10 are not spam). Compute `P(Spam | "lottery")` as a decimal (e.g. `0.50`).',
    instructions: [
      'Enter ONLY the decimal probability (e.g., `0.75`).',
    ],
    inputLabel: 'Conditional probability P(Spam | "lottery")',
    inputPlaceholder: 'e.g., 0.75',
    expectedOutputOrCriteria: 'Exact decimal value of 30 / 40.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['0.75', '.75', '0.750'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Restrict the sample space strictly to the 40 emails containing `"lottery"`.',
    ],
    solution: '0.75',
    solutionExplanation: 'Among the 40 emails containing `"lottery"`, 30 are spam, so `P(Spam | "lottery") = 30 / 40 = 0.75`.',
  },

  // Stage 4: Data Handling and Visualization
  {
    id: 'aiml-t5-p1',
    orderInTopic: 1,
    title: 'Filter and Group a Pandas DataFrame',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-4',
    topicId: 'aiml-t5',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Filter rows, drop missing targets, and aggregate metrics using Pandas.',
    problemStatement:
      'Given a Pandas DataFrame `df` with columns `city`, `score`, and `active`, filter to rows where `df[\'active\'] == True` and compute the mean `score` per `city` using `groupby`.',
    instructions: [
      'Filter `df[df[\'active\'] == True]` (or `df[df[\'active\']]`).',
      'Chain `.groupby(\'city\')[\'score\'].mean()`.',
    ],
    starterPrompt: 'def city_mean_scores(df):\n    # Return mean score by city for active rows\n    pass',
    inputLabel: 'Pandas aggregation code',
    inputPlaceholder: 'return df[df[\'active\'] == True].groupby(\'city\')[\'score\'].mean()',
    expectedOutputOrCriteria: 'Filters active == True and calls .groupby(\'city\')[\'score\'].mean().',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Filters active rows', regexSource: 'df\\s*\\[.*active', flags: '' },
        { label: 'Groups by city', regexSource: 'groupby\\(\\s*[\'"]city[\'"]\\s*\\)', flags: '' },
        { label: 'Computes mean of score', regexSource: '[\'"]score[\'"]\\s*\\]\\.mean\\(\\)', flags: '' },
      ],
    },
    hints: [
      'Boolean indexing `df[df[\'active\'] == True]` returns a filtered DataFrame ready for `.groupby(...)`.',
    ],
    solution:
      'def city_mean_scores(df):\n    active_df = df[df[\'active\'] == True]\n    return active_df.groupby(\'city\')[\'score\'].mean()',
    solutionExplanation: 'Boolean row filtering combined with `groupby` aggregations underpins tabular feature exploration in Python.',
  },
  {
    id: 'aiml-t5-p2',
    orderInTopic: 2,
    title: 'Predict NumPy Broadcasting Vector Output',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-4',
    topicId: 'aiml-t5',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Trace element-wise NumPy array operations and slicing.',
    problemStatement:
      'What does the following NumPy code print?\n```python\nimport numpy as np\na = np.array([10, 20, 30, 40])\nprint(a[1:3] * 2)\n```',
    instructions: [
      'Enter the exact NumPy array output (e.g. `[40 60]`).',
      'Remember Python slicing `1:3` includes indices 1 and 2, stopping before 3.',
    ],
    inputLabel: 'Printed NumPy array',
    inputPlaceholder: 'e.g., [40 60]',
    expectedOutputOrCriteria: 'Exact vectorized output `[40 60]`.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['[40 60]', '[40, 60]'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      '`a[1:3]` selects `[20, 30]`, and multiplying a NumPy array by `2` multiplies each element.',
    ],
    solution: '[40 60]',
    solutionExplanation: 'Slicing `a[1:3]` extracts `[20, 30]`, and NumPy broadcasting multiplies each element by 2 to produce `[40 60]`.',
  },
  {
    id: 'aiml-t6-p1',
    orderInTopic: 1,
    title: 'Select the Best EDA Plots for Numerical Distributions & Relationships',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-4',
    topicId: 'aiml-t6',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Match histogram, box plot, and scatter plot to specific Exploratory Data Analysis questions.',
    problemStatement:
      'During EDA on a housing dataset, which Seaborn/Matplotlib chart should you use to: (1) inspect the shape/skew of `house_price`, (2) spot median, quartiles, and outliers across neighborhoods, and (3) inspect the relationship between `square_feet` and `house_price`?',
    instructions: [
      'Map each task to histogram, box plot, or scatter plot.',
    ],
    inputLabel: 'Chart selection mapping',
    inputPlaceholder: '1. Histogram... 2. Box plot... 3. Scatter plot...',
    expectedOutputOrCriteria: 'Maps histogram to distribution shape, box plot to quartiles/outliers, and scatter plot to two numeric variables.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Selects histogram', regexSource: 'histogram', flags: 'i' },
        { label: 'Selects box plot', regexSource: 'box\\s*plot|boxplot', flags: 'i' },
        { label: 'Selects scatter plot', regexSource: 'scatter\\s*plot|scatterplot', flags: 'i' },
      ],
    },
    hints: [
      'Scatter plots compare two continuous numeric variables along X and Y.',
    ],
    solution:
      '1. Histogram: reveals frequency distribution and skewness of `house_price`.\n2. Box plot: summarizes median, interquartile range (IQR), and outliers across neighborhoods.\n3. Scatter plot: visualizes correlation, slope, and anomalies between `square_feet` and `house_price`.',
    solutionExplanation: 'Choosing purpose-built EDA charts quickly uncovers skewness, outliers, and linear/non-linear relationships.',
  },
  {
    id: 'aiml-t6-p2',
    orderInTopic: 2,
    title: 'Write a Seaborn Scatter Plot Snippet with Hue Grouping',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-4',
    topicId: 'aiml-t6',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 7,
    learningObjective: 'Create labeled multi-group exploratory plots in Seaborn and Matplotlib.',
    problemStatement:
      'Write Python code using `sns.scatterplot` on DataFrame `df` plotting `x="age"`, `y="income"`, colored by `hue="subscribed"`, and adding a title with `plt.title(...)`.',
    instructions: [
      'Call `sns.scatterplot(data=df, x="age", y="income", hue="subscribed")`.',
      'Add `plt.title(...)` to label the visualization clearly.',
    ],
    starterPrompt: 'import seaborn as sns\nimport matplotlib.pyplot as plt\n\n# Plot age vs income colored by subscribed',
    inputLabel: 'Seaborn EDA plot code',
    inputPlaceholder: 'sns.scatterplot(data=df, ...)',
    expectedOutputOrCriteria: 'Calls sns.scatterplot with x, y, hue and adds plt.title.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Calls sns.scatterplot', regexSource: 'sns\\.scatterplot\\s*\\(', flags: '' },
        { label: 'Maps x="age" and y="income"', regexSource: 'x\\s*=\\s*[\'"]age[\'"].*y\\s*=\\s*[\'"]income[\'"]', flags: 's' },
        { label: 'Adds hue="subscribed"', regexSource: 'hue\\s*=\\s*[\'"]subscribed[\'"]', flags: '' },
        { label: 'Sets plt.title', regexSource: 'plt\\.title\\s*\\(', flags: '' },
      ],
    },
    hints: [
      'Pass `data=df` alongside `x`, `y`, and `hue` keyword arguments.',
    ],
    solution:
      'import seaborn as sns\nimport matplotlib.pyplot as plt\n\nsns.scatterplot(data=df, x=\'age\', y=\'income\', hue=\'subscribed\')\nplt.title(\'Age vs Income by Subscription Status\')\nplt.show()',
    solutionExplanation: 'Color-encoding a target category with `hue` reveals whether clusters separate cleanly before modeling.',
  },

  // Stage 5: Data Preparation and Machine Learning
  {
    id: 'aiml-t7-p1',
    orderInTopic: 1,
    title: 'Prevent Data Leakage Using a Scikit-Learn Pipeline',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-5',
    topicId: 'aiml-t7',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 9,
    learningObjective: 'Avoid test-set leakage by splitting first and fitting scalers strictly on training folds inside a `Pipeline`.',
    problemStatement:
      'A student scales the entire dataset (`X_scaled = StandardScaler().fit_transform(X)`) BEFORE calling `train_test_split(X_scaled, y)`. Explain what data leakage occurs and show the corrected `train_test_split` + `Pipeline` workflow.',
    instructions: [
      'Explain that computing mean/variance on all rows leaks test-set statistics into training.',
      'Split first with `train_test_split`, then wrap `StandardScaler()` inside a `Pipeline` (or `.fit_transform(X_train)` and `.transform(X_test)`).',
    ],
    inputLabel: 'Leakage explanation and fix',
    inputPlaceholder: 'Fitting StandardScaler before splitting leaks... Fix: train_test_split first, then Pipeline...',
    expectedOutputOrCriteria: 'Identifies test-statistic leakage and splits before fitting StandardScaler / Pipeline.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains test-set leakage', regexSource: 'leak', flags: 'i' },
        { label: 'Splits before scaling', regexSource: 'train_test_split', flags: '' },
        { label: 'Fits scaler only on training data / Pipeline', regexSource: '(Pipeline|make_pipeline|fit_transform\\(\\s*X_train)', flags: '' },
      ],
    },
    hints: [
      'Test data must simulate unseen production records; its mean and std must never inform training transforms.',
    ],
    solution:
      'Calling `fit_transform` on the full dataset leaks test-set mean and standard deviation into training, producing overly optimistic validation scores. Always call `train_test_split(X, y)` first, then fit `StandardScaler` only on `X_train`—ideally inside `make_pipeline(StandardScaler(), LogisticRegression())` so cross-validation stays leak-free too.',
    solutionExplanation: 'Fitting preprocessors inside a scikit-learn `Pipeline` guarantees strict separation between training and evaluation data.',
  },
  {
    id: 'aiml-t7-p2',
    orderInTopic: 2,
    title: 'Choose One-Hot vs. Ordinal Encoding for Categorical Features',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-5',
    topicId: 'aiml-t7',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Encode nominal vs. ordered categories without inventing false numeric orderings.',
    problemStatement:
      'You have two categorical columns: `shirt_size` (`"S"`, `"M"`, `"L"`) and `country` (`"India"`, `"Kenya"`, `"Brazil"`). Which encoding strategy (`OneHotEncoder` vs. `OrdinalEncoder`) fits each column, and why would integer-encoding `country` (`0, 1, 2`) hurt linear regression?',
    instructions: [
      'Use `OrdinalEncoder` for `shirt_size` (natural order) and `OneHotEncoder` for `country` (nominal/unordered).',
      'Explain that assigning `0, 1, 2` to countries implies a false mathematical ranking/distance.',
    ],
    inputLabel: 'Encoding strategy comparison',
    inputPlaceholder: 'shirt_size: OrdinalEncoder... country: OneHotEncoder...',
    expectedOutputOrCriteria: 'Matches OrdinalEncoder to shirt_size, OneHotEncoder to country, and warns against false numeric ordering.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Selects Ordinal encoding for shirt_size', regexSource: 'ordinal', flags: 'i' },
        { label: 'Selects One-Hot encoding for country', regexSource: 'one-?hot', flags: 'i' },
        { label: 'Explains false numerical order/distance risk', regexSource: 'order|rank|distance|numeric', flags: 'i' },
      ],
    },
    hints: [
      'Does Brazil = 2 * Kenya make mathematical sense in linear regression?',
    ],
    solution:
      'Use `OrdinalEncoder` for `shirt_size` because `"S" < "M" < "L"` has genuine order. Use `OneHotEncoder` for `country` because countries are nominal categories; integer-encoding them (`0, 1, 2`) tricks linear models into assuming `"Brazil" > "Kenya" > "India"` and computing meaningless averages.',
    solutionExplanation: 'Matching encoding to feature semantics prevents models from learning spurious numeric relationships.',
  },
  {
    id: 'aiml-t8-p1',
    orderInTopic: 1,
    title: 'Diagnose Overfitting vs. Underfitting from Train/Validation Curves',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-5',
    topicId: 'aiml-t8',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Identify high variance (overfitting) vs. high bias (underfitting) and pick appropriate remedies.',
    problemStatement:
      'Model A achieves 99% training accuracy but 61% validation accuracy. Model B achieves 58% training accuracy and 57% validation accuracy. Label each model as overfitting or underfitting and suggest one concrete fix for each.',
    instructions: [
      'Label Model A as overfitting (high variance) and suggest regularization, simpler depth, dropout, or more data.',
      'Label Model B as underfitting (high bias) and suggest richer features or a higher-capacity model.',
    ],
    inputLabel: 'Bias-variance diagnosis',
    inputPlaceholder: 'Model A is overfitting... Model B is underfitting...',
    expectedOutputOrCriteria: 'Correctly identifies Model A overfitting and Model B underfitting with valid remedies.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Diagnoses Model A overfitting', regexSource: 'Model A.*overfit|overfit.*99%', flags: 'is' },
        { label: 'Diagnoses Model B underfitting', regexSource: 'Model B.*underfit|underfit.*58%', flags: 'is' },
        { label: 'Provides concrete remedies', regexSource: 'regulariz|more data|prun|feature|complex', flags: 'i' },
      ],
    },
    hints: [
      'A huge gap between train and validation error signals memorization (overfitting); poor performance on both signals underfitting.',
    ],
    solution:
      'Model A is overfitting (high variance): it memorized training noise (99% train vs 61% val). Fix it by gathering more data, pruning/limiting depth, or adding regularization. Model B is underfitting (high bias): it fails even on training data (58% train). Fix it by engineering better features or increasing model complexity.',
    solutionExplanation: 'Comparing training vs. validation metrics directs effort to the right fix instead of guessing hyperparameters.',
  },
  {
    id: 'aiml-t8-p2',
    orderInTopic: 2,
    title: 'Explain the Role of Train, Validation, and Test Splits',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-5',
    topicId: 'aiml-t8',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Keep hyperparameter tuning isolated from the final held-out test set.',
    problemStatement:
      'Why should you tune hyperparameters on a separate validation set (or cross-validation) and evaluate on the test set only once at the very end?',
    instructions: [
      'Explain that tuning directly against the test set leaks test information into model selection.',
      'State that the test set provides an unbiased estimate of generalization on unseen data.',
    ],
    inputLabel: 'Three-way split rationale',
    inputPlaceholder: 'If you tune on the test set...',
    expectedOutputOrCriteria: 'Explains test-set overfitting from repeated tuning and unbiased final generalization estimate.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Mentions tuning/hyperparameters on validation set', regexSource: 'validation|cross-validation', flags: 'i' },
        { label: 'Explains overfitting/biasing the test set if reused', regexSource: 'overfit|leak|optimistic|unbiased|unseen', flags: 'i' },
      ],
    },
    hints: [
      'Every decision you make based on test accuracy subtly adapts your pipeline to that test sample.',
    ],
    solution:
      'If you repeatedly select models or tune hyperparameters using the test set, you overfit your choices to that specific sample and get an overly optimistic score. Using a validation split (or cross-validation) for tuning reserves the test set as an unbiased measure of generalization on truly unseen data.',
    solutionExplanation: 'Protecting a held-out test set keeps reported accuracy honest before real-world deployment.',
  },

  // Stage 6: Supervised Learning
  {
    id: 'aiml-t9-p1',
    orderInTopic: 1,
    title: 'Train and Evaluate LinearRegression with RMSE in Scikit-Learn',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-6',
    topicId: 'aiml-t9',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Fit a `LinearRegression` model, generate predictions, and compute RMSE and R-squared.',
    problemStatement:
      'Using `LinearRegression` and `root_mean_squared_error` (or `np.sqrt(mean_squared_error(...))`), fit a model on `(X_train, y_train)`, predict on `X_test`, and compute `rmse` and `r2_score(y_test, preds)`.',
    instructions: [
      'Instantiate `model = LinearRegression()` and call `model.fit(X_train, y_train)`.',
      'Compute `preds = model.predict(X_test)`.',
      'Evaluate RMSE and `r2_score(y_test, preds)`.',
    ],
    starterPrompt: 'from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error, r2_score\n\n# Fit, predict, and compute RMSE + R2',
    inputLabel: 'Scikit-learn regression code',
    inputPlaceholder: 'model = LinearRegression()\nmodel.fit(X_train, y_train)...',
    expectedOutputOrCriteria: 'Fits LinearRegression, calls predict(X_test), and computes RMSE and r2_score.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Fits LinearRegression', regexSource: 'LinearRegression\\(\\).*\\.fit\\(\\s*X_train\\s*,\\s*y_train\\s*\\)', flags: 's' },
        { label: 'Predicts on X_test', regexSource: '\\.predict\\(\\s*X_test\\s*\\)', flags: '' },
        { label: 'Computes RMSE', regexSource: '(root_mean_squared_error|sqrt\\(\\s*mean_squared_error)', flags: '' },
        { label: 'Computes r2_score', regexSource: 'r2_score\\(', flags: '' },
      ],
    },
    hints: [
      '`rmse = np.sqrt(mean_squared_error(y_test, preds))` or `root_mean_squared_error(y_test, preds)` puts error back in the target units.',
    ],
    solution:
      'import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error, r2_score\n\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\npreds = model.predict(X_test)\nrmse = np.sqrt(mean_squared_error(y_test, preds))\nr2 = r2_score(y_test, preds)',
    solutionExplanation: 'Reporting both unit-scaled error (RMSE) and variance explained (R-squared) gives clear insight into regression quality.',
  },
  {
    id: 'aiml-t9-p2',
    orderInTopic: 2,
    title: 'Compare MAE vs. RMSE Sensitivity to Large Errors',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-6',
    topicId: 'aiml-t9',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Compute Mean Absolute Error (MAE) directly and contrast how RMSE penalizes larger errors.',
    problemStatement:
      'For actual targets `y = [10, 20, 30]` and predictions `y_hat = [12, 18, 25]`, compute the exact Mean Absolute Error (`MAE`) as a decimal rounded to 1 decimal place (e.g. `2.5`).',
    instructions: [
      'Enter ONLY the numeric MAE value (to 1 decimal place).',
    ],
    inputLabel: 'Exact MAE value',
    inputPlaceholder: 'e.g., 3.0',
    expectedOutputOrCriteria: 'Exact Mean Absolute Error of |10-12|, |20-18|, |30-25|.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['3', '3.0'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Absolute errors are `|10-12|=2`, `|20-18|=2`, and `|30-25|=5`. Now take their average.',
    ],
    solution: '3.0',
    solutionExplanation: 'Absolute errors are 2, 2, and 5; their mean is `(2 + 2 + 5) / 3 = 3.0`.',
  },
  {
    id: 'aiml-t10-p1',
    orderInTopic: 1,
    title: 'Compute Precision and Recall from a Confusion Matrix',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-6',
    topicId: 'aiml-t10',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 7,
    learningObjective: 'Derive precision, recall, and F1 intuition directly from TP, FP, FN, and TN counts.',
    problemStatement:
      'A fraud classifier evaluates 100 transactions: `TP = 18`, `FP = 2`, `FN = 6`, `TN = 74`. Compute **Precision** (`TP / (TP + FP)`) and **Recall** (`TP / (TP + FN)`) as decimals separated by a comma (e.g. `0.80, 0.60`).',
    instructions: [
      'Reply ONLY with `Precision, Recall` as two decimals (e.g. `0.90, 0.75`).',
    ],
    inputLabel: 'Precision, Recall',
    inputPlaceholder: 'e.g., 0.90, 0.75',
    expectedOutputOrCriteria: 'Exact Precision (18/20 = 0.90) and Recall (18/24 = 0.75).',
    validation: {
      kind: 'exact_output',
      expectedValues: ['0.90, 0.75', '0.9, 0.75', '0.90,0.75', '0.9,0.75'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Precision = `18 / (18 + 2)`. Recall = `18 / (18 + 6)`.',
    ],
    solution: '0.90, 0.75',
    solutionExplanation: 'Out of 20 fraud alerts, 18 were genuine fraud (`0.90` precision); out of 24 actual fraud cases, 18 were caught (`0.75` recall).',
  },
  {
    id: 'aiml-t10-p2',
    orderInTopic: 2,
    title: 'Select Precision vs. Recall Priority for Medical Screening',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-6',
    topicId: 'aiml-t10',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Align classification threshold and metric choice with asymmetric real-world error costs.',
    problemStatement:
      'A clinic builds a binary screening model to flag patients who need an urgent follow-up test for a serious treatable condition. Should the clinic prioritize higher **Recall** or higher **Precision**, and how does lowering the probability threshold affect false negatives?',
    instructions: [
      'Select Recall because missing a sick patient (False Negative) carries much higher risk than a follow-up test.',
      'Explain that lowering the decision threshold flags more positives, reducing False Negatives (increasing Recall) while typically adding some False Positives.',
    ],
    inputLabel: 'Metric & threshold reasoning',
    inputPlaceholder: 'Prioritize Recall because... Lowering the threshold...',
    expectedOutputOrCriteria: 'Prioritizes Recall to minimize false negatives and explains threshold lowering effect.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Prioritizes Recall', regexSource: 'recall', flags: 'i' },
        { label: 'Mentions minimizing False Negatives', regexSource: 'false negative', flags: 'i' },
        { label: 'Explains lowering threshold', regexSource: 'lower.*threshold|threshold.*lower|decrease.*threshold', flags: 'is' },
      ],
    },
    hints: [
      'Ask: which error is more dangerous here—an unnecessary follow-up screening (FP) or sending a sick patient home undetected (FN)?',
    ],
    solution:
      'Prioritize Recall because a False Negative (missing a patient with the condition) is far costlier than a False Positive (running an extra confirmatory test). Lowering the decision probability threshold (e.g., from 0.5 to 0.3) classifies more borderline cases as positive, reducing False Negatives and raising Recall.',
    solutionExplanation: 'Mapping false-positive vs. false-negative costs guides both metric selection and probability threshold tuning.',
  },

  // Stage 7: Unsupervised Learning and Model Improvement
  {
    id: 'aiml-t11-p1',
    orderInTopic: 1,
    title: 'Prepare Data for K-Means & PCA with Feature Scaling',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-7',
    topicId: 'aiml-t11',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Combine `StandardScaler`, `PCA`, and `KMeans` properly because distance/variance algorithms depend on feature scale.',
    problemStatement:
      'Write a scikit-learn `Pipeline` named `cluster_pipe` that standardizes features with `StandardScaler()`, reduces dimensions to 2 components with `PCA(n_components=2)`, and clusters into 4 segments with `KMeans(n_clusters=4, random_state=42)`.',
    instructions: [
      'Build `Pipeline([(\'scaler\', StandardScaler()), (\'pca\', PCA(n_components=2)), (\'kmeans\', KMeans(n_clusters=4, random_state=42))])`.',
      'Fit and predict cluster IDs with `cluster_pipe.fit_predict(X)`.',
    ],
    starterPrompt: 'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nfrom sklearn.cluster import KMeans\n\n# Create cluster_pipe and call fit_predict(X)',
    inputLabel: 'Unsupervised clustering pipeline',
    inputPlaceholder: 'cluster_pipe = Pipeline([...])\nlabels = cluster_pipe.fit_predict(X)',
    expectedOutputOrCriteria: 'Chains StandardScaler, PCA(n_components=2), and KMeans(n_clusters=4) in Pipeline.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Standardizes with StandardScaler', regexSource: 'StandardScaler\\(\\)', flags: '' },
        { label: 'Reduces with PCA(n_components=2)', regexSource: 'PCA\\(\\s*n_components\\s*=\\s*2', flags: '' },
        { label: 'Clusters with KMeans(n_clusters=4)', regexSource: 'KMeans\\(\\s*n_clusters\\s*=\\s*4', flags: '' },
        { label: 'Runs fit_predict', regexSource: 'fit_predict\\s*\\(', flags: '' },
      ],
    },
    hints: [
      'Unscaled features with large magnitudes (e.g., annual salary) dominate Euclidean distance in K-Means and variance in PCA unless scaled first.',
    ],
    solution:
      'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nfrom sklearn.cluster import KMeans\n\ncluster_pipe = Pipeline([\n    (\'scaler\', StandardScaler()),\n    (\'pca\', PCA(n_components=2)),\n    (\'kmeans\', KMeans(n_clusters=4, random_state=42)),\n])\nlabels = cluster_pipe.fit_predict(X)',
    solutionExplanation: 'Scaling before PCA and K-Means ensures every feature contributes equitably to variance and cluster distances.',
  },
  {
    id: 'aiml-t11-p2',
    orderInTopic: 2,
    title: 'Choose DBSCAN vs. K-Means for Non-Spherical Noise Clusters',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-7',
    topicId: 'aiml-t11',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Compare K-Means vs. DBSCAN behavior on arbitrary cluster shapes and noisy outlier points.',
    problemStatement:
      'A geospatial dataset contains crescent-shaped delivery hotspots plus scattered random GPS noise points, and you do not know how many hotspots exist beforehand. Should you use K-Means or DBSCAN, and why?',
    instructions: [
      'Recommend DBSCAN.',
      'Cite two advantages: discovers arbitrary/non-spherical cluster shapes without fixing K upfront, and isolates sparse noise points as outliers (`-1`).',
    ],
    inputLabel: 'Clustering algorithm selection',
    inputPlaceholder: 'Use DBSCAN because...',
    expectedOutputOrCriteria: 'Selects DBSCAN citing arbitrary shapes, automatic cluster count, and noise/outlier handling.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Recommends DBSCAN', regexSource: 'dbscan', flags: 'i' },
        { label: 'Mentions arbitrary shapes or unknown K', regexSource: 'shape|crescent|arbitrary|unknown|number of clusters', flags: 'i' },
        { label: 'Mentions noise/outlier handling', regexSource: 'noise|outlier|-1', flags: 'i' },
      ],
    },
    hints: [
      'K-Means assumes round (convex) clusters and forces every outlier into its nearest centroid.',
    ],
    solution:
      'Choose DBSCAN. Unlike K-Means—which assumes spherical clusters, requires specifying `k` upfront, and pulls outliers into centroids—DBSCAN groups dense arbitrary/crescent shapes automatically without pre-setting cluster count and labels sparse GPS noise points as outliers (`-1`).',
    solutionExplanation: 'Matching clustering assumptions to geometry and noise avoids distorted centroids.',
  },
  {
    id: 'aiml-t12-p1',
    orderInTopic: 1,
    title: 'Configure GridSearchCV with PR-AUC for an Imbalanced Dataset',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-7',
    topicId: 'aiml-t12',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Tune hyperparameters using cross-validation and an imbalance-aware scoring metric.',
    problemStatement:
      'In a fraud dataset with only 1.5% positive rows, accuracy is misleading (`98.5%` by always predicting 0). Configure `GridSearchCV` over `pipe` and `param_grid` using 5-fold CV and `scoring=\'average_precision\'` (PR-AUC).',
    instructions: [
      'Instantiate `GridSearchCV(pipe, param_grid, cv=5, scoring=\'average_precision\')`.',
      'Fit on `(X_train, y_train)` and inspect `best_params_` or `best_score_`.',
    ],
    starterPrompt: 'from sklearn.model_selection import GridSearchCV\n\n# Configure GridSearchCV with cv=5 and PR-AUC scoring',
    inputLabel: 'Imbalanced GridSearchCV code',
    inputPlaceholder: 'search = GridSearchCV(pipe, param_grid, cv=5, scoring=\'average_precision\')\nsearch.fit(X_train, y_train)',
    expectedOutputOrCriteria: 'Configures GridSearchCV with cv=5 and average_precision (or f1) scoring, fitted on X_train, y_train.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses GridSearchCV', regexSource: 'GridSearchCV\\s*\\(', flags: '' },
        { label: 'Sets 5-fold cross-validation', regexSource: 'cv\\s*=\\s*5', flags: '' },
        { label: 'Uses imbalance-aware scoring', regexSource: 'scoring\\s*=\\s*[\'"](average_precision|f1|recall)[\'"]', flags: '' },
        { label: 'Fits on training split only', regexSource: '\\.fit\\(\\s*X_train\\s*,\\s*y_train\\s*\\)', flags: '' },
      ],
    },
    hints: [
      'In scikit-learn, `scoring=\'average_precision\'` optimizes the area under the Precision-Recall curve (PR-AUC).',
    ],
    solution:
      'from sklearn.model_selection import GridSearchCV\n\nsearch = GridSearchCV(\n    estimator=pipe,\n    param_grid=param_grid,\n    cv=5,\n    scoring=\'average_precision\',\n)\nsearch.fit(X_train, y_train)\nprint(search.best_params_, search.best_score_)',
    solutionExplanation: 'Tuning with `average_precision` or `f1` prevents hyperparameter search from picking models that ignore rare minority positives.',
  },
  {
    id: 'aiml-t12-p2',
    orderInTopic: 2,
    title: 'Design Domain-Driven Features for Churn Prediction',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-7',
    topicId: 'aiml-t12',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Engineer predictive behavioral ratio and trend features without introducing target leakage.',
    problemStatement:
      'You have raw subscription event logs (`login_timestamps`, `support_tickets`, `account_age_days`, `cancellation_date`) to predict whether an active user will churn next month. Propose 3 useful engineered features and name 1 leakage trap to avoid.',
    instructions: [
      'Propose 3 behavioral or ratio features computable strictly before the prediction date.',
      'Flag `cancellation_date` (or post-churn events) as target leakage if included.',
    ],
    inputLabel: 'Feature engineering & leakage check',
    inputPlaceholder: 'Features: 1... 2... 3...\nLeakage risk: ...',
    expectedOutputOrCriteria: 'Proposes 3 safe temporal/ratio features and explicitly excludes cancellation_date leakage.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Proposes recency/frequency features (e.g. logins in past 7 vs 30 days, days since last login)',
        'Proposes normalized ratios (e.g. support tickets per month of account age)',
        'Uses point-in-time historical windows strictly before the prediction cutoff',
        'Identifies `cancellation_date` or post-outcome signals as target leakage to exclude',
      ],
    },
    hints: [
      'Trends like "logins in last 7 days divided by previous 30-day average" capture disengagement well.',
    ],
    solution:
      'Engineered features:\n1. `days_since_last_login`: measures recent disengagement.\n2. `login_trend_7d_vs_30d`: ratio of recent weekly activity vs. 30-day baseline.\n3. `tickets_per_30_days`: support friction normalized by `account_age_days`.\nLeakage trap: exclude `cancellation_date` or any cancellation-flow ticket tags created after the churn event.',
    solutionExplanation: 'Point-in-time feature engineering delivers major accuracy gains while avoiding fatal future-data leakage.',
  },

  // Stage 8: Advanced Machine Learning
  {
    id: 'aiml-t13-p1',
    orderInTopic: 1,
    title: 'Compare Bagging (Random Forest) vs. Boosting (XGBoost / LightGBM)',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-8',
    topicId: 'aiml-t13',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Contrast parallel variance reduction in bagging with sequential residual correction in gradient boosting.',
    problemStatement:
      'Explain the core architectural difference between **Bagging** (Random Forest) and **Gradient Boosting** (XGBoost/LightGBM), noting how trees are trained and which error component (variance vs. bias) each primarily targets.',
    instructions: [
      'Explain that Bagging trains deep trees independently in parallel on bootstrap samples to reduce variance.',
      'Explain that Boosting trains shallow trees sequentially, each correcting residual errors of prior trees to reduce bias.',
    ],
    inputLabel: 'Ensemble comparison',
    inputPlaceholder: 'Bagging trains trees in parallel... Boosting trains sequentially...',
    expectedOutputOrCriteria: 'Contrasts parallel bootstrap bagging (variance) vs sequential error-correcting boosting (bias).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Describes parallel/independent bagging', regexSource: 'parallel|independent|bootstrap', flags: 'i' },
        { label: 'Describes sequential boosting on residuals/errors', regexSource: 'sequential.*(error|residual)|(error|residual).*sequential', flags: 'is' },
        { label: 'Mentions variance vs bias', regexSource: 'variance.*bias|bias.*variance', flags: 'is' },
      ],
    },
    hints: [
      'Think: why can Random Forest trees be trained on 8 CPU cores simultaneously without waiting for earlier trees?',
    ],
    solution:
      'Bagging (Random Forest) trains independent deep trees in parallel on bootstrap subsets of rows and features, averaging predictions to sharply reduce variance. Gradient Boosting (XGBoost/LightGBM) builds shallow trees sequentially where each new tree fits the residual errors left by the ensemble so far, reducing bias and achieving strong tabular accuracy when tuned with early stopping.',
    solutionExplanation: 'Understanding bagging vs. boosting helps you pick robust baselines and diagnose overfitting vs. underfitting.',
  },
  {
    id: 'aiml-t13-p2',
    orderInTopic: 2,
    title: 'Configure Gradient Boosting with Early Stopping',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-8',
    topicId: 'aiml-t13',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Prevent boosted tree ensembles from memorizing training noise using a validation `eval_set` and early stopping.',
    problemStatement:
      'Configure an `XGBClassifier` with `n_estimators=1000`, `learning_rate=0.05`, and `early_stopping_rounds=20`, then fit it on `(X_train, y_train)` passing `eval_set=[(X_val, y_val)]`.',
    instructions: [
      'Set `early_stopping_rounds=20` and `learning_rate=0.05`.',
      'Pass `eval_set=[(X_val, y_val)]` into `.fit(...)`.',
    ],
    starterPrompt: 'from xgboost import XGBClassifier\n\n# Instantiate and fit with early stopping on X_val, y_val',
    inputLabel: 'XGBoost early stopping code',
    inputPlaceholder: 'model = XGBClassifier(n_estimators=1000, learning_rate=0.05, early_stopping_rounds=20)...',
    expectedOutputOrCriteria: 'Configures XGBClassifier with learning_rate, early_stopping_rounds, and eval_set during fit.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Instantiates XGBClassifier', regexSource: 'XGBClassifier\\s*\\(', flags: '' },
        { label: 'Sets early_stopping_rounds', regexSource: 'early_stopping_rounds\\s*=', flags: '' },
        { label: 'Passes eval_set with validation data', regexSource: 'eval_set\\s*=\\s*\\[\\s*\\(\\s*X_val\\s*,\\s*y_val\\s*\\)', flags: '' },
      ],
    },
    hints: [
      'Early stopping monitors validation loss at each boosting round and halts when validation stops improving for 20 rounds.',
    ],
    solution:
      'from xgboost import XGBClassifier\n\nmodel = XGBClassifier(\n    n_estimators=1000,\n    learning_rate=0.05,\n    early_stopping_rounds=20,\n    random_state=42,\n)\nmodel.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)',
    solutionExplanation: 'Early stopping automatically selects the optimal number of boosting rounds without wasting compute or overfitting.',
  },
  {
    id: 'aiml-t14-p1',
    orderInTopic: 1,
    title: 'Explain a Single Loan Denial Using SHAP Values',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-8',
    topicId: 'aiml-t14',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Distinguish global feature importance from local SHAP prediction explanations.',
    problemStatement:
      'A loan model gives applicant #402 a denial score. Base value = `0.30` (probability of default). SHAP contributions for applicant #402 are: `debt_to_income = +0.28`, `missed_payments = +0.17`, `annual_savings = -0.09`. What is the local explanation for this specific applicant, and how does this differ from global permutation importance?',
    instructions: [
      'Sum the base value and SHAP values (`0.66`) and name the top two factors pushing risk higher.',
      'Contrast local per-prediction explanations (SHAP for #402) vs. global model-wide importance.',
    ],
    inputLabel: 'Local vs global explainability analysis',
    inputPlaceholder: 'For applicant #402, predicted risk is... Unlike global importance...',
    expectedOutputOrCriteria: 'Sums SHAP contributions (~0.66), identifies debt_to_income + missed_payments, and contrasts local vs global scope.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies top positive risk drivers', regexSource: 'debt_to_income.*missed_payments|missed_payments.*debt_to_income', flags: 'is' },
        { label: 'Computes summed prediction ~0.66', regexSource: '0\\.66', flags: '' },
        { label: 'Contrasts local vs global importance', regexSource: 'local.*global|global.*local', flags: 'is' },
      ],
    },
    hints: [
      'Additive SHAP property: `base_value + sum(shap_values) = prediction` (`0.30 + 0.28 + 0.17 - 0.09`).',
    ],
    solution:
      'Applicant #402 has a predicted default risk of `0.30 + 0.28 + 0.17 - 0.09 = 0.66`. Locally, high `debt_to_income` (+0.28) and `missed_payments` (+0.17) drove the risk upward while `annual_savings` (-0.09) softened it. Unlike global importance—which ranks features across the whole dataset—SHAP provides exact local attribution for an individual decision.',
    solutionExplanation: 'Local SHAP explanations let regulated applications justify individual decisions transparently.',
  },
  {
    id: 'aiml-t14-p2',
    orderInTopic: 2,
    title: 'Audit Proxy Bias After Removing Protected Attributes',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-8',
    topicId: 'aiml-t14',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Identify proxy variables and verify subgroup fairness metrics beyond simply deleting sensitive columns.',
    problemStatement:
      'A hiring model removes the `gender` and `age` columns, yet subgroup approval rates remain heavily skewed because `postal_code` and `graduation_year` act as proxies. Outline three steps to audit and mitigate unfair model behavior responsibly.',
    instructions: [
      'Explain why "fairness through unawareness" (dropping sensitive columns) fails due to proxy correlations.',
      'Propose subgroup disparity evaluation (e.g., false negative/positive parity across held-out slices) and data/proxy auditing.',
    ],
    inputLabel: 'Responsible AI audit plan',
    inputPlaceholder: 'Dropping protected columns fails because of proxy features... Audit steps: ...',
    expectedOutputOrCriteria: 'Identifies proxy leakage, evaluates subgroup error metrics, and audits biased historical training labels.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Explains why removing protected attributes alone fails when proxy features remain',
        'Measures subgroup performance disparities (selection rate, TPR/FPR gaps) on held-out data',
        'Audits historical label bias and reviews proxy feature correlations',
        'Includes human oversight and ongoing post-deployment fairness monitoring',
      ],
    },
    hints: [
      'Removing a column does not erase patterns embedded in correlated features like ZIP code or school year.',
    ],
    solution:
      '1. Recognize that dropping `gender`/`age` fails when correlated proxies (`postal_code`, `graduation_year`) reconstruct them.\n2. Evaluate disaggregated fairness metrics (approval rates, TPR, and FPR across protected groups) on validation data.\n3. Audit historical training labels for bias, remove or debias unjust proxy features, and maintain human review for consequential decisions.',
    solutionExplanation: 'Responsible AI requires measuring actual subgroup outcomes rather than assuming blindness equals fairness.',
  },

  // Stage 9: Deep Learning and AI Specializations
  {
    id: 'aiml-t15-p1',
    orderInTopic: 1,
    title: 'Define a Multi-Layer Neural Network in PyTorch',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-9',
    topicId: 'aiml-t15',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Build a feedforward neural network subclassing `nn.Module` with `Linear` layers and `ReLU` activations.',
    problemStatement:
      'Write a PyTorch `nn.Module` named `TabularNet` with an input size of `16`, a hidden layer of `32` units with `nn.ReLU()`, and an output layer producing `1` logit (no final sigmoid so `BCEWithLogitsLoss` can be used).',
    instructions: [
      'Inherit from `nn.Module` and call `super().__init__()`.',
      'Define `nn.Linear(16, 32)`, `nn.ReLU()`, and `nn.Linear(32, 1)`.',
      'Implement `forward(self, x)` returning the final logit tensor.',
    ],
    starterPrompt: 'import torch.nn as nn\n\nclass TabularNet(nn.Module):\n    # Define __init__ and forward\n',
    inputLabel: 'PyTorch nn.Module code',
    inputPlaceholder: 'class TabularNet(nn.Module): ...',
    expectedOutputOrCriteria: 'Subclasses nn.Module with Linear(16,32), ReLU, Linear(32,1), and forward(self, x).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Inherits from nn.Module and calls super().__init__()', regexSource: 'class\\s+TabularNet\\(\\s*nn\\.Module\\s*\\).*super\\(\\)\\.__init__\\(\\)', flags: 's' },
        { label: 'Defines Linear(16, 32) and Linear(32, 1)', regexSource: 'nn\\.Linear\\(\\s*16\\s*,\\s*32\\s*\\).*nn\\.Linear\\(\\s*32\\s*,\\s*1\\s*\\)', flags: 's' },
        { label: 'Includes ReLU activation', regexSource: 'ReLU', flags: '' },
        { label: 'Implements forward(self, x)', regexSource: 'def\\s+forward\\(\\s*self\\s*,\\s*x\\s*\\)', flags: '' },
      ],
    },
    hints: [
      'You can compose layers inside `self.net = nn.Sequential(nn.Linear(16, 32), nn.ReLU(), nn.Linear(32, 1))`.',
    ],
    solution:
      'import torch.nn as nn\n\nclass TabularNet(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.net = nn.Sequential(\n            nn.Linear(16, 32),\n            nn.ReLU(),\n            nn.Linear(32, 1),\n        )\n\n    def forward(self, x):\n        return self.net(x)',
    solutionExplanation: 'Leaving raw logits at the output allows `BCEWithLogitsLoss` to combine sigmoid and binary cross-entropy stably.',
  },
  {
    id: 'aiml-t15-p2',
    orderInTopic: 2,
    title: 'Fix Missing zero_grad() in a PyTorch Training Loop',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-9',
    topicId: 'aiml-t15',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Understand gradient accumulation vs. resetting gradients between mini-batches during backpropagation.',
    problemStatement:
      'In the PyTorch training loop below, loss oscillates wildly after a few batches:\n```python\nfor x, y in loader:\n    loss = loss_fn(model(x), y)\n    loss.backward()\n    optimizer.step()\n```\nWhat critical call is missing, why does omitting it break training, and where should it go?',
    instructions: [
      'Name `optimizer.zero_grad()`.',
      'Explain that PyTorch accumulates gradients across batches unless cleared before `loss.backward()`.',
    ],
    inputLabel: 'Training loop bug fix',
    inputPlaceholder: 'Missing optimizer.zero_grad() because...',
    expectedOutputOrCriteria: 'Identifies missing optimizer.zero_grad() and explains PyTorch gradient accumulation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Calls optimizer.zero_grad()', regexSource: 'optimizer\\.zero_grad\\(\\)', flags: '' },
        { label: 'Explains gradient accumulation', regexSource: 'accumulat|add up|sum|previous', flags: 'i' },
      ],
    },
    hints: [
      'By default, `.backward()` adds new gradients into `.grad` buffers rather than overwriting them.',
    ],
    solution:
      '`optimizer.zero_grad()` is missing at the start of each batch (before `loss.backward()`). Without it, PyTorch accumulates gradients from all previous mini-batches into `.grad`, causing optimizer steps to explode or overshoot.',
    solutionExplanation: 'The canonical PyTorch step sequence is `optimizer.zero_grad()` -> `loss = ...` -> `loss.backward()` -> `optimizer.step()`.',
  },
  {
    id: 'aiml-t16-p1',
    orderInTopic: 1,
    title: 'Design a Time-Series Split & Text Vectorization Pipeline',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-9',
    topicId: 'aiml-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Apply domain-specific preprocessing rules across NLP (`TfidfVectorizer`), CV (CNNs), and time-series forecasting.',
    problemStatement:
      'A teammate uses random `train_test_split(..., shuffle=True)` on daily retail sales forecasting data (2022–2025) and applies `TfidfVectorizer().fit_transform(all_reviews)` before splitting a text classification dataset. Identify both mistakes and state the right fixes.',
    instructions: [
      'Fix time-series splitting: preserve chronological order (`TimeSeriesSplit` or cutoff date, `shuffle=False`) so future days do not leak into predicting past days.',
      'Fix NLP TF-IDF fitting: fit `TfidfVectorizer` strictly on `X_train`, then `.transform(X_test)`.',
    ],
    inputLabel: 'Specialization pipeline fixes',
    inputPlaceholder: '1. Time-series fix: ... 2. NLP TF-IDF fix: ...',
    expectedOutputOrCriteria: 'Requires chronological/TimeSeriesSplit for forecasting and train-only TfidfVectorizer fitting for NLP.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses chronological / TimeSeriesSplit without random shuffle', regexSource: 'chronolog|TimeSeriesSplit|shuffle\\s*=\\s*False|future', flags: 'i' },
        { label: 'Fits TfidfVectorizer only on training data', regexSource: 'TfidfVectorizer|train.*transform|fit.*train', flags: 'i' },
      ],
    },
    hints: [
      'Randomly shuffling time series lets Tuesday\'s sales help predict Monday\'s sales!',
    ],
    solution:
      '1. Time-series mistake: random shuffling leaks future observations into past predictions. Use chronological cutoff splits (`shuffle=False`) or `TimeSeriesSplit`.\n2. NLP mistake: fitting `TfidfVectorizer` on all reviews leaks test vocabulary and IDF weights. Always put `TfidfVectorizer()` inside a `Pipeline` fitted solely on `X_train`.',
    solutionExplanation: 'Specialized AI domains (NLP, CV, time series) each introduce unique leakage pitfalls beyond standard tabular splits.',
  },
  {
    id: 'aiml-t16-p2',
    orderInTopic: 2,
    title: 'Explain Why CNNs Outperform Dense Networks on Images',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-9',
    topicId: 'aiml-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Articulate weight sharing, local spatial filters, and translation equivariance in Convolutional Neural Networks.',
    problemStatement:
      'Why is flattening a `224x224x3` photo directly into a dense Multi-Layer Perceptron ineffective compared to using a Convolutional Neural Network (CNN)?',
    instructions: [
      'Note the huge parameter explosion of dense layers over `150,528` pixels.',
      'Explain how CNN convolutional kernels share weights across locations to detect local spatial edges/textures regardless of position.',
    ],
    inputLabel: 'CNN architecture advantage',
    inputPlaceholder: 'Flattening loses spatial structure and creates massive parameters... CNNs use shared kernels...',
    expectedOutputOrCriteria: 'Notes parameter explosion, loss of 2D spatial structure, and CNN shared local filters.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Mentions parameter explosion or overfitting', regexSource: 'parameter|weight|overfit', flags: 'i' },
        { label: 'Mentions spatial structure or shared local filters/kernels', regexSource: 'spatial|local|filter|kernel|shared weights', flags: 'i' },
      ],
    },
    hints: [
      'Think about two things: parameter count (`150k * hidden_units`) and whether a cat shifted 10 pixels right still looks like a cat.',
    ],
    solution:
      'Flattening a `224x224x3` image discards 2D spatial neighborhood structure and requires tens of millions of weights in the first dense layer, leading to severe overfitting. CNNs slide small shared filter kernels across the image, learning translation-invariant edges and textures with dramatically fewer parameters.',
    solutionExplanation: 'Exploiting spatial locality via weight-sharing kernels makes Computer Vision tractable and generalizable.',
  },

  // Stage 10: Model Deployment and MLOps
  {
    id: 'aiml-t17-p1',
    orderInTopic: 1,
    title: 'Build a FastAPI Inference Endpoint with Pydantic Input Validation',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-10',
    topicId: 'aiml-t17',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Serve a serialized scikit-learn pipeline behind a validated FastAPI `/predict` JSON endpoint.',
    problemStatement:
      'Write a FastAPI `POST /predict` endpoint accepting a Pydantic model `HouseFeatures(sqft: float, bedrooms: int)`, loading a pre-loaded `model` (from `joblib.load`), and returning `{"predicted_price": float(pred)}`.',
    instructions: [
      'Define `class HouseFeatures(BaseModel)` with `sqft: float` and `bedrooms: int`.',
      'Create `@app.post(\'/predict\')` taking `payload: HouseFeatures` and calling `model.predict([[payload.sqft, payload.bedrooms]])[0]`.',
    ],
    starterPrompt: 'from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n# Define HouseFeatures and POST /predict',
    inputLabel: 'FastAPI prediction endpoint',
    inputPlaceholder: 'class HouseFeatures(BaseModel): ... @app.post(\'/predict\') ...',
    expectedOutputOrCriteria: 'Defines Pydantic BaseModel schema, POST /predict route, calls model.predict, and returns float JSON.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines HouseFeatures(BaseModel)', regexSource: 'class\\s+HouseFeatures\\(\\s*BaseModel\\s*\\)', flags: '' },
        { label: 'Decorates @app.post("/predict")', regexSource: '@app\\.post\\(\\s*[\'"]/predict[\'"]\\s*\\)', flags: '' },
        { label: 'Calls model.predict', regexSource: 'model\\.predict\\s*\\(', flags: '' },
        { label: 'Returns predicted_price JSON', regexSource: 'predicted_price', flags: '' },
      ],
    },
    hints: [
      'Always load `model = joblib.load(\'model.joblib\')` once at app startup rather than inside every HTTP request.',
    ],
    solution:
      'import joblib\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\nmodel = joblib.load(\'model.joblib\')\n\nclass HouseFeatures(BaseModel):\n    sqft: float\n    bedrooms: int\n\n@app.post(\'/predict\')\ndef predict(payload: HouseFeatures):\n    pred = model.predict([[payload.sqft, payload.bedrooms]])[0]\n    return {\'predicted_price\': float(pred)}',
    solutionExplanation: 'FastAPI + Pydantic validates feature types automatically and casts NumPy scalars cleanly to JSON floats.',
  },
  {
    id: 'aiml-t17-p2',
    orderInTopic: 2,
    title: 'Fix Training-Serving Preprocessing Skew in a Serialized Model',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-10',
    topicId: 'aiml-t17',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Eliminate training-serving skew by serializing the full preprocessing + estimator `Pipeline`.',
    problemStatement:
      'A notebook trains `StandardScaler` separately and saves ONLY the logistic regression model with `joblib.dump(clf, "clf.joblib")`. In production, FastAPI passes raw unscaled numbers directly to `clf.predict(...)`, yielding wildly wrong probabilities. What happened and what is the permanent architectural fix?',
    instructions: [
      'Identify training-serving skew (raw unscaled features fed to a model trained on scaled values).',
      'Save and load the entire `Pipeline([(\'scaler\', StandardScaler()), (\'clf\', LogisticRegression())])` as one artifact.',
    ],
    inputLabel: 'Serving skew diagnosis and fix',
    inputPlaceholder: 'Raw unscaled inputs create training-serving skew... Serialize the entire Pipeline...',
    expectedOutputOrCriteria: 'Identifies missing scaler / training-serving skew and serializes full scikit-learn Pipeline.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies unscaled input mismatch / skew', regexSource: 'skew|unscaled|scaler', flags: 'i' },
        { label: 'Serializes the full Pipeline artifact', regexSource: 'pipeline', flags: 'i' },
      ],
    },
    hints: [
      'If preprocessing and the model are saved in one `Pipeline`, can FastAPI forget to apply scaling?',
    ],
    solution:
      'Because only `clf` was saved without the `StandardScaler`, the API passes raw unscaled inputs into weights calibrated for zero-mean unit-variance features (training-serving skew). Fix it permanently by wrapping `StandardScaler` and `LogisticRegression` into a single scikit-learn `Pipeline` and serializing that entire pipeline with `joblib.dump`.',
    solutionExplanation: 'Bundling preprocessing and inference into one serialized `Pipeline` guarantees identical transformations in training and production.',
  },
  {
    id: 'aiml-t18-p1',
    orderInTopic: 1,
    title: 'Distinguish Data Drift vs. Concept Drift in Production ML',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-10',
    topicId: 'aiml-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Monitor live ML systems for input distribution shifts vs. changing target relationships.',
    problemStatement:
      'Six months after deploying an e-commerce fraud model: (Case A) A new marketing campaign brings many mobile users from a new region with unfamiliar device/IP feature distributions (`P(X)` shifts). (Case B) Fraudsters invent a brand-new scam pattern so previously safe feature combinations now indicate fraud (`P(Y|X)` shifts). Identify which is Data Drift vs. Concept Drift and how monitoring catches each.',
    instructions: [
      'Label Case A as Data Drift (`P(X)` change) caught via feature distribution monitoring.',
      'Label Case B as Concept Drift (`P(Y|X)` change) caught via delayed ground-truth precision/recall monitoring and retraining.',
    ],
    inputLabel: 'Production drift classification',
    inputPlaceholder: 'Case A is Data Drift... Case B is Concept Drift...',
    expectedOutputOrCriteria: 'Correctly classifies Data Drift vs Concept Drift and explains monitoring signals.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps Case A to Data Drift', regexSource: 'Case A.*Data\\s*Drift|Data\\s*Drift.*Case A', flags: 'is' },
        { label: 'Maps Case B to Concept Drift', regexSource: 'Case B.*Concept\\s*Drift|Concept\\s*Drift.*Case B', flags: 'is' },
        { label: 'Mentions feature distributions vs ground-truth labels/retraining', regexSource: 'retrain|ground-?truth|distribution', flags: 'i' },
      ],
    },
    hints: [
      'Data Drift changes *what inputs arrive* (`X`); Concept Drift changes *what those inputs mean* (`Y | X`).',
    ],
    solution:
      'Case A is Data Drift (`P(X)` changes): incoming input feature distributions shift due to new user demographics, which automated feature-drift checks detect immediately even without labels. Case B is Concept Drift (`P(Y|X)` changes): the relationship between features and fraud changed, requiring delayed ground-truth label monitoring, precision/recall tracking, and model retraining on fresh labeled data.',
    solutionExplanation: 'Monitoring both input distributions and delayed label accuracy ensures ML reliability long after launch day.',
  },
  {
    id: 'aiml-t18-p2',
    orderInTopic: 2,
    title: 'Design a Reproducible MLOps Experiment & Rollback Checklist',
    domainId: 'ai-machine-learning',
    stageId: 'aiml-stage-10',
    topicId: 'aiml-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Guarantee experiment reproducibility, artifact versioning, and safe model rollback in production.',
    problemStatement:
      'Your team wants to promote `model_v4` into production to replace `model_v3`. Write a concise MLOps readiness checklist covering reproducibility, versioning, shadow/canary validation, and rollback.',
    instructions: [
      'Cover code, dataset hash/version, hyperparameters, and random seed tracking.',
      'Cover gated offline/shadow evaluation before 100% traffic cutover and instant rollback to `model_v3`.',
    ],
    inputLabel: 'MLOps promotion checklist',
    inputPlaceholder: '- Reproducibility: Git commit, dataset version, seed...\n- Rollout & rollback: ...',
    expectedOutputOrCriteria: 'Covers artifact/data/code versioning, offline + canary validation, and fast rollback.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Logs Git commit, dataset version/snapshot, hyperparameters, and random seeds for reproducibility',
        'Stores versioned model artifact alongside preprocessing pipeline in a registry',
        'Validates `model_v4` against `model_v3` on held-out/slice benchmarks plus shadow or canary rollout',
        'Maintains instant rollback capability to `model_v3` if latency or error rate spikes',
      ],
    },
    hints: [
      'If `model_v4` degrades latency or accuracy at 5% traffic, how fast can you revert to `model_v3`?',
    ],
    solution:
      '1. Reproducibility: log exact Git SHA, dataset version, preprocessing config, random seed, and metrics in experiment tracking.\n2. Registry: tag `model_v4` as an immutable pipeline artifact while preserving `model_v3`.\n3. Gated Rollout: compare `model_v4` vs `model_v3` on slice benchmarks, then deploy via shadow/canary traffic (e.g. 5%).\n4. Rollback: keep `model_v3` warm so traffic shifts back immediately if latency, drift, or error thresholds trip.',
    solutionExplanation: 'Treating ML models like versioned software releases makes continuous improvement safe in production.',
  },
];
