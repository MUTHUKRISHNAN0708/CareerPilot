import { TopicPracticeExercise } from './types';

export const DATA_BI_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  // Stage 1: Introduction to Data Analytics
  {
    id: 'data-t1-p1',
    orderInTopic: 1,
    title: 'Classify Business Questions by Analytics Maturity Type',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-1',
    topicId: 'data-t1',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Distinguish descriptive, diagnostic, predictive, and prescriptive analytics using real business questions.',
    problemStatement:
      'Match each stakeholder question to Descriptive, Diagnostic, Predictive, or Prescriptive analytics:\n1. "What were our total sales by region last quarter?"\n2. "Why did regional checkout conversion drop 14% in March?"\n3. "Which customers are most likely to cancel next month?"\n4. "What discount offer should we send each at-risk segment to maximize retention ROI?"',
    instructions: [
      'Assign each numbered question to its exact analytics category.',
      'Briefly note what differentiates descriptive ("what happened") from diagnostic ("why").',
    ],
    inputLabel: 'Analytics type classification',
    inputPlaceholder: '1. Descriptive... 2. Diagnostic... 3. Predictive... 4. Prescriptive...',
    expectedOutputOrCriteria: 'Maps 1=Descriptive, 2=Diagnostic, 3=Predictive, 4=Prescriptive accurately.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies Descriptive analytics', regexSource: 'descriptive', flags: 'i' },
        { label: 'Identifies Diagnostic analytics', regexSource: 'diagnostic', flags: 'i' },
        { label: 'Identifies Predictive analytics', regexSource: 'predictive', flags: 'i' },
        { label: 'Identifies Prescriptive analytics', regexSource: 'prescriptive', flags: 'i' },
      ],
    },
    hints: [
      'Descriptive summarizes past facts; Diagnostic investigates root causes; Predictive forecasts outcomes; Prescriptive recommends actions.',
    ],
    solution:
      '1. Descriptive: summarizes historical sales ("what happened").\n2. Diagnostic: investigates root causes behind the March drop ("why did it happen").\n3. Predictive: forecasts future churn probability ("what is likely to happen").\n4. Prescriptive: recommends optimal retention actions ("what should we do").',
    solutionExplanation: 'Clarifying whether a stakeholder needs reporting, root-cause analysis, or forecasting shapes the entire analytical plan.',
  },
  {
    id: 'data-t1-p2',
    orderInTopic: 2,
    title: 'Distinguish Structured vs. Unstructured Datasets',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-1',
    topicId: 'data-t1',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Classify tabular relational data vs. unstructured text/media data sources.',
    problemStatement:
      'Consider four company artifacts: (A) A PostgreSQL `orders` table with fixed numeric and date columns, (B) Recorded customer support phone audio files, (C) A normalized CSV ledger of invoice amounts, (D) Unparsed PDF scan images of handwritten receipts. Which two letters represent **structured** data?',
    instructions: [
      'Reply ONLY with the two letters separated by a comma (e.g. A, C).',
    ],
    inputLabel: 'Structured data letters',
    inputPlaceholder: 'e.g., A, C',
    expectedOutputOrCriteria: 'Identifies tabular database/CSV sources as structured data.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['A, C', 'A,C', 'A C', 'C, A', 'C,A'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Structured data adheres to a consistent row-and-column schema.',
    ],
    solution: 'A, C',
    solutionExplanation: 'Relational tables (A) and consistent tabular CSV ledgers (C) follow predefined row/column schemas, unlike raw audio (B) and scanned images (D).',
  },

  // Stage 2: Spreadsheet Fundamentals
  {
    id: 'data-t2-p1',
    orderInTopic: 1,
    title: 'Write an Excel IF Formula Flagging High-Priority Orders',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-2',
    topicId: 'data-t2',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 6,
    learningObjective: 'Use Excel logical `IF` formulas with cell references cleanly.',
    problemStatement:
      'In an Excel sheet, column `C` holds Order Total starting at `C2`. Write an Excel formula for `D2` that returns `"Priority"` when `C2 >= 500` and `"Standard"` otherwise.',
    instructions: [
      'Begin the formula with `=IF(`. ',
      'Compare `C2>=500` and return `"Priority"` or `"Standard"`.',
    ],
    starterPrompt: '=IF( , , )',
    inputLabel: 'Excel IF formula',
    inputPlaceholder: '=IF(C2>=500, "Priority", "Standard")',
    expectedOutputOrCriteria: 'Valid Excel =IF(C2>=500, "Priority", "Standard") formula.',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        '=IF(C2>=500,"Priority","Standard")',
        '=IF(C2>=500, "Priority", "Standard")',
        '=IF(C2 >= 500, "Priority", "Standard")',
      ],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Syntax: `=IF(logical_test, value_if_true, value_if_false)`.',
    ],
    solution: '=IF(C2>=500, "Priority", "Standard")',
    solutionExplanation: 'Excel `IF` evaluates thresholds row-by-row so downstream PivotTables can group orders by tier.',
  },
  {
    id: 'data-t2-p2',
    orderInTopic: 2,
    title: 'Predict Excel COUNT vs. COUNTA Behavior on Mixed Cells',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-2',
    topicId: 'data-t2',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Distinguish numeric-only `COUNT` from non-empty `COUNTA` when auditing spreadsheet completeness.',
    problemStatement:
      'Cells `A1:A5` contain: `A1 = 100`, `A2 = "N/A"`, `A3 = 250`, `A4 = (blank)`, `A5 = "Pending"`. What values do `=COUNT(A1:A5)` and `=COUNTA(A1:A5)` return, written as `COUNT, COUNTA`?',
    instructions: [
      'Reply ONLY with two integers separated by a comma (for example: 1, 3).',
      'Remember `COUNT` counts numbers only, while `COUNTA` counts all non-blank cells.',
    ],
    inputLabel: 'COUNT, COUNTA outputs',
    inputPlaceholder: 'e.g., 2, 4',
    expectedOutputOrCriteria: 'Exact numeric counts for COUNT(A1:A5) and COUNTA(A1:A5).',
    validation: {
      kind: 'exact_output',
      expectedValues: ['2, 4', '2,4', '2 4'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Only `100` and `250` are numbers; four cells total are non-empty (`A4` is blank).',
    ],
    solution: '2, 4',
    solutionExplanation: '`COUNT` counts the 2 numeric cells (`100`, `250`), while `COUNTA` counts all 4 non-blank cells (numbers + text strings).',
  },
  {
    id: 'data-t3-p1',
    orderInTopic: 1,
    title: 'Write an XLOOKUP Formula with Missing-Key Fallback',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-2',
    topicId: 'data-t3',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 8,
    learningObjective: 'Enrich transaction tables in Excel using `XLOOKUP` with clean not-found handling.',
    problemStatement:
      'Cell `B2` contains a Product SKU. Look up `B2` in lookup range `Products!A2:A100` and return the matching unit price from `Products!C2:C100`, returning `"Not Found"` if missing.',
    instructions: [
      'Write an `=XLOOKUP(...)` formula.',
      'Supply `B2`, `Products!A2:A100`, `Products!C2:C100`, and `"Not Found"`.',
    ],
    starterPrompt: '=XLOOKUP( , , , )',
    inputLabel: 'Excel XLOOKUP formula',
    inputPlaceholder: '=XLOOKUP(B2, Products!A2:A100, Products!C2:C100, "Not Found")',
    expectedOutputOrCriteria: 'Uses XLOOKUP with lookup_value, lookup_array, return_array, and fallback text.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Calls =XLOOKUP', regexSource: '=\\s*XLOOKUP\\s*\\(', flags: 'i' },
        { label: 'Looks up B2 in Products!A2:A100', regexSource: 'B2.*Products!A2:A100', flags: 'i' },
        { label: 'Returns from Products!C2:C100 with Not Found fallback', regexSource: 'Products!C2:C100.*Not Found', flags: 'i' },
      ],
    },
    hints: [
      'The 4th argument of `XLOOKUP` is `[if_not_found]`, eliminating the need to wrap in `IFERROR`.',
    ],
    solution: '=XLOOKUP(B2, Products!A2:A100, Products!C2:C100, "Not Found")',
    solutionExplanation: '`XLOOKUP` avoids brittle column-index numbers and supports built-in fallback messages when a lookup key is absent.',
  },
  {
    id: 'data-t3-p2',
    orderInTopic: 2,
    title: 'Clean Messy Spreadsheet Text & Duplicate Records',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-2',
    topicId: 'data-t3',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Chain Excel text normalization (`TRIM`, `PROPER`/`LOWER`) before deduplication and PivotTable aggregation.',
    problemStatement:
      'An imported CRM export has `"  alice@Example.COM "`, `"Alice@example.com"`, and inconsistent spaces in customer city names like `"  new   york "`. Why does PivotTable grouping treat them as separate customers, and which Excel functions + workflow clean them?',
    instructions: [
      'Identify leading/trailing/extra spaces and mixed casing as the cause of duplicate PivotTable groups.',
      'Recommend `TRIM` (whitespace) and `LOWER` / `PROPER` (case normalization) before removing duplicates.',
    ],
    inputLabel: 'Spreadsheet cleaning steps',
    inputPlaceholder: 'PivotTables split groups due to... Apply TRIM() and LOWER()/PROPER()...',
    expectedOutputOrCriteria: 'Identifies whitespace/case differences and applies TRIM + LOWER/PROPER + Remove Duplicates.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses TRIM() for extra spaces', regexSource: 'TRIM', flags: 'i' },
        { label: 'Uses LOWER or PROPER for casing', regexSource: 'LOWER|PROPER|UPPER', flags: 'i' },
        { label: 'Mentions duplicates or pasting values before dedup', regexSource: 'duplicat', flags: 'i' },
      ],
    },
    hints: [
      '`TRIM("  new   york ")` collapses extra internal and outer spaces to `"new york"`.',
    ],
    solution:
      'Extra spaces and mixed letter casing prevent exact string matching, fragmenting PivotTables and causing VLOOKUP/XLOOKUP misses. Standardize emails with `=LOWER(TRIM(A2))` and city names with `=PROPER(TRIM(B2))`, paste values, and then run Remove Duplicates.',
    solutionExplanation: 'Standardizing whitespace and case before deduplicating prevents inflated customer counts in dashboards.',
  },

  // Stage 3: Statistics for Data Analytics
  {
    id: 'data-t4-p1',
    orderInTopic: 1,
    title: 'Distinguish Correlation vs. Causation in Product Metrics',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-3',
    topicId: 'data-t4',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Spot confounding variables when interpreting strong positive correlations.',
    problemStatement:
      'An analyst observes a strong positive correlation (`r = 0.84`) between "number of mobile push notifications received" and "monthly purchases" and tells leadership that blasting push notifications causes users to buy more. Why could this conclusion be wrong, and how would you test causation?',
    instructions: [
      'Identify a plausible confounding variable (e.g., highly active shoppers both opt into notifications and purchase more).',
      'Recommend a controlled A/B experiment (randomized test vs. control group) to measure causal lift.',
    ],
    inputLabel: 'Correlation vs causation critique',
    inputPlaceholder: 'Correlation does not prove causation because a confounder... Test with an A/B experiment...',
    expectedOutputOrCriteria: 'Identifies confounding engagement bias and recommends randomized A/B testing.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies confounding / reverse causality', regexSource: 'confound|active|engaged|reverse|causation', flags: 'i' },
        { label: 'Proposes controlled A/B experiment', regexSource: 'a/b|experiment|random|control group', flags: 'i' },
      ],
    },
    hints: [
      'Who tends to receive lots of order/promo notifications in the first place? Users who already love shopping!',
    ],
    solution:
      'Correlation (`r = 0.84`) does not prove causation due to confounding user engagement: highly active buyers trigger more notifications and also spend more. To test whether notifications actually cause extra purchases, run a randomized A/B test comparing a treatment group receiving notifications against a holdout control group.',
    solutionExplanation: 'Separating correlation from causation keeps analysts from recommending harmful spam campaigns.',
  },
  {
    id: 'data-t4-p2',
    orderInTopic: 2,
    title: 'Compute Percentage Growth and Variance Intuition',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-3',
    topicId: 'data-t4',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Calculate accurate period-over-period percentage change without base-value mixups.',
    problemStatement:
      'Monthly active users rose from `800` in January to `1,000` in February. What is the exact percentage growth (`(New - Old) / Old * 100`)? Write the number with a `%` sign (e.g. `20%`).',
    instructions: [
      'Enter ONLY the exact percentage (e.g., `25%`).',
    ],
    inputLabel: 'Percentage growth',
    inputPlaceholder: 'e.g., 25%',
    expectedOutputOrCriteria: 'Exact percentage increase from 800 to 1,000.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['25%', '25', '25.0%'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Divide the increase (`200`) by the starting January base (`800`).',
    ],
    solution: '25%',
    solutionExplanation: '`(1000 - 800) / 800 = 200 / 800 = 0.25`, which is a `25%` increase.',
  },

  // Stage 4: Data Visualization Fundamentals
  {
    id: 'data-t5-p1',
    orderInTopic: 1,
    title: 'Spot a Misleading Truncated Y-Axis Bar Chart',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-4',
    topicId: 'data-t5',
    difficulty: 'Beginner',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Identify visual distortion in bar charts and pick honest axes and chart types.',
    problemStatement:
      'A dashboard shows a bar chart comparing Customer Satisfaction: Team A = `94%` and Team B = `96%`, with the Y-axis starting at `93%`—making Team B\'s bar appear 3x taller than Team A\'s. Also, a pie chart displays 14 product categories with tiny slices. Critique both visuals and state how to fix them.',
    instructions: [
      'Explain why bar charts must start at zero (`0`) so bar heights stay proportional to values.',
      'Replace the 14-slice pie chart with a sorted horizontal bar chart.',
    ],
    inputLabel: 'Visualization critique',
    inputPlaceholder: '1. Truncated Y-axis exaggerates... Fix by starting bar axis at 0. 2. Replace 14-slice pie with...',
    expectedOutputOrCriteria: 'Flags truncated bar Y-axis (must start at 0) and replaces cluttered pie chart with sorted bar chart.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Flags bar chart Y-axis starting at 0', regexSource: 'zero|0', flags: 'i' },
        { label: 'Replaces 14-slice pie with bar chart', regexSource: 'bar\\s*chart', flags: 'i' },
        { label: 'Explains visual exaggeration / comparison clarity', regexSource: 'exaggerat|mislead|distort|propor|readab', flags: 'i' },
      ],
    },
    hints: [
      'Human eyes judge bar charts by length ratio; if the baseline is 93 instead of 0, a 2-point gap looks like 300%!',
    ],
    solution:
      '1. Truncating the bar chart Y-axis at 93% exaggerates a minor 2-point difference into a 3x visual gap; bar charts encode length and must start at `0` (or switch to a dot/lollipop plot if zooming into narrow differences).\n2. Pie charts break down past 4–5 slices; replace the 14-category pie chart with a descending horizontal bar chart so readers can compare values cleanly.',
    solutionExplanation: 'Honest scales and clean bar comparisons build executive trust in your reports.',
  },
  {
    id: 'data-t5-p2',
    orderInTopic: 2,
    title: 'Choose the Right Chart Type for Three Analytical Tasks',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-4',
    topicId: 'data-t5',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Match line charts, histograms, and scatter plots to trend, distribution, and correlation storytelling.',
    problemStatement:
      'Pick the single best chart type for each goal:\n(A) Show daily website traffic trend over 12 months.\n(B) Show the frequency distribution of delivery wait times.\n(C) Show whether ad spend correlates with weekly revenue across 50 campaigns.',
    instructions: [
      'Match (A) Line chart, (B) Histogram, and (C) Scatter plot.',
    ],
    inputLabel: 'Chart type recommendations',
    inputPlaceholder: 'A: Line chart... B: Histogram... C: Scatter plot...',
    expectedOutputOrCriteria: 'Matches Line chart to time trend, Histogram to distribution, Scatter plot to two-variable correlation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Matches Line chart to trend', regexSource: 'line\\s*chart', flags: 'i' },
        { label: 'Matches Histogram to wait-time distribution', regexSource: 'histogram', flags: 'i' },
        { label: 'Matches Scatter plot to spend vs revenue', regexSource: 'scatter\\s*plot', flags: 'i' },
      ],
    },
    hints: [
      'Continuous time trends belong on a line chart; binned single-variable frequency belongs on a histogram.',
    ],
    solution:
      'A: Line chart (continuous time trend over 12 months).\nB: Histogram (binned frequency distribution of wait times).\nC: Scatter plot (relationship between two numeric metrics: ad spend and revenue).',
    solutionExplanation: 'Matching visual encoding to data structure lets stakeholders read the insight in seconds.',
  },

  // Stage 5: SQL Fundamentals
  {
    id: 'data-t6-p1',
    orderInTopic: 1,
    title: 'Aggregate Revenue by Country Using GROUP BY and HAVING',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-5',
    topicId: 'data-t6',
    difficulty: 'Intermediate',
    format: 'sql_query',
    estimatedMinutes: 9,
    learningObjective: 'Write relational SQL aggregation queries filtering post-aggregation groups with `HAVING`.',
    problemStatement:
      'Table `orders(order_id, country, status, amount)`. Write a SQL query that filters to `status = \'completed\'`, groups by `country`, computes `SUM(amount) AS total_revenue`, keeps only countries with `SUM(amount) > 5000`, and orders descending by `total_revenue`.',
    instructions: [
      'Filter rows before grouping using `WHERE status = \'completed\'`.',
      'Group with `GROUP BY country` and filter aggregated revenue with `HAVING SUM(amount) > 5000`.',
      'Sort with `ORDER BY total_revenue DESC`.',
    ],
    starterPrompt: 'SELECT country, SUM(amount) AS total_revenue\nFROM orders\n-- Complete WHERE, GROUP BY, HAVING, ORDER BY',
    inputLabel: 'SQL query',
    inputPlaceholder: 'SELECT country, SUM(amount) AS total_revenue FROM orders ...',
    expectedOutputOrCriteria: 'SQL using WHERE status=\'completed\', GROUP BY country, HAVING SUM(amount) > 5000, ORDER BY DESC.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Selects country and SUM(amount)', regexSource: 'SELECT\\s+country\\s*,\\s*SUM\\(\\s*amount\\s*\\)', flags: 'i' },
        { label: 'Filters completed orders in WHERE', regexSource: 'WHERE\\s+status\\s*=\\s*[\'"]completed[\'"]', flags: 'i' },
        { label: 'Groups by country', regexSource: 'GROUP\\s+BY\\s+country', flags: 'i' },
        { label: 'Filters group total with HAVING', regexSource: 'HAVING\\s+SUM\\(\\s*amount\\s*\\)\\s*>\\s*5000', flags: 'i' },
        { label: 'Orders descending', regexSource: 'ORDER\\s+BY\\s+.*DESC', flags: 'i' },
      ],
    },
    hints: [
      'Remember: `WHERE` filters individual rows before aggregation, while `HAVING` filters grouped totals afterward.',
    ],
    solution:
      'SELECT country, SUM(amount) AS total_revenue\nFROM orders\nWHERE status = \'completed\'\nGROUP BY country\nHAVING SUM(amount) > 5000\nORDER BY total_revenue DESC;',
    solutionExplanation: 'Mastering SQL clause order (`WHERE` -> `GROUP BY` -> `HAVING` -> `ORDER BY`) is core to every data analyst role.',
  },
  {
    id: 'data-t6-p2',
    orderInTopic: 2,
    title: 'Fix an Invalid WHERE Aggregate Filter Error in SQL',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-5',
    topicId: 'data-t6',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Resolve SQL errors caused by placing aggregate functions inside `WHERE` instead of `HAVING`.',
    problemStatement:
      'Running `SELECT customer_id, COUNT(*) FROM orders WHERE COUNT(*) >= 3 GROUP BY customer_id;` fails with a SQL syntax error. Explain why `WHERE COUNT(*) >= 3` fails and write the corrected SQL.',
    instructions: [
      'Explain that `WHERE` runs before `GROUP BY` and cannot evaluate aggregate functions like `COUNT(*)`.',
      'Move `COUNT(*) >= 3` into a `HAVING` clause after `GROUP BY customer_id`.',
    ],
    inputLabel: 'SQL debugging fix',
    inputPlaceholder: 'WHERE runs before GROUP BY... Corrected SQL: SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) >= 3;',
    expectedOutputOrCriteria: 'Explains WHERE vs GROUP BY execution order and moves COUNT(*) >= 3 to HAVING.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains WHERE precedes GROUP BY / aggregation', regexSource: 'before\\s+group\\s+by|row|aggregat', flags: 'i' },
        { label: 'Uses HAVING COUNT(*) >= 3 after GROUP BY', regexSource: 'GROUP\\s+BY\\s+customer_id\\s+HAVING\\s+COUNT\\(\\s*\\*\\s*\\)\\s*>=\\s*3', flags: 'i' },
      ],
    },
    hints: [
      'SQL evaluates `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`.',
    ],
    solution:
      '`WHERE` filters individual rows before `GROUP BY` runs, so aggregate values like `COUNT(*)` do not exist yet. Move the aggregate condition into `HAVING` after `GROUP BY`:\n\n```sql\nSELECT customer_id, COUNT(*)\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 3;\n```',
    solutionExplanation: 'Knowing SQL logical query execution order makes aggregate debugging effortless.',
  },
  {
    id: 'data-t7-p1',
    orderInTopic: 1,
    title: 'Rank Top Products per Category Using DENSE_RANK and CTE',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-5',
    topicId: 'data-t7',
    difficulty: 'Intermediate',
    format: 'sql_query',
    estimatedMinutes: 11,
    learningObjective: 'Combine a Common Table Expression (CTE) with a partitioned `DENSE_RANK()` window function.',
    problemStatement:
      'Given `products(product_id, category, revenue)`, write a SQL query using a CTE (`WITH ranked AS (...)`) and `DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk` to return only the top 3 products (`WHERE rnk <= 3`) per category.',
    instructions: [
      'Define `WITH ranked AS (...)` selecting `product_id, category, revenue` and `DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk`.',
      'Select from `ranked` with `WHERE rnk <= 3`.',
    ],
    starterPrompt: 'WITH ranked AS (\n  -- Add DENSE_RANK window function\n)\nSELECT * FROM ranked WHERE rnk <= 3;',
    inputLabel: 'SQL CTE + Window query',
    inputPlaceholder: 'WITH ranked AS (SELECT product_id, category, revenue, DENSE_RANK() OVER (...) AS rnk FROM products) ...',
    expectedOutputOrCriteria: 'Uses WITH CTE, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC), and WHERE rnk <= 3.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses WITH CTE', regexSource: 'WITH\\s+ranked\\s+AS', flags: 'i' },
        { label: 'Uses DENSE_RANK() OVER with PARTITION BY category', regexSource: 'DENSE_RANK\\(\\)\\s+OVER\\s*\\(\\s*PARTITION\\s+BY\\s+category\\s+ORDER\\s+BY\\s+revenue\\s+DESC', flags: 'i' },
        { label: 'Filters top 3 ranks outside CTE', regexSource: 'WHERE\\s+rnk\\s*<=\\s*3', flags: 'i' },
      ],
    },
    hints: [
      'Window functions cannot appear directly in `WHERE`, which is why wrapping them in a CTE first is standard.',
    ],
    solution:
      'WITH ranked AS (\n  SELECT\n    product_id,\n    category,\n    revenue,\n    DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk\n  FROM products\n)\nSELECT product_id, category, revenue, rnk\nFROM ranked\nWHERE rnk <= 3;',
    solutionExplanation: 'CTEs + window functions solve top-N-per-group analytics cleanly without messy self-joins.',
  },
  {
    id: 'data-t7-p2',
    orderInTopic: 2,
    title: 'Find Customers Without Any Orders Using LEFT JOIN',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-5',
    topicId: 'data-t7',
    difficulty: 'Intermediate',
    format: 'sql_query',
    estimatedMinutes: 8,
    learningObjective: 'Use `LEFT JOIN` + `IS NULL` anti-join patterns cleanly and avoid turning outer joins into inner joins.',
    problemStatement:
      'Tables: `customers(customer_id, name)` and `orders(order_id, customer_id)`. Write a SQL query returning `c.customer_id, c.name` for customers who have **zero** matching orders.',
    instructions: [
      'Use `FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id`.',
      'Filter `WHERE o.order_id IS NULL` (or `o.customer_id IS NULL`).',
    ],
    starterPrompt: 'SELECT c.customer_id, c.name\nFROM customers c\n-- Complete LEFT JOIN and WHERE',
    inputLabel: 'SQL LEFT JOIN anti-join',
    inputPlaceholder: 'LEFT JOIN orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL;',
    expectedOutputOrCriteria: 'Uses LEFT JOIN orders and WHERE o.order_id IS NULL (or o.customer_id IS NULL).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses LEFT JOIN orders', regexSource: 'LEFT\\s+JOIN\\s+orders', flags: 'i' },
        { label: 'Joins on customer_id', regexSource: 'ON\\s+.*customer_id\\s*=\\s*.*customer_id', flags: 'i' },
        { label: 'Filters NULL right-side rows', regexSource: 'WHERE\\s+o\\.(order_id|customer_id)\\s+IS\\s+NULL', flags: 'i' },
      ],
    },
    hints: [
      'An `INNER JOIN` drops customers with no orders; `LEFT JOIN` keeps them with `NULL` values in `orders` columns.',
    ],
    solution:
      'SELECT c.customer_id, c.name\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;',
    solutionExplanation: '`LEFT JOIN ... WHERE right.key IS NULL` is an essential SQL pattern for churn, orphan records, and funnel drop-offs.',
  },

  // Stage 6: Python for Data Analytics
  {
    id: 'data-t8-p1',
    orderInTopic: 1,
    title: 'Parse and Summarize Sales Records Safely with Python Exceptions',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-6',
    topicId: 'data-t8',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Handle malformed raw string inputs gracefully using `try/except ValueError` in Python.',
    problemStatement:
      'Write a Python function `sum_valid_amounts(raw_values)` that iterates over a list of strings (like `["12.5", "N/A", "7.5"]`), converts valid numeric strings with `float(...)`, skips invalid entries catching `ValueError`, and returns the total sum.',
    instructions: [
      'Define `def sum_valid_amounts(raw_values):`.',
      'Use `try: total += float(val)` and `except ValueError: continue`.',
      'Return `total`.',
    ],
    starterPrompt: 'def sum_valid_amounts(raw_values):\n    total = 0.0\n    # Convert strings safely\n    return total',
    inputLabel: 'Python safe parsing function',
    inputPlaceholder: 'for val in raw_values:\n    try:\n        total += float(val)...',
    expectedOutputOrCriteria: 'Loops over raw_values, casts float(val) inside try/except ValueError, returns total.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines sum_valid_amounts', regexSource: 'def\\s+sum_valid_amounts\\s*\\(', flags: '' },
        { label: 'Converts with float(...) in try block', regexSource: 'try\\s*:.*float\\(', flags: 's' },
        { label: 'Catches ValueError', regexSource: 'except\\s+ValueError', flags: '' },
        { label: 'Returns total', regexSource: 'return\\s+total', flags: '' },
      ],
    },
    hints: [
      'Catching specific `ValueError` avoids swallowing unrelated bugs while skipping `"N/A"` cleanly.',
    ],
    solution:
      'def sum_valid_amounts(raw_values):\n    total = 0.0\n    for val in raw_values:\n        try:\n            total += float(val)\n        except ValueError:\n            continue\n    return total',
    solutionExplanation: 'Defensive parsing keeps batch analytics scripts from crashing halfway through messy real-world exports.',
  },
  {
    id: 'data-t8-p2',
    orderInTopic: 2,
    title: 'Deduplicate Customer Emails Using a Python Set',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-6',
    topicId: 'data-t8',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Trace Python string normalization paired with `set` deduplication.',
    problemStatement:
      'What integer does this Python code print?\n```python\nemails = ["A@x.com", "a@x.com ", "b@y.com", "B@Y.COM"]\nunique = {e.strip().lower() for e in emails}\nprint(len(unique))\n```',
    instructions: [
      'Enter ONLY the exact integer printed.',
    ],
    inputLabel: 'Printed integer',
    inputPlaceholder: 'e.g., 2',
    expectedOutputOrCriteria: 'Exact count of normalized unique emails.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['2'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Apply `.strip().lower()` to all four strings first.',
    ],
    solution: '2',
    solutionExplanation: 'After `.strip().lower()`, all four strings collapse into `{"a@x.com", "b@y.com"}`—a set of length `2`.',
  },
  {
    id: 'data-t9-p1',
    orderInTopic: 1,
    title: 'Clean Missing Values and Merge Two Pandas DataFrames',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-6',
    topicId: 'data-t9',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Combine `drop_duplicates`, `fillna`, and `pd.merge` in a Pandas analytics pipeline.',
    problemStatement:
      'Given DataFrames `orders(order_id, customer_id, amount)` and `customers(customer_id, segment)`, write Pandas steps to: (1) drop duplicate `order_id` rows from `orders`, (2) fill missing `amount` values with `0`, and (3) `pd.merge` with `customers` using a left join on `customer_id`.',
    instructions: [
      'Call `orders.drop_duplicates(subset=[\'order_id\'])`.',
      'Fill missing `amount` with `.fillna(0)`.',
      'Join via `pd.merge(..., customers, on=\'customer_id\', how=\'left\')`.',
    ],
    starterPrompt: 'import pandas as pd\n\ndef prepare_orders(orders, customers):\n    # Deduplicate, fillna, and left-merge\n    pass',
    inputLabel: 'Pandas cleaning & merge code',
    inputPlaceholder: 'clean = orders.drop_duplicates(subset=[\'order_id\']).copy()...',
    expectedOutputOrCriteria: 'Uses drop_duplicates, fillna(0), and pd.merge(..., on="customer_id", how="left").',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Deduplicates on order_id', regexSource: 'drop_duplicates\\([^)]*order_id', flags: '' },
        { label: 'Fills missing amount with 0', regexSource: 'fillna\\(\\s*0\\s*\\)', flags: '' },
        { label: 'Left joins on customer_id via pd.merge', regexSource: 'merge\\(.*on\\s*=\\s*[\'"]customer_id[\'"].*how\\s*=\\s*[\'"]left[\'"]', flags: 's' },
      ],
    },
    hints: [
      'Use `how=\'left\'` in `pd.merge` so orders without a matching customer row are preserved instead of silently dropped.',
    ],
    solution:
      'import pandas as pd\n\ndef prepare_orders(orders, customers):\n    clean = orders.drop_duplicates(subset=[\'order_id\']).copy()\n    clean[\'amount\'] = clean[\'amount\'].fillna(0)\n    return pd.merge(clean, customers, on=\'customer_id\', how=\'left\')',
    solutionExplanation: 'Deduplicating keys before left-merging prevents accidental row multiplication and preserves order totals.',
  },
  {
    id: 'data-t9-p2',
    orderInTopic: 2,
    title: 'Fix a Pandas Chained-Assignment & Boolean Precedence Bug',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-6',
    topicId: 'data-t9',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Parenthesize Pandas compound boolean filters properly to avoid `TypeError` or operator precedence bugs.',
    problemStatement:
      'Running `df[df[\'country\'] == \'US\' & df[\'amount\'] > 100]` raises a `TypeError` in Pandas. Why does it fail and how do you fix the filter expression?',
    instructions: [
      'Explain that `&` has higher operator precedence than `==` and `>` in Python.',
      'Wrap each condition in parentheses: `df[(df[\'country\'] == \'US\') & (df[\'amount\'] > 100)]`.',
    ],
    inputLabel: 'Pandas filter fix',
    inputPlaceholder: '& binds tighter than == and >... Fix: df[(df[\'country\'] == \'US\') & (df[\'amount\'] > 100)]',
    expectedOutputOrCriteria: 'Explains & precedence and wraps each condition in parentheses.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains operator precedence / parentheses', regexSource: 'precedence|parenthes', flags: 'i' },
        { label: 'Parenthesizes both conditions around &', regexSource: '\\(\\s*df\\[[\'"]country[\'"]\\]\\s*==\\s*[\'"]US[\'"]\\s*\\)\\s*&\\s*\\(\\s*df\\[[\'"]amount[\'"]\\]\\s*>\\s*100\\s*\\)', flags: '' },
      ],
    },
    hints: [
      'Without parentheses, Python evaluates `\'US\' & df[\'amount\']` before comparisons!',
    ],
    solution:
      'In Python, bitwise `&` has higher precedence than `==` and `>`, so `\'US\' & df[\'amount\']` runs first and fails. Always wrap each boolean clause in parentheses:\n\n```python\ndf[(df[\'country\'] == \'US\') & (df[\'amount\'] > 100)]\n```',
    solutionExplanation: 'Parenthesizing compound Pandas conditions is one of the highest-frequency Python analytics habits.',
  },

  // Stage 7: Exploratory Data Analysis
  {
    id: 'data-t10-p1',
    orderInTopic: 1,
    title: 'Detect Outliers Using the IQR (1.5 × Interquartile Range) Rule',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-7',
    topicId: 'data-t10',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Compute IQR outlier thresholds cleanly during Exploratory Data Analysis.',
    problemStatement:
      'For an order-latency column, `Q1 = 20 ms` and `Q3 = 40 ms`. Using the standard Tukey fence (`Upper Fence = Q3 + 1.5 * IQR`), above what millisecond value is a latency measurement flagged as an upper outlier?',
    instructions: [
      'Enter ONLY the numeric threshold in milliseconds (e.g. `70`).',
    ],
    inputLabel: 'Upper IQR fence (ms)',
    inputPlaceholder: 'e.g., 70',
    expectedOutputOrCriteria: 'Exact value of 40 + 1.5 * (40 - 20).',
    validation: {
      kind: 'exact_output',
      expectedValues: ['70', '70 ms', '70ms'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'First compute `IQR = Q3 - Q1 = 40 - 20 = 20`, then add `1.5 * 20` to `Q3`.',
    ],
    solution: '70',
    solutionExplanation: '`IQR = 40 - 20 = 20`. `Upper Fence = 40 + 1.5 * 20 = 70 ms`.',
  },
  {
    id: 'data-t10-p2',
    orderInTopic: 2,
    title: 'Conduct a Structured Data-Quality Audit Checklist',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-7',
    topicId: 'data-t10',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Run systematic univariate and bivariate data quality checks before building stakeholder dashboards.',
    problemStatement:
      'You receive a new `50,000`-row customer subscription table (`signup_date`, `plan_tier`, `monthly_price`, `churned`). Outline your initial EDA audit steps before summarizing KPIs.',
    instructions: [
      'Include shape/schema checks (`df.info()`), missingness/duplicates, impossible values (negative prices or future signup dates), and univariate + bivariate checks against `churned`.',
    ],
    inputLabel: 'EDA audit plan',
    inputPlaceholder: '1. Inspect schema & missingness... 2. Check invalid ranges... 3. Univariate & bivariate checks...',
    expectedOutputOrCriteria: 'Covers schema/nulls/duplicates, domain sanity checks, and univariate + bivariate churn comparisons.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Checks row counts, data types, missing values, and duplicate IDs',
        'Validates business rules (non-negative prices, consistent category spellings, valid date ranges)',
        'Examines univariate distributions (`describe()`, histograms, category counts)',
        'Compares bivariate patterns (e.g., churn rate by plan_tier and cohort date)',
      ],
    },
    hints: [
      'Think of what silently breaks KPIs: negative prices, `"Basic"` vs `"basic"` typos, or duplicate subscriber IDs.',
    ],
    solution:
      '1. Structural audit: inspect row/column counts, parsed date/numeric dtypes, missing-value rates, and duplicate IDs.\n2. Domain validity checks: verify `monthly_price >= 0`, check unexpected `plan_tier` spellings, and flag future `signup_date` rows.\n3. Univariate EDA: inspect quantiles, skew, and outliers.\n4. Bivariate EDA: compare churn rates across `plan_tier` and signup cohorts before communicating findings.',
    solutionExplanation: 'A consistent EDA checklist catches silent data corruption before flawed numbers reach executives.',
  },

  // Stage 8: Power BI Fundamentals
  {
    id: 'data-t11-p1',
    orderInTopic: 1,
    title: 'Fix Power Query Type & Filter Steps Before Dashboard Visuals',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-8',
    topicId: 'data-t11',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Apply repeatable Power Query Editor transformations cleanly and ensure accessible report layouts.',
    problemStatement:
      'In Power BI Desktop, a CSV import loaded `OrderDate` as Text (`"2025-02-14"`) and `Revenue` as Text with `"$"` signs, preventing time-series charts and sums. Meanwhile, a colleague plans to add 11 separate slicers on one cramped report page. What should you do in Power Query and on the report layout?',
    instructions: [
      'Describe cleaning `$` and casting `OrderDate` to Date and `Revenue` to Decimal/Currency in Power Query Editor.',
      'Explain how to simplify the layout (limit slicers, use clear hierarchy/labels, high contrast, and logical visual grouping).',
    ],
    inputLabel: 'Power Query & dashboard usability fix',
    inputPlaceholder: 'In Power Query, clean $ and set Date/Decimal types... On the report canvas, consolidate slicers...',
    expectedOutputOrCriteria: 'Fixes data types in Power Query Editor and improves dashboard clarity/slicer usability.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses Power Query to cast Date and numeric types', regexSource: 'power query.*(type|date|decimal|currency|number)', flags: 'is' },
        { label: 'Simplifies slicers and improves layout usability', regexSource: 'slicer|filter pane|contrast|hierarchy|clutter|usab', flags: 'i' },
      ],
    },
    hints: [
      'Power Query records repeatable Applied Steps so every refresh cleans new rows automatically.',
    ],
    solution:
      'In Power Query Editor, strip `$` symbols (Replace Values or Locale parsing) and explicitly set `OrderDate` to Date and `Revenue` to Fixed Decimal/Currency so visuals aggregate properly on every refresh. On the report canvas, avoid 11 crowded slicers by moving secondary filters to the Filter Pane, keeping 2–3 high-impact slicers, and using clear titles and accessible color contrast.',
    solutionExplanation: 'Clean Power Query typing paired with uncluttered report design makes Power BI reports trustworthy and easy to scan.',
  },
  {
    id: 'data-t11-p2',
    orderInTopic: 2,
    title: 'Design an Accessible Executive Sales Report Layout',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-8',
    topicId: 'data-t11',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Structure Power BI report pages using top-down visual hierarchy, consistent filters, and accessible labels.',
    problemStatement:
      'Sketch a 1-page Power BI Executive Sales Summary layout containing KPI cards, a monthly revenue trend, regional breakdown, and interactive filters while maintaining strong usability and accessibility.',
    instructions: [
      'Place high-level KPI cards at the top, trends/breakdowns in the middle, and consistent global slicers.',
      'Include accessible color contrast, clear units/titles, and non-color-only status indicators.',
    ],
    inputLabel: 'Report wireframe & accessibility plan',
    inputPlaceholder: 'Top row: KPI cards... Middle: Trend & Regional bar... Accessibility: ...',
    expectedOutputOrCriteria: 'Follows top-down F-pattern layout, clear KPI/trend/bar roles, and accessible color/text practices.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Uses top-down visual hierarchy (KPI summary cards at top, trend and regional breakdowns below)',
        'Provides explicit titles, time-period labels, and currency/unit formatting',
        'Avoids red/green-only indicators and maintains high text/chart contrast',
        'Keeps slicer controls predictable and consistent across the page',
      ],
    },
    hints: [
      'Readers scan top-left to bottom-right—anchor headline numbers first.',
    ],
    solution:
      'Top banner: Title + global Date Range & Region slicers.\nRow 1: 3–4 KPI cards (Total Revenue, YoY Growth %, Avg Order Value) with explicit currency/percent units.\nRow 2: Monthly Revenue Line Chart (left) + Regional Revenue Horizontal Bar Chart (right).\nAccessibility: WCAG-compliant text contrast, direct data labels or alt text, and directional arrows (`▲`/`▼`) alongside colors.',
    solutionExplanation: 'Consistent top-down visual grammar helps business users answer questions without training.',
  },
  {
    id: 'data-t12-p1',
    orderInTopic: 1,
    title: 'Write a DAX CALCULATE Measure Ignoring a Region Filter',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-8',
    topicId: 'data-t12',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Use `CALCULATE` and `ALL` in DAX to modify filter context for share-of-total calculations.',
    problemStatement:
      'Given an existing measure `[Total Sales]`, write a DAX measure `All Regions Sales` using `CALCULATE` and `ALL(DimRegion[Region])` (or `ALL(DimRegion)`) so a table broken down by `DimRegion[Region]` still displays the grand total across all regions.',
    instructions: [
      'Define `All Regions Sales = CALCULATE([Total Sales], ALL(DimRegion...))`.',
    ],
    starterPrompt: 'All Regions Sales = \n-- Use CALCULATE and ALL',
    inputLabel: 'DAX measure',
    inputPlaceholder: 'All Regions Sales = CALCULATE([Total Sales], ALL(DimRegion))',
    expectedOutputOrCriteria: 'Uses CALCULATE([Total Sales], ALL(DimRegion...)).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses CALCULATE with [Total Sales]', regexSource: 'CALCULATE\\s*\\(\\s*\\[Total Sales\\]', flags: 'i' },
        { label: 'Removes region filter via ALL', regexSource: 'ALL\\s*\\(\\s*DimRegion', flags: 'i' },
      ],
    },
    hints: [
      '`ALL(...)` clears filters on the specified table or column inside `CALCULATE`.',
    ],
    solution:
      'All Regions Sales =\nCALCULATE([Total Sales], ALL(DimRegion[Region]))',
    solutionExplanation: 'Understanding how `CALCULATE` modifies filter context enables `% of Total` and benchmark DAX measures.',
  },
  {
    id: 'data-t12-p2',
    orderInTopic: 2,
    title: 'Design a Star Schema from a Flat Orders Export',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-8',
    topicId: 'data-t12',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Separate transactional fact tables from descriptive dimension tables in a clean 1-to-many Star Schema.',
    problemStatement:
      'A single flat spreadsheet has columns: `OrderID, OrderDate, CustomerID, CustomerName, CustomerCountry, ProductID, ProductName, Category, Quantity, UnitPrice`. Design a Power BI **Star Schema** naming the Fact table, Dimension tables, and relationship cardinality (`1:*`).',
    instructions: [
      'Identify `FactSales` (OrderID, OrderDate, CustomerID, ProductID, Quantity, UnitPrice).',
      'Identify Dimensions (`DimDate`, `DimCustomer`, `DimProduct`) linked via one-to-many (`1:*`) single-direction filters into the fact table.',
    ],
    inputLabel: 'Star Schema design',
    inputPlaceholder: 'Fact table: FactSales... Dimensions: DimCustomer, DimProduct, DimDate (1:*)...',
    expectedOutputOrCriteria: 'Separates FactSales from DimCustomer, DimProduct, DimDate with 1-to-many relationships.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines Sales/Orders Fact table', regexSource: 'fact', flags: 'i' },
        { label: 'Defines Customer, Product, and Date Dimensions', regexSource: 'customer.*product|product.*customer', flags: 'is' },
        { label: 'Specifies 1-to-many relationships', regexSource: '1\\s*[:\\-]\\s*(\\*|many)|one[- ]to[- ]many', flags: 'i' },
      ],
    },
    hints: [
      'Dimensions describe *who, what, when* (one row per entity); Fact tables record numeric events/transactions.',
    ],
    solution:
      'Fact table: `FactOrders` (`OrderID`, `OrderDate`, `CustomerID`, `ProductID`, `Quantity`, `UnitPrice`).\nDimension tables: `DimCustomer` (`CustomerID`, `CustomerName`, `CustomerCountry`), `DimProduct` (`ProductID`, `ProductName`, `Category`), and `DimDate` (`Date`, Year, Month).\nEach dimension connects to `FactOrders` with a `1:*` (one-to-many) single-direction relationship.',
    solutionExplanation: 'A clean Star Schema keeps DAX measures fast, unambiguous, and dramatically reduces model memory size.',
  },

  // Stage 9: Advanced SQL and Data Optimization
  {
    id: 'data-t13-p1',
    orderInTopic: 1,
    title: 'Calculate a 7-Day Rolling Sum with SQL Window Frames',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-9',
    topicId: 'data-t13',
    difficulty: 'Advanced',
    format: 'sql_query',
    estimatedMinutes: 10,
    learningObjective: 'Specify sliding window frame bounds (`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`) in SQL.',
    problemStatement:
      'Table `daily_sales(sale_date, revenue)` has one row per day ordered chronologically. Write a SQL query returning `sale_date, revenue`, and `rolling_7d_revenue` computed as the sum of the current row and the 6 preceding rows.',
    instructions: [
      'Use `SUM(revenue) OVER (ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7d_revenue`.',
    ],
    starterPrompt: 'SELECT sale_date, revenue,\n  -- Add rolling 7-day SUM window\nFROM daily_sales;',
    inputLabel: 'SQL rolling window query',
    inputPlaceholder: 'SUM(revenue) OVER (ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7d_revenue',
    expectedOutputOrCriteria: 'Uses SUM(revenue) OVER (ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses SUM(revenue) OVER', regexSource: 'SUM\\(\\s*revenue\\s*\\)\\s+OVER\\s*\\(', flags: 'i' },
        { label: 'Orders by sale_date', regexSource: 'ORDER\\s+BY\\s+sale_date', flags: 'i' },
        { label: 'Uses ROWS BETWEEN 6 PRECEDING AND CURRENT ROW', regexSource: 'ROWS\\s+BETWEEN\\s+6\\s+PRECEDING\\s+AND\\s+CURRENT\\s+ROW', flags: 'i' },
      ],
    },
    hints: [
      'Current row + 6 preceding rows = 7 total days in the window frame.',
    ],
    solution:
      'SELECT\n  sale_date,\n  revenue,\n  SUM(revenue) OVER (\n    ORDER BY sale_date\n    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n  ) AS rolling_7d_revenue\nFROM daily_sales\nORDER BY sale_date;',
    solutionExplanation: 'Explicit `ROWS BETWEEN` frames avoid default `RANGE` surprises and power trend-smoothing KPIs directly in SQL.',
  },
  {
    id: 'data-t13-p2',
    orderInTopic: 2,
    title: 'Optimize a Non-Sargable SQL Date Filter Using Indexes',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-9',
    topicId: 'data-t13',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 8,
    learningObjective: 'Rewrite non-SARGable SQL predicates so the query planner can use a B-Tree index on `created_at`.',
    problemStatement:
      'An analytical query on a 50-million-row table with an index on `created_at` runs a full table scan (`Seq Scan` in `EXPLAIN`) because of:\n```sql\nSELECT * FROM events WHERE YEAR(created_at) = 2025;\n```\nExplain why the index is skipped and rewrite the `WHERE` predicate so it can use the index.',
    instructions: [
      'Explain that wrapping `created_at` in `YEAR(...)` prevents B-Tree index usage (non-SARGable).',
      'Rewrite as a date range: `WHERE created_at >= \'2025-01-01\' AND created_at < \'2026-01-01\'`.',
    ],
    inputLabel: 'SQL index optimization fix',
    inputPlaceholder: 'Wrapping created_at in YEAR() blocks index lookup... Rewrite as: WHERE created_at >= ...',
    expectedOutputOrCriteria: 'Explains non-SARGable function wrapping and rewrites with >= 2025-01-01 AND < 2026-01-01 range.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains function prevents index scan', regexSource: 'index|sargable|full.*scan|seq scan', flags: 'i' },
        { label: 'Uses range comparison on raw created_at', regexSource: 'created_at\\s*>=\\s*[\'"]2025-01-01[\'"].*created_at\\s*<\\s*[\'"]2026-01-01[\'"]', flags: 'is' },
      ],
    },
    hints: [
      'Keep the indexed column bare (`created_at >= ... AND created_at < ...`) instead of calling functions on it.',
    ],
    solution:
      'Wrapping an indexed column inside `YEAR(created_at)` forces the database to compute the function on every row and skip the B-Tree index (non-SARGable). Rewrite it as a half-open range predicate so the planner performs an Index Range Scan:\n\n```sql\nSELECT * FROM events\nWHERE created_at >= \'2025-01-01\' AND created_at < \'2026-01-01\';\n```',
    solutionExplanation: 'Keeping predicates SARGable turns multi-second full table scans into millisecond index lookups.',
  },

  // Stage 10: Advanced Power BI
  {
    id: 'data-t14-p1',
    orderInTopic: 1,
    title: 'Implement Dynamic Row-Level Security (RLS) in DAX',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-10',
    topicId: 'data-t14',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 8,
    learningObjective: 'Restrict report rows per signed-in Power BI Service viewer using `USERPRINCIPALNAME()`.',
    problemStatement:
      'Your `DimSalesRep` table has column `[Email]`. Write a Power BI Row-Level Security (RLS) DAX filter expression on `DimSalesRep` so each logged-in rep only sees their own rows.',
    instructions: [
      'Match `[Email]` against `USERPRINCIPALNAME()`.',
    ],
    starterPrompt: '// DAX filter expression on DimSalesRep table\n',
    inputLabel: 'Dynamic RLS DAX rule',
    inputPlaceholder: '[Email] = USERPRINCIPALNAME()',
    expectedOutputOrCriteria: 'Matches DimSalesRep[Email] to USERPRINCIPALNAME().',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        '[Email] = USERPRINCIPALNAME()',
        'DimSalesRep[Email] = USERPRINCIPALNAME()',
        '[Email]=USERPRINCIPALNAME()',
        'DimSalesRep[Email]=USERPRINCIPALNAME()',
      ],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      '`USERPRINCIPALNAME()` returns the signed-in user\'s email/UPN in Power BI Service.',
    ],
    solution: '[Email] = USERPRINCIPALNAME()',
    solutionExplanation: 'Dynamic RLS with `USERPRINCIPALNAME()` lets one shared report enforce per-user data access automatically.',
  },
  {
    id: 'data-t14-p2',
    orderInTopic: 2,
    title: 'Configure Year-to-Date Time Intelligence & Workspace Governance',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-10',
    topicId: 'data-t14',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Write `TOTALYTD` DAX safely with a continuous Date table and govern Power BI Service refreshes and access.',
    problemStatement:
      'Explain (1) why `TOTALYTD([Total Sales], DimDate[Date])` requires a marked, continuous Date table with no gaps, and (2) how Power BI Service scheduled refresh, Apps, and Workspace roles (`Viewer` vs. `Contributor`) keep production reports governed safely.',
    instructions: [
      'Explain that time intelligence needs a contiguous calendar table (`DimDate`) without missing days.',
      'Assign `Viewer` role (or Power BI App) to read-only business consumers vs. `Contributor`/`Member` to authors, plus gateway/scheduled refresh.',
    ],
    inputLabel: 'Time intelligence & governance explanation',
    inputPlaceholder: '1. TOTALYTD needs a continuous Date table because... 2. Workspace governance...',
    expectedOutputOrCriteria: 'Explains contiguous Date table requirement and separates Viewer vs author permissions + scheduled refresh.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Notes continuous / gap-free Date table', regexSource: 'continuous|contiguous|gap|no missing', flags: 'i' },
        { label: 'Distinguishes Viewer role / Power BI App', regexSource: 'viewer|app', flags: 'i' },
        { label: 'Mentions scheduled refresh', regexSource: 'refresh', flags: 'i' },
      ],
    },
    hints: [
      'If `FactSales` has no sales on Sunday, using `FactSales[OrderDate]` inside `TOTALYTD` breaks date shifting.',
    ],
    solution:
      '1. DAX time-intelligence functions like `TOTALYTD` require a dedicated, continuous `DimDate` table containing every calendar date with no gaps so shifting periods works accurately.\n2. In Power BI Service, configure scheduled refresh (with a data gateway for on-prem sources) and publish curated Power BI Apps or assign `Viewer` roles to consumers while reserving `Contributor`/`Member` roles for report builders.',
    solutionExplanation: 'Reliable BI pairs accurate calendar modeling with least-privilege workspace permissions.',
  },

  // Stage 11: Business Analysis and Reporting
  {
    id: 'data-t15-p1',
    orderInTopic: 1,
    title: 'Diagnose a Vanity Metric vs. an Actionable Retention KPI',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-11',
    topicId: 'data-t15',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Distinguish cumulative vanity counts from actionable cohort and unit-economics KPIs.',
    problemStatement:
      'A startup\'s weekly slide deck celebrates `"Cumulative Total Signups: 250,000 (always going up!)"` even though new users stop opening the app after Day 3. Why is cumulative signups a vanity metric here, and which two actionable KPIs should replace it?',
    instructions: [
      'Explain why cumulative totals never fall and mask retention/engagement decay.',
      'Propose actionable KPIs such as 30-day cohort retention rate, Weekly Active Users (WAU), or churn/conversion rate.',
    ],
    inputLabel: 'KPI critique and replacement',
    inputPlaceholder: 'Cumulative signups is a vanity metric because... Replace with...',
    expectedOutputOrCriteria: 'Identifies monotonic vanity metric flaw and proposes cohort retention / WAU / conversion KPIs.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains cumulative counts never decrease / hide churn', regexSource: 'vanity|never decrease|always go up|mask|hide', flags: 'i' },
        { label: 'Proposes retention / active users / churn KPI', regexSource: 'retention|churn|active users|wau|dau|conversion', flags: 'i' },
      ],
    },
    hints: [
      'Even a dying product sees cumulative total signups increase every day someone signs up once and leaves.',
    ],
    solution:
      'Cumulative signups is a vanity metric because it can only increase over time and hides whether users get sustained value. Replace it with actionable KPIs tied to product health: **7-day / 30-day Cohort Retention Rate** and **Weekly Active Users (WAU) / Activation Rate**.',
    solutionExplanation: 'Good KPIs move proportionally with business health and guide concrete decisions.',
  },
  {
    id: 'data-t15-p2',
    orderInTopic: 2,
    title: 'Compute Customer Retention Rate and Monthly Churn Rate',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-11',
    topicId: 'data-t15',
    difficulty: 'Advanced',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Compute subscription churn accurately without mixing newly acquired users into the existing cohort denominator.',
    problemStatement:
      'A SaaS product starts April with `500` active subscribers. During April, `25` of those starting subscribers cancel (and `60` brand-new subscribers join). What is the April **monthly churn rate** (`churned_from_start / start_count * 100`)? Enter ONLY the percentage (e.g. `5%`).',
    instructions: [
      'Reply ONLY with the exact percentage (e.g., `5%`).',
      'Exclude the `60` newly joined April customers from the starting denominator.',
    ],
    inputLabel: 'Monthly churn rate',
    inputPlaceholder: 'e.g., 5%',
    expectedOutputOrCriteria: 'Exact percentage 25 / 500 = 5%.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['5%', '5', '5.0%'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      '`25 / 500 = 0.05`.',
    ],
    solution: '5%',
    solutionExplanation: '`25 / 500 = 5%`. Keeping new acquisitions out of the denominator avoids artificially diluting churn during growth spikes.',
  },
  {
    id: 'data-t16-p1',
    orderInTopic: 1,
    title: 'Write an Executive Data Story Summary with Uncertainty Bounds',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-11',
    topicId: 'data-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 9,
    learningObjective: 'Translate quantitative findings into a clear executive recommendation while communicating uncertainty honestly.',
    problemStatement:
      'An A/B checkout redesign test ran for 14 days (10,000 users per arm): Control converted at `4.2%`, Variant B converted at `4.9%` (`95% CI: +0.2% to +1.2%`), while page load time stayed unchanged. Write a 4-sentence executive summary + recommendation.',
    instructions: [
      'Lead with the core takeaway and business recommendation.',
      'State exact conversion lift (`4.2% -> 4.9%`, `+0.7` percentage points / `+16.7%` relative) and the 95% confidence interval.',
      'Note one guardrail metric (load time unchanged) and suggested rollout next step.',
    ],
    inputLabel: 'Executive reporting summary',
    inputPlaceholder: 'Recommendation: Ship Variant B... Key evidence: ... Uncertainty & guardrails: ...',
    expectedOutputOrCriteria: 'Leads with clear recommendation, states exact lift + CI, checks guardrails, and stays concise.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Leads with a clear decision recommendation upfront (bottom-line up front)',
        'Cites concrete conversion metrics (4.2% vs 4.9%) and sample size/duration',
        'Communicates statistical uncertainty honestly using the 95% confidence interval (+0.2% to +1.2%)',
        'Checks guardrail metric (unchanged page load latency) and outlines rollout/monitoring plan',
      ],
    },
    hints: [
      'Executives prefer conclusion first, followed by evidence, uncertainty, and next step.',
    ],
    solution:
      'Recommendation: Roll out Variant B checkout to 100% of traffic. Across 20,000 users over 14 days, Variant B lifted checkout conversion from 4.2% to 4.9% (+0.7 percentage points). The 95% confidence interval (+0.2% to +1.2%) confirms a consistent positive gain without degrading page load latency. Monitor conversion and refund rates for 2 weeks post-launch to confirm sustained impact.',
    solutionExplanation: 'Leading with the recommendation, quantifying uncertainty, and checking guardrails turns analysis into decisions.',
  },
  {
    id: 'data-t16-p2',
    orderInTopic: 2,
    title: 'Identify Framing Mistakes in Stakeholder Presentations',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-11',
    topicId: 'data-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Keep stakeholder briefings focused on decisions rather than chronological code walkthroughs.',
    problemStatement:
      'A junior analyst opens a 10-minute VP briefing with 6 slides detailing SQL table joins, Pandas `.fillna()` syntax, and 12 unannotated charts before mentioning the key finding on Slide 9. How should they restructure the deck?',
    instructions: [
      'Use an "Insight-First" (Pyramid/BLUF) structure: decision/headline first, 2–3 focused charts with clear takeaway titles, and technical SQL/cleaning details moved to an Appendix.',
    ],
    inputLabel: 'Presentation restructuring plan',
    inputPlaceholder: 'Move the key insight to Slide 1... Move SQL/cleaning steps to Appendix...',
    expectedOutputOrCriteria: 'Recommends headline/insight-first ordering, takeaway chart titles, and moving technical details to Appendix.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Places key finding/recommendation upfront', regexSource: 'first|slide\\s*1|upfront|top|lead', flags: 'i' },
        { label: 'Moves SQL/cleaning details to Appendix', regexSource: 'appendix|backup|methodology', flags: 'i' },
      ],
    },
    hints: [
      'VPs care about the decision and evidence first; SQL methodology belongs in backup slides if asked.',
    ],
    solution:
      'Flip the presentation to an insight-first structure: open Slide 1 with the core recommendation and business impact, support it with 2–3 annotated charts whose titles state the takeaway (not just "Revenue by Month"), and move SQL joins and Python data-cleaning details into an Appendix for technical reviewers.',
    solutionExplanation: 'Decision-makers engage much better when slides lead with insights instead of chronological coding steps.',
  },

  // Stage 12: Data Integration and Automation
  {
    id: 'data-t17-p1',
    orderInTopic: 1,
    title: 'Ingest Paginated JSON API Data into an ETL Script',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-12',
    topicId: 'data-t17',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Extract REST API records reliably with status checks and normalize JSON into a Pandas DataFrame.',
    problemStatement:
      'Write a Python function `fetch_orders(url)` using `requests.get(url, timeout=15)` that calls `resp.raise_for_status()`, parses `resp.json()[\'items\']`, and returns `pd.DataFrame(items)`.',
    instructions: [
      'Pass `timeout=15` to `requests.get`.',
      'Call `resp.raise_for_status()` before parsing JSON.',
      'Return `pd.DataFrame(resp.json()[\'items\'])`.',
    ],
    starterPrompt: 'import requests\nimport pandas as pd\n\ndef fetch_orders(url):\n    # Extract JSON items into a DataFrame\n    pass',
    inputLabel: 'Python API extraction code',
    inputPlaceholder: 'resp = requests.get(url, timeout=15)\nresp.raise_for_status()...',
    expectedOutputOrCriteria: 'Calls requests.get with timeout, checks raise_for_status(), and builds pd.DataFrame.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Calls requests.get with timeout', regexSource: 'requests\\.get\\(.*timeout', flags: '' },
        { label: 'Checks HTTP status with raise_for_status()', regexSource: 'raise_for_status\\(\\)', flags: '' },
        { label: 'Builds pd.DataFrame from JSON items', regexSource: 'pd\\.DataFrame\\(', flags: '' },
      ],
    },
    hints: [
      'Always include `timeout=` on automated ETL HTTP requests so scheduled jobs never hang indefinitely.',
    ],
    solution:
      'import requests\nimport pandas as pd\n\ndef fetch_orders(url):\n    resp = requests.get(url, timeout=15)\n    resp.raise_for_status()\n    items = resp.json().get(\'items\', [])\n    return pd.DataFrame(items)',
    solutionExplanation: 'Automated ETL pipelines fail cleanly and loudly on HTTP errors instead of writing empty or corrupted CSV outputs.',
  },
  {
    id: 'data-t17-p2',
    orderInTopic: 2,
    title: 'Design an Idempotent Nightly ETL Pipeline Schedule',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-12',
    topicId: 'data-t17',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Prevent duplicate warehouse rows when scheduled ETL jobs retry after failures.',
    problemStatement:
      'A nightly Python ETL script appends yesterday\'s orders into a reporting table. One night the job crashes after inserting half the rows and automatically retries—creating duplicate orders and inflating revenue by 50%. What does **idempotency** mean here, and how do you fix the pipeline load step?',
    instructions: [
      'Define idempotency: re-running the job for the same date produces the exact same final table state without duplicates.',
      'Suggest `DELETE` + `INSERT` for that partition/date window or `MERGE` / `UPSERT` on `order_id`.',
    ],
    inputLabel: 'Idempotent ETL design',
    inputPlaceholder: 'Idempotency means... Fix the load step using UPSERT/MERGE or partition delete-and-insert...',
    expectedOutputOrCriteria: 'Defines idempotency cleanly and proposes UPSERT/MERGE or partition replace.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines safe re-runs without duplicates', regexSource: 'same.*(result|state)|without duplicat|zero duplicat|re-?run', flags: 'i' },
        { label: 'Uses UPSERT / MERGE / delete-insert pattern', regexSource: 'upsert|merge|on conflict|delete.*insert|staging', flags: 'i' },
      ],
    },
    hints: [
      'Think about `UPSERT` (`MERGE`) or replacing a single date partition atomically inside a transaction.',
    ],
    solution:
      'Idempotency means running the same ETL job multiple times for the same date yields the exact same table state with zero duplicates. Fix the load step by using `MERGE` / `UPSERT` keyed on `order_id` or wrapping a `DELETE WHERE order_date = :run_date` + `INSERT` inside a single database transaction.',
    solutionExplanation: 'Idempotent pipelines turn flaky retries from silent data-corruption disasters into safe, routine recoveries.',
  },

  // Stage 13: Production Analytics and Governance
  {
    id: 'data-t18-p1',
    orderInTopic: 1,
    title: 'Implement Automated Data Validation Gates & PII Governance',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-13',
    topicId: 'data-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Protect analytical warehouses with pre-publish quality assertions, PII masking, and data lineage.',
    problemStatement:
      'Before publishing a daily warehouse table `mart_customer_orders` to Power BI, your team notices two risks: (1) upstream null `amount` rows could silently zero out revenue dashboards, and (2) raw customer `email` and `phone` PII columns are currently exposed to all BI viewers. What governance controls fix both?',
    instructions: [
      'Add automated data quality checks (non-null, unique primary key, non-negative amount) that halt publishing on failure.',
      'Remove/mask/hash PII (`email`, `phone`) in the BI mart layer and enforce least-privilege RBAC access.',
    ],
    inputLabel: 'Data quality & privacy governance plan',
    inputPlaceholder: '1. Quality gates: assert non-null, uniqueness... 2. PII protection: mask/exclude email & phone...',
    expectedOutputOrCriteria: 'Specifies automated data validation checks + PII removal/masking/RBAC.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Adds automated data validation assertions', regexSource: 'not null|non-null|unique|assert|test|check|threshold', flags: 'i' },
        { label: 'Masks, hashes, or excludes PII columns', regexSource: 'mask|hash|exclud|remove|redact|pii', flags: 'i' },
        { label: 'Applies least-privilege access control', regexSource: 'access|rbac|permission|least privilege', flags: 'i' },
      ],
    },
    hints: [
      'Does an aggregate regional revenue dashboard need raw customer phone numbers at all?',
    ],
    solution:
      '1. Data quality gates: run automated validation checks after transformation—verifying `order_id` uniqueness, non-null `amount`, and `amount >= 0`—before promoting the table to Power BI.\n2. PII governance: exclude or hash/mask `email` and `phone` columns from the shared `mart_customer_orders` view, apply least-privilege RBAC to raw PII schemas, and document column definitions and lineage.',
    solutionExplanation: 'Combining automated quality gates with data minimization prevents broken dashboards and privacy breaches.',
  },
  {
    id: 'data-t18-p2',
    orderInTopic: 2,
    title: 'Document Data Lineage and Metric Definitions for Reproducibility',
    domainId: 'data-analytics-bi',
    stageId: 'data-stage-13',
    topicId: 'data-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Maintain clear data dictionaries, metric definitions, and lineage so teams report identical KPIs.',
    problemStatement:
      'Finance reports Monthly Net Revenue as `$410k` while Marketing\'s dashboard reports `$465k` for the same month because Finance excludes refunds and tax while Marketing includes them. Outline a governance spec to resolve and prevent this conflict.',
    instructions: [
      'Define a single canonical source-of-truth metric definition ("Net Revenue = gross_amount - refunds - tax") in a central data dictionary/semantic layer.',
      'Document upstream source tables (data lineage), owner, refresh cadence, and versioned SQL/DAX code in Git.',
    ],
    inputLabel: 'Metric governance & lineage specification',
    inputPlaceholder: '- Canonical formula: ...\n- Data lineage & ownership: ...',
    expectedOutputOrCriteria: 'Establishes canonical metric definition, central semantic/dictionary layer, data lineage, and version control.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Reconciles the formula difference (`refunds` and `tax`) into one canonical definition',
        'Publishes the shared metric in a single semantic layer / certified dataset or data dictionary',
        'Documents data lineage (raw source -> staging -> mart -> dashboard) and named metric owner',
        'Stores SQL/DAX transformations under Git version control for reproducibility',
      ],
    },
    hints: [
      'When two teams calculate the same KPI differently in private queries, centralizing the certified metric stops endless reconciliation meetings.',
    ],
    solution:
      '1. Canonical Definition: Agree across Finance and Marketing that `Net Revenue = SUM(gross_amount - refunds - tax)` and `Gross Bookings` is named separately.\n2. Single Semantic Layer: Compute `Net Revenue` once in the governed warehouse mart / certified Power BI dataset.\n3. Lineage & Dictionary: Document upstream source tables, transformation logic, owner, and SLA.\n4. Version Control: Maintain SQL/DAX definitions in Git with peer review.',
    solutionExplanation: 'Shared metric definitions, documented lineage, and version-controlled transformations turn conflicting spreadsheets into trusted BI.',
  },
];
