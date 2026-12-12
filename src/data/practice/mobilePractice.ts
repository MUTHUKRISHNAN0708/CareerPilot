import { TopicPracticeExercise } from './types';

export const MOBILE_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  // Stage 1: Introduction and Development Setup
  {
    id: 'mob-t1-p1',
    orderInTopic: 1,
    title: 'Choose Between Native and Cross-Platform App Architecture',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-1',
    topicId: 'mob-t1',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Evaluate native vs. cross-platform mobile development trade-offs and explain why Flutter fits a shared-codebase team.',
    problemStatement:
      'A three-person startup wants to ship a student habit-tracking app to both Android and iOS within 10 weeks with one shared UI codebase. Recommend native (Kotlin + Swift) or cross-platform (Flutter + Dart) and justify your choice.',
    instructions: [
      'State your architecture choice clearly (cross-platform with Flutter).',
      'Compare maintaining two separate native codebases vs. one shared Dart codebase.',
      'Mention one trade-off or platform-specific consideration (such as store publishing or native device APIs).',
    ],
    inputLabel: 'Architecture recommendation',
    inputPlaceholder: 'Recommend Flutter or native and explain trade-offs...',
    expectedOutputOrCriteria: 'Recommends cross-platform Flutter, contrasts single codebase vs. separate Android/iOS builds, and notes a trade-off.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Recommends cross-platform / Flutter', regexSource: 'cross-platform|flutter', flags: 'i' },
        { label: 'Mentions Android and iOS', regexSource: 'android.*ios|ios.*android', flags: 'is' },
        { label: 'Mentions single/shared codebase or speed', regexSource: 'shared|single codebase|faster|one\\s+(ui\\s+)?codebase', flags: 'i' },
      ],
    },
    hints: [
      'Think about how many engineers are available (only three) and the 10-week deadline for two stores.',
      'Flutter compiles Dart into native ARM code for both Android and iOS from one codebase.',
    ],
    solution:
      'Choose cross-platform development with Flutter and Dart. Maintaining separate native Android (Kotlin) and iOS (Swift) apps doubles feature and bug-fix work for a 3-person team under a 10-week deadline, whereas Flutter lets them build one UI codebase for both stores while still handling store guidelines and platform permissions where needed.',
    solutionExplanation: 'Cross-platform frameworks like Flutter maximize velocity when shipping synchronized Android and iOS apps with a small team.',
  },
  {
    id: 'mob-t1-p2',
    orderInTopic: 2,
    title: 'Identify Core Mobile App Architecture Differences vs. Web Apps',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-1',
    topicId: 'mob-t1',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Distinguish installed mobile application traits from standard browser web applications.',
    problemStatement:
      'Consider four platform behaviors: (A) App binaries are packaged and distributed through Google Play or the Apple App Store, (B) Pages execute strictly inside a desktop browser tab without installable store review, (C) Apps manage OS lifecycle states like backgrounding and permissions, (D) Styling relies exclusively on browser DOM CSS files. Which two letters accurately describe installed mobile apps?',
    instructions: [
      'Reply ONLY with the two letters separated by a comma (for example: B, D).',
      'Focus on distribution channels and OS lifecycle integration.',
    ],
    inputLabel: 'Mobile app characteristics',
    inputPlaceholder: 'e.g., A, C',
    expectedOutputOrCriteria: 'Exact letters identifying installed mobile app properties.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['A, C', 'A,C', 'A C', 'C, A', 'C,A'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Installed mobile apps go through app store distribution rather than running only in a browser tab.',
      'Flutter draws widgets directly via its rendering engine rather than browser DOM CSS files.',
    ],
    solution: 'A, C',
    solutionExplanation: 'Installed mobile apps are distributed via app stores (A) and integrate directly with OS lifecycle states and hardware permissions (C).',
  },
  {
    id: 'mob-t2-p1',
    orderInTopic: 1,
    title: 'Verify Flutter Environment & Project Folder Roles',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-1',
    topicId: 'mob-t2',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Diagnose Flutter SDK setup health and locate key files inside a newly generated Flutter project.',
    problemStatement:
      'You just installed Flutter and Android Studio and ran `flutter create study_buddy`. Which command verifies your SDK, Android toolchain, and connected emulators, and which two files hold your Dart source code entry point and package dependencies?',
    instructions: [
      'Name the Flutter CLI diagnostic command.',
      'Identify the main Dart entry file (`lib/main.dart`).',
      'Identify the dependency manifest file (`pubspec.yaml`).',
    ],
    inputLabel: 'CLI command and project files',
    inputPlaceholder: 'Command: ... Entry file: ... Manifest: ...',
    expectedOutputOrCriteria: 'Names flutter doctor, lib/main.dart, and pubspec.yaml.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Names flutter doctor', regexSource: 'flutter\\s+doctor', flags: 'i' },
        { label: 'Identifies lib/main.dart', regexSource: 'main\\.dart', flags: 'i' },
        { label: 'Identifies pubspec.yaml', regexSource: 'pubspec\\.yaml', flags: 'i' },
      ],
    },
    hints: [
      'The CLI diagnostic command sounds like checking the health of your setup.',
      'Dart packages are declared in a YAML file at the project root.',
    ],
    solution:
      'Run `flutter doctor` to inspect the Flutter SDK, Android Studio toolchain, and connected emulators or physical devices. Your Dart entry point lives in `lib/main.dart`, and third-party packages and assets are declared in `pubspec.yaml`.',
    solutionExplanation: '`flutter doctor` is the first diagnostic step for environment setup, while `lib/main.dart` and `pubspec.yaml` anchor every Flutter project.',
  },
  {
    id: 'mob-t2-p2',
    orderInTopic: 2,
    title: 'Fix an Emulator Launch & Hot Reload Workflow Issue',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-1',
    topicId: 'mob-t2',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Troubleshoot missing target devices in `flutter run` and understand when to use hot reload vs. full restart.',
    problemStatement:
      'Running `flutter run` prints "No connected devices." After launching an Android emulator in Android Studio, you update a widget color in `build()` and also add a new asset image in `pubspec.yaml`. How do you verify the emulator is recognized, and should you use Hot Reload or Hot Restart/rebuild for each change?',
    instructions: [
      'Include the command to list connected devices (`flutter devices`).',
      'Specify that UI color updates inside `build()` work with Hot Reload.',
      'Explain that `pubspec.yaml` asset additions require stopping/rebuilding or restarting the app.',
    ],
    inputLabel: 'Debugging workflow answer',
    inputPlaceholder: '1. Check devices using... 2. Hot Reload vs rebuild...',
    expectedOutputOrCriteria: 'Lists flutter devices, assigns Hot Reload to UI color tweak, and full rebuild/restart for pubspec asset change.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses flutter devices', regexSource: 'flutter\\s+devices', flags: 'i' },
        { label: 'Uses Hot Reload for UI tweak', regexSource: 'hot\\s+reload', flags: 'i' },
        { label: 'Requires restart/rebuild for pubspec/assets', regexSource: 'rebuild|restart|pub\\s+get', flags: 'i' },
      ],
    },
    hints: [
      'There is a dedicated `flutter` subcommand that lists available simulators, emulators, and USB devices.',
      'Changes to `pubspec.yaml` are bundled at build time rather than injected via Dart VM hot reload.',
    ],
    solution:
      'Run `flutter devices` to confirm the Android emulator appears. Updating the widget color inside `build()` is reflected immediately with Hot Reload (`r`), whereas adding a new asset in `pubspec.yaml` requires running `flutter pub get` and performing a full rebuild/restart so the asset bundle updates.',
    solutionExplanation: 'Knowing when Hot Reload suffices vs. when a full rebuild is needed prevents hours of wondering why new assets or plugins do not appear.',
  },

  // Stage 2: Dart Programming
  {
    id: 'mob-t3-p1',
    orderInTopic: 1,
    title: 'Implement Null-Safe Dart User Greeting Function',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-2',
    topicId: 'mob-t3',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Write a null-safe Dart function using nullable types, default fallback operators, and string interpolation.',
    problemStatement:
      'Write a Dart function `formatDisplayName(String? nickname, String fallback)` that returns `nickname` trimmed if it is non-null and non-empty, or `fallback` otherwise.',
    instructions: [
      'Accept a nullable `String? nickname` and non-null `String fallback`.',
      'Safely handle null using null-aware access (`?.`) or null check (`!= null`).',
      'Return the trimmed nickname when non-empty, otherwise return `fallback`.',
    ],
    starterPrompt: 'String formatDisplayName(String? nickname, String fallback) {\n  // Your null-safe Dart code here\n}',
    inputLabel: 'Dart function code',
    inputPlaceholder: 'String formatDisplayName(String? nickname, String fallback) { ... }',
    expectedOutputOrCriteria: 'Null-safe Dart function returning trimmed nickname when non-empty and fallback otherwise.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines formatDisplayName with String? param', regexSource: 'String\\s+formatDisplayName\\s*\\(\\s*String\\?', flags: 's' },
        { label: 'Uses trim()', regexSource: '\\.trim\\(\\)', flags: '' },
        { label: 'Handles null or empty check', regexSource: '(\\?\\.|!=\\s*null|\\?\\?)', flags: '' },
        { label: 'Returns fallback', regexSource: 'return\\s+.*fallback', flags: 's' },
      ],
    },
    hints: [
      'You can store `final clean = nickname?.trim() ?? "";` first.',
      'Check `clean.isNotEmpty ? clean : fallback`.',
    ],
    solution:
      'String formatDisplayName(String? nickname, String fallback) {\n  final clean = nickname?.trim() ?? \'\';\n  return clean.isNotEmpty ? clean : fallback;\n}',
    solutionExplanation: 'Dart sound null safety requires explicit `?` types for nullable inputs and safe unwrapping with `?.` and `??` before string operations.',
  },
  {
    id: 'mob-t3-p2',
    orderInTopic: 2,
    title: 'Predict Dart Collection Transformation Output',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-2',
    topicId: 'mob-t3',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Trace Dart Lists, Sets, and higher-order `.where()` / `.toSet()` operations accurately.',
    problemStatement:
      'What is printed by the following Dart code?\n```dart\nvoid main() {\n  final tags = [\'dart\', \'flutter\', \'dart\', \'mobile\'];\n  final filtered = tags.where((t) => t.length > 4).toSet();\n  print(filtered.length);\n}\n```',
    instructions: [
      'Output ONLY the exact integer printed to the console.',
      'Remember that `.toSet()` removes duplicate elements.',
    ],
    inputLabel: 'Printed integer output',
    inputPlaceholder: 'e.g., 2',
    expectedOutputOrCriteria: 'Exact integer printed by `print(filtered.length)`.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['2'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Check string lengths: "dart" has 4 characters, "flutter" has 7, "mobile" has 6.',
      'Wait—check the condition `> 4` carefully!',
    ],
    solution: '2',
    solutionExplanation: 'Only "flutter" (length 7) and "mobile" (length 6) have length > 4, so the resulting Set has 2 unique elements.',
  },
  {
    id: 'mob-t4-p1',
    orderInTopic: 1,
    title: 'Design a Dart Class with Named Constructor and Encapsulation',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-2',
    topicId: 'mob-t4',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Model domain state in Dart using classes, private fields, getters, and constructor validation.',
    problemStatement:
      'Create a Dart class `CourseProgress` with a private integer `_completedLessons` (initialized to 0), a `final int totalLessons`, a constructor validating `totalLessons > 0`, a getter `completedLessons`, and a `markCompleted()` method that increments `_completedLessons` without exceeding `totalLessons`.',
    instructions: [
      'Declare `class CourseProgress` with `final int totalLessons` and private `int _completedLessons = 0`.',
      'Provide a getter `int get completedLessons => _completedLessons;`.',
      'Implement `void markCompleted()` guarding `_completedLessons < totalLessons`.',
    ],
    starterPrompt: 'class CourseProgress {\n  // Define fields, constructor, getter, and markCompleted()\n}',
    inputLabel: 'Dart CourseProgress class',
    inputPlaceholder: 'class CourseProgress { ... }',
    expectedOutputOrCriteria: 'Encapsulated Dart class using underscore privacy, constructor, getter, and bounded increment method.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Declares class CourseProgress', regexSource: 'class\\s+CourseProgress', flags: '' },
        { label: 'Uses private _completedLessons field', regexSource: '_completedLessons', flags: '' },
        { label: 'Exposes completedLessons getter', regexSource: 'get\\s+completedLessons', flags: '' },
        { label: 'Defines markCompleted method with bound check', regexSource: 'markCompleted\\s*\\(\\).*<\\s*totalLessons', flags: 's' },
      ],
    },
    hints: [
      'In Dart, identifiers starting with `_` (like `_completedLessons`) are library-private.',
      'Inside `markCompleted()`, use `if (_completedLessons < totalLessons) { _completedLessons++; }`.',
    ],
    solution:
      'class CourseProgress {\n  final int totalLessons;\n  int _completedLessons = 0;\n\n  CourseProgress(this.totalLessons) {\n    if (totalLessons <= 0) throw ArgumentError(\'totalLessons must be positive\');\n  }\n\n  int get completedLessons => _completedLessons;\n\n  void markCompleted() {\n    if (_completedLessons < totalLessons) {\n      _completedLessons++;\n    }\n  }\n}',
    solutionExplanation: 'Dart uses library-private `_` fields paired with public getters and mutator methods to enforce invariants cleanly.',
  },
  {
    id: 'mob-t4-p2',
    orderInTopic: 2,
    title: 'Fix an Inheritance & Interface Override Bug in Dart',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-2',
    topicId: 'mob-t4',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Identify missing `@override` / abstract method implementations when extending or implementing classes in Dart.',
    problemStatement:
      'A developer writes:\n```dart\nabstract class Notifier {\n  void send(String message);\n}\nclass EmailNotifier implements Notifier {\n  void notify(String message) => print(message);\n}\n```\nExplain why this fails to compile and show the corrected `EmailNotifier` class.',
    instructions: [
      'Identify that `implements Notifier` requires implementing `void send(String message)` exactly.',
      'Provide the corrected `EmailNotifier` with `@override void send(String message)`.',
    ],
    inputLabel: 'Bug explanation and fixed Dart class',
    inputPlaceholder: 'EmailNotifier fails because... Fixed class: ...',
    expectedOutputOrCriteria: 'Identifies missing send() implementation and writes @override void send(String message).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains missing send implementation', regexSource: 'send', flags: '' },
        { label: 'Uses @override', regexSource: '@override', flags: '' },
        { label: 'Implements void send(String message)', regexSource: 'void\\s+send\\s*\\(\\s*String\\s+', flags: '' },
      ],
    },
    hints: [
      '`implements` enforces the full contract of `Notifier`, and `notify` has a different method name than `send`.',
    ],
    solution:
      'EmailNotifier fails to compile because `implements Notifier` requires implementing the `send(String message)` method, but the class defined `notify` instead.\n\n```dart\nclass EmailNotifier implements Notifier {\n  @override\n  void send(String message) => print(message);\n}\n```',
    solutionExplanation: 'In Dart, every class defines an implicit interface; `implements` forces concrete overrides for all methods on that interface.',
  },

  // Stage 3: Flutter Fundamentals and UI
  {
    id: 'mob-t5-p1',
    orderInTopic: 1,
    title: 'Build a Counter StatefulWidget Following the Widget Lifecycle',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-3',
    topicId: 'mob-t5',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Implement a StatefulWidget using `createState`, `initState`, `setState`, and `build` properly.',
    problemStatement:
      'Write a Flutter `StatefulWidget` named `StepCounter` that starts `_steps` at `0` in `initState()` and increments `_steps` inside `setState` when an `ElevatedButton` is pressed.',
    instructions: [
      'Extend `StatefulWidget` and return `_StepCounterState` from `createState()`.',
      'Initialize `_steps = 0` in `initState()` calling `super.initState()`.',
      'Update `_steps` inside `setState(() { _steps++; })` inside `ElevatedButton(onPressed: ...)`.',
    ],
    starterPrompt: 'class StepCounter extends StatefulWidget {\n  const StepCounter({super.key});\n  // Complete StatefulWidget and State class\n}',
    inputLabel: 'Flutter StatefulWidget code',
    inputPlaceholder: 'class StepCounter extends StatefulWidget { ... }',
    expectedOutputOrCriteria: 'Complete StatefulWidget and State class using initState, setState, and ElevatedButton.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Extends StatefulWidget', regexSource: 'extends\\s+StatefulWidget', flags: '' },
        { label: 'Implements createState()', regexSource: 'createState\\s*\\(', flags: '' },
        { label: 'Calls super.initState() in initState', regexSource: 'initState\\s*\\(\\).*super\\.initState\\(\\)', flags: 's' },
        { label: 'Calls setState() on button press', regexSource: 'setState\\s*\\(', flags: '' },
      ],
    },
    hints: [
      'Keep mutable `_steps` on the `State<StepCounter>` subclass, not on the immutable `StatefulWidget`.',
    ],
    solution:
      'class StepCounter extends StatefulWidget {\n  const StepCounter({super.key});\n  @override\n  State<StepCounter> createState() => _StepCounterState();\n}\n\nclass _StepCounterState extends State<StepCounter> {\n  int _steps = 0;\n\n  @override\n  void initState() {\n    super.initState();\n    _steps = 0;\n  }\n\n  @override\n  Widget build(BuildContext context) {\n    return ElevatedButton(\n      onPressed: () => setState(() => _steps++),\n      child: Text(\'Steps: $_steps\'),\n    );\n  }\n}',
    solutionExplanation: 'Widgets in Flutter are immutable blueprints; mutable state lives in the associated `State` object and triggers UI rebuilds via `setState()`.',
  },
  {
    id: 'mob-t5-p2',
    orderInTopic: 2,
    title: 'Identify Resource Leaks in StatefulWidget Lifecycle',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-3',
    topicId: 'mob-t5',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Prevent memory leaks by disposing `TextEditingController` instances in `dispose()`.',
    problemStatement:
      'A `StatefulWidget` creates `final _emailController = TextEditingController();` in `initState()` to read login input, but never overrides `dispose()`. Explain what lifecycle risk this creates and write the missing `dispose()` override.',
    instructions: [
      'State that omitting `dispose()` leaks controller listeners/memory when the widget leaves the tree.',
      'Provide `@override void dispose()` calling `_emailController.dispose()` and `super.dispose()`.',
    ],
    inputLabel: 'Lifecycle fix',
    inputPlaceholder: 'Missing dispose() causes... Fix: @override void dispose() ...',
    expectedOutputOrCriteria: 'Identifies memory/listener leak and disposes controller before calling super.dispose().',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies memory/resource leak', regexSource: 'leak|memory', flags: 'i' },
        { label: 'Disposes _emailController', regexSource: '_emailController\\.dispose\\(\\)', flags: '' },
        { label: 'Calls super.dispose()', regexSource: 'super\\.dispose\\(\\)', flags: '' },
      ],
    },
    hints: [
      'Controllers hold listeners that remain allocated until `.dispose()` is invoked.',
    ],
    solution:
      'Omitting `dispose()` causes a memory and listener leak because `_emailController` stays allocated after the widget is unmounted.\n\n```dart\n@override\nvoid dispose() {\n  _emailController.dispose();\n  super.dispose();\n}\n```',
    solutionExplanation: 'Always dispose controllers, FocusNodes, and StreamSubscriptions in `dispose()` before calling `super.dispose()`.',
  },
  {
    id: 'mob-t6-p1',
    orderInTopic: 1,
    title: 'Compose a Reusable Flutter Profile Card Widget',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-3',
    topicId: 'mob-t6',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Combine `Card`, `Padding`, `Row`, `Column`, `Icon`, and `Text` into a clean reusable `StatelessWidget`.',
    problemStatement:
      'Build a reusable `StatelessWidget` named `StudentBadgeCard` accepting `final String name` and `final String track`. Render a `Card` with `Padding` containing a `Row` of an `Icon(Icons.school)` and a `Column` displaying `name` and `track`.',
    instructions: [
      'Define `class StudentBadgeCard extends StatelessWidget` with `name` and `track` constructor parameters.',
      'Return a `Card` wrapping `Padding` and a `Row` containing `Icon` and `Column`.',
      'Use `CrossAxisAlignment.start` on the `Column` so text aligns left cleanly.',
    ],
    starterPrompt: 'class StudentBadgeCard extends StatelessWidget {\n  // Add fields, constructor, and build()\n}',
    inputLabel: 'Flutter card widget',
    inputPlaceholder: 'class StudentBadgeCard extends StatelessWidget { ... }',
    expectedOutputOrCriteria: 'Reusable StatelessWidget composing Card, Padding, Row, Icon, Column, and Text.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Extends StatelessWidget', regexSource: 'extends\\s+StatelessWidget', flags: '' },
        { label: 'Uses Card and Padding', regexSource: 'Card\\(.*Padding\\(', flags: 's' },
        { label: 'Uses Row and Column', regexSource: 'Row\\(.*Column\\(', flags: 's' },
        { label: 'Renders Icon and Text widgets', regexSource: 'Icon\\(.*Text\\(', flags: 's' },
      ],
    },
    hints: [
      'Remember `Column` takes `crossAxisAlignment: CrossAxisAlignment.start` and `children: [Text(name), Text(track)]`.',
    ],
    solution:
      'class StudentBadgeCard extends StatelessWidget {\n  final String name;\n  final String track;\n  const StudentBadgeCard({super.key, required this.name, required this.track});\n\n  @override\n  Widget build(BuildContext context) {\n    return Card(\n      child: Padding(\n        padding: const EdgeInsets.all(16),\n        child: Row(\n          children: [\n            const Icon(Icons.school),\n            const SizedBox(width: 12),\n            Column(\n              crossAxisAlignment: CrossAxisAlignment.start,\n              children: [Text(name), Text(track)],\n            ),\n          ],\n        ),\n      ),\n    );\n  }\n}',
    solutionExplanation: 'Flutter UIs compose small single-purpose layout widgets (`Card`, `Padding`, `Row`, `Column`) into clean reusable components.',
  },
  {
    id: 'mob-t6-p2',
    orderInTopic: 2,
    title: 'Fix an Unbounded ListView Overflow Inside a Column',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-3',
    topicId: 'mob-t6',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Resolve Flutter vertical viewport layout constraints when placing a `ListView` inside a `Column`.',
    problemStatement:
      'Placing `ListView.builder(...)` directly inside a `Column` throws `"Vertical viewport was given unbounded height"`. Explain why this happens and give the standard Flutter fix.',
    instructions: [
      'Explain that `Column` gives infinite vertical constraints while `ListView` tries to expand to fill available height.',
      'Wrap the `ListView.builder` in an `Expanded` (or `Flexible`) widget inside the `Column`.',
    ],
    inputLabel: 'Layout fix explanation',
    inputPlaceholder: 'This error occurs because... Wrap ListView in...',
    expectedOutputOrCriteria: 'Explains unbounded Column height constraint and wraps ListView in Expanded.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains unbounded height constraint', regexSource: 'unbounded|infinite', flags: 'i' },
        { label: 'Uses Expanded or Flexible wrapper', regexSource: 'Expanded|Flexible', flags: '' },
      ],
    },
    hints: [
      'Which Flex wrapper gives a child the remaining bounded height inside a `Column`?',
    ],
    solution:
      'A `Column` passes unbounded vertical height constraints to its children, but `ListView` needs a finite viewport height to scroll. Wrap the `ListView.builder` inside an `Expanded` widget so it receives the remaining screen height cleanly.',
    solutionExplanation: 'Every Flutter layout exception traces back to parent-child box constraints; `Expanded` bounds scrollable lists inside `Column`s.',
  },

  // Stage 4: Navigation and User Interaction
  {
    id: 'mob-t7-p1',
    orderInTopic: 1,
    title: 'Navigate and Pass Arguments Between Flutter Screens',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-4',
    topicId: 'mob-t7',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Push a detail screen using `Navigator.push` and pass typed data via constructor arguments.',
    problemStatement:
      'Inside an `onTap` callback in `CourseListScreen`, navigate to `CourseDetailScreen(courseId: \'mob-101\')` using `Navigator.push` and `MaterialPageRoute`, and show how `CourseDetailScreen` pops back with `Navigator.pop(context)`.',
    instructions: [
      'Call `Navigator.push(context, MaterialPageRoute(builder: (_) => const CourseDetailScreen(courseId: \'mob-101\')))`.',
      'Show `Navigator.pop(context)` for returning to the previous screen.',
    ],
    starterPrompt: 'void openDetail(BuildContext context) {\n  // Push CourseDetailScreen\n}',
    inputLabel: 'Flutter Navigator push & pop code',
    inputPlaceholder: 'Navigator.push(context, MaterialPageRoute(...)); ... Navigator.pop(context);',
    expectedOutputOrCriteria: 'Uses Navigator.push with MaterialPageRoute passing courseId and Navigator.pop(context).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Calls Navigator.push', regexSource: 'Navigator\\.push\\s*\\(', flags: '' },
        { label: 'Uses MaterialPageRoute', regexSource: 'MaterialPageRoute', flags: '' },
        { label: 'Passes courseId to CourseDetailScreen', regexSource: 'CourseDetailScreen\\s*\\(\\s*courseId', flags: '' },
        { label: 'Calls Navigator.pop(context)', regexSource: 'Navigator\\.pop\\s*\\(\\s*context', flags: '' },
      ],
    },
    hints: [
      '`MaterialPageRoute(builder: (context) => ...)` creates the route pushed onto the Navigator stack.',
    ],
    solution:
      'void openDetail(BuildContext context) {\n  Navigator.push(\n    context,\n    MaterialPageRoute(\n      builder: (context) => const CourseDetailScreen(courseId: \'mob-101\'),\n    ),\n  );\n}\n\n// Inside CourseDetailScreen Back button:\n// Navigator.pop(context);',
    solutionExplanation: 'Flutter manages screens as a stack of routes; `push` adds a screen with constructor arguments and `pop` removes it.',
  },
  {
    id: 'mob-t7-p2',
    orderInTopic: 2,
    title: 'Validate a Login Form with GlobalKey<FormState>',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-4',
    topicId: 'mob-t7',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 8,
    learningObjective: 'Validate user input cleanly using `Form`, `TextFormField` validators, and `GlobalKey<FormState>`.',
    problemStatement:
      'Write a `TextFormField` validator and submit handler using `_formKey = GlobalKey<FormState>()` so submitting rejects empty emails or strings lacking `@`, displaying an inline validation error instead of submitting.',
    instructions: [
      'Create `_formKey = GlobalKey<FormState>()`.',
      'Provide a `validator: (value) { ... }` checking `value == null || !value.contains(\'@\')`.',
      'Check `if (_formKey.currentState!.validate())` before submitting.',
    ],
    starterPrompt: 'final _formKey = GlobalKey<FormState>();\n// Show TextFormField validator and submit check',
    inputLabel: 'Form validation snippet',
    inputPlaceholder: 'TextFormField(validator: (value) { ... }) ... _formKey.currentState!.validate()',
    expectedOutputOrCriteria: 'Uses GlobalKey<FormState>, TextFormField validator checking @, and currentState!.validate().',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses GlobalKey<FormState>', regexSource: 'GlobalKey<FormState>', flags: '' },
        { label: 'Defines TextFormField validator', regexSource: 'validator\\s*:\\s*\\(', flags: '' },
        { label: 'Checks for @ symbol', regexSource: '@', flags: '' },
        { label: 'Calls validate() on _formKey.currentState', regexSource: '_formKey\\.currentState!?\\.validate\\(\\)', flags: '' },
      ],
    },
    hints: [
      'A `validator` returns an error string when invalid and `null` when valid.',
    ],
    solution:
      'final _formKey = GlobalKey<FormState>();\n\nTextFormField(\n  validator: (value) {\n    if (value == null || !value.contains(\'@\')) {\n      return \'Enter a valid email address\';\n    }\n    return null;\n  },\n);\n\nvoid onSubmit() {\n  if (_formKey.currentState!.validate()) {\n    // Proceed with login\n  }\n}',
    solutionExplanation: '`Form` coordinates all child `TextFormField` validators at once when `_formKey.currentState!.validate()` is invoked.',
  },

  // Stage 5: State Management and Responsive UI
  {
    id: 'mob-t8-p1',
    orderInTopic: 1,
    title: 'Share Cart State Across Screens with ChangeNotifier & Provider',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-5',
    topicId: 'mob-t8',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 12,
    learningObjective: 'Lift shared state out of individual widgets using `ChangeNotifier`, `notifyListeners()`, and `context.watch`.',
    problemStatement:
      'Implement a `CartModel extends ChangeNotifier` holding a private `_items` list, an `addItem(String item)` method that calls `notifyListeners()`, and show how a header badge widget reads `context.watch<CartModel>().items.length`.',
    instructions: [
      'Create `class CartModel extends ChangeNotifier` with `addItem` calling `notifyListeners()`.',
      'Expose a read-only getter `List<String> get items => List.unmodifiable(_items);`.',
      'Show `context.watch<CartModel>()` (or `Consumer<CartModel>`) reading the item count in a widget.',
    ],
    starterPrompt: 'class CartModel extends ChangeNotifier {\n  // Implement shared cart state\n}',
    inputLabel: 'Provider ChangeNotifier implementation',
    inputPlaceholder: 'class CartModel extends ChangeNotifier { ... }',
    expectedOutputOrCriteria: 'Defines ChangeNotifier calling notifyListeners() and UI widget reacting via context.watch or Consumer.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Extends ChangeNotifier', regexSource: 'extends\\s+ChangeNotifier', flags: '' },
        { label: 'Calls notifyListeners()', regexSource: 'notifyListeners\\(\\)', flags: '' },
        { label: 'Reads CartModel reactively in UI', regexSource: '(context\\.watch<CartModel>|Consumer<CartModel>)', flags: '' },
      ],
    },
    hints: [
      'Do not forget `notifyListeners()` after mutating `_items`, otherwise listeners will not rebuild.',
    ],
    solution:
      'class CartModel extends ChangeNotifier {\n  final List<String> _items = [];\n  List<String> get items => List.unmodifiable(_items);\n\n  void addItem(String item) {\n    _items.add(item);\n    notifyListeners();\n  }\n}\n\n// Inside a widget build method:\n// final count = context.watch<CartModel>().items.length;',
    solutionExplanation: '`ChangeNotifier` + `Provider` decouples business state from widget trees so multiple screens stay synchronized.',
  },
  {
    id: 'mob-t8-p2',
    orderInTopic: 2,
    title: 'Select Between Local setState and App-Wide State Management',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-5',
    topicId: 'mob-t8',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Choose appropriately between ephemeral widget state (`setState`) and shared state (`Provider`/`Riverpod`).',
    problemStatement:
      'Your app has (1) a password visibility eye-toggle inside a single login field and (2) the signed-in user profile needed across Settings, Home, and Checkout screens. Which state mechanism fits each, and why?',
    instructions: [
      'Assign `setState` (ephemeral local state) to the password visibility toggle.',
      'Assign shared state (`Provider` or `Riverpod`) to the signed-in user profile.',
      'Explain why putting local UI toggles in global state adds unnecessary complexity.',
    ],
    inputLabel: 'State management decision',
    inputPlaceholder: '1. Password toggle: ... 2. User profile: ...',
    expectedOutputOrCriteria: 'Uses setState for single-widget password toggle and Provider/Riverpod for cross-screen user profile.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Assigns setState to local toggle', regexSource: 'setState', flags: '' },
        { label: 'Assigns Provider or Riverpod to shared user state', regexSource: 'provider|riverpod', flags: 'i' },
        { label: 'Mentions local vs shared scope', regexSource: 'local|ephemeral|shared|multiple screens|across', flags: 'i' },
      ],
    },
    hints: [
      'Ask: does any other screen care whether the password field is currently obscured?',
    ],
    solution:
      'Use local `setState` for the password visibility toggle because that boolean is ephemeral UI state confined to a single widget. Use `Provider` or `Riverpod` for the signed-in user profile because multiple screens (Home, Settings, Checkout) depend on and react to changes in the active user.',
    solutionExplanation: 'Keeping ephemeral state local and elevating only truly shared state keeps Flutter codebases simple and maintainable.',
  },
  {
    id: 'mob-t9-p1',
    orderInTopic: 1,
    title: 'Build a Responsive Layout Using LayoutBuilder Breakpoints',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-5',
    topicId: 'mob-t9',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Adapt mobile vs. tablet layouts dynamically based on parent width constraints with `LayoutBuilder`.',
    problemStatement:
      'Write a Flutter widget snippet using `LayoutBuilder` that renders a single-column `Column` when `constraints.maxWidth < 600` (phone) and a side-by-side `Row` when `constraints.maxWidth >= 600` (tablet).',
    instructions: [
      'Use `LayoutBuilder(builder: (context, constraints) { ... })`.',
      'Check `constraints.maxWidth >= 600` (or `< 600`).',
      'Return a `Row` for wide layouts and `Column` for narrow layouts.',
    ],
    starterPrompt: 'Widget buildResponsive(Widget primary, Widget secondary) {\n  return LayoutBuilder(\n    builder: (context, constraints) {\n      // Return Row or Column based on maxWidth\n    },\n  );\n}',
    inputLabel: 'Flutter LayoutBuilder snippet',
    inputPlaceholder: 'LayoutBuilder(builder: (context, constraints) { ... })',
    expectedOutputOrCriteria: 'Uses LayoutBuilder checking constraints.maxWidth 600 to switch between Column and Row.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses LayoutBuilder', regexSource: 'LayoutBuilder', flags: '' },
        { label: 'Checks constraints.maxWidth against 600', regexSource: 'constraints\\.maxWidth.*600', flags: '' },
        { label: 'Switches between Row and Column', regexSource: 'Row\\(.*Column\\(|Column\\(.*Row\\(', flags: 's' },
      ],
    },
    hints: [
      'Remember to wrap children in `Expanded` inside the `Row` if they share horizontal space evenly.',
    ],
    solution:
      'Widget buildResponsive(Widget primary, Widget secondary) {\n  return LayoutBuilder(\n    builder: (context, constraints) {\n      if (constraints.maxWidth >= 600) {\n        return Row(children: [Expanded(child: primary), Expanded(child: secondary)]);\n      }\n      return Column(children: [primary, secondary]);\n    },\n  );\n}',
    solutionExplanation: '`LayoutBuilder` reacts to parent box constraints rather than raw screen size, making adaptive widgets work in split-screen and tablets.',
  },
  {
    id: 'mob-t9-p2',
    orderInTopic: 2,
    title: 'Add Accessibility Semantics for Screen Readers in Custom Buttons',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-5',
    topicId: 'mob-t9',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 8,
    learningObjective: 'Make custom icon-only or gesture-wrapped Flutter widgets accessible to TalkBack and VoiceOver.',
    problemStatement:
      'A custom bookmark tile wraps an icon inside `GestureDetector` without text. Wrap it in Flutter\'s `Semantics` widget so screen readers announce `"Bookmark lesson"` as a button.',
    instructions: [
      'Wrap the interactive icon in `Semantics(...)`.',
      'Set `button: true` and a descriptive `label: \'Bookmark lesson\'`.',
    ],
    starterPrompt: 'Widget buildBookmarkButton(VoidCallback onTap) {\n  // Wrap with Semantics\n}',
    inputLabel: 'Accessible Flutter widget code',
    inputPlaceholder: 'Semantics(button: true, label: ..., child: ...)',
    expectedOutputOrCriteria: 'Wraps GestureDetector/Icon in Semantics with button: true and a descriptive label.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses Semantics widget', regexSource: 'Semantics\\s*\\(', flags: '' },
        { label: 'Marks button: true', regexSource: 'button\\s*:\\s*true', flags: '' },
        { label: 'Provides clear accessibility label', regexSource: 'label\\s*:\\s*[\'"]Bookmark', flags: 'i' },
      ],
    },
    hints: [
      '`Semantics(button: true, label: \'Bookmark lesson\', child: GestureDetector(...))` exposes role and label to TalkBack/VoiceOver.',
    ],
    solution:
      'Widget buildBookmarkButton(VoidCallback onTap) {\n  return Semantics(\n    button: true,\n    label: \'Bookmark lesson\',\n    child: GestureDetector(\n      onTap: onTap,\n      child: const Icon(Icons.bookmark_border),\n    ),\n  );\n}',
    solutionExplanation: 'Explicit `Semantics` labels ensure users relying on TalkBack or VoiceOver hear meaningful actions instead of "unlabeled button".',
  },

  // Stage 6: API Integration and Asynchronous Programming
  {
    id: 'mob-t10-p1',
    orderInTopic: 1,
    title: 'Parse a JSON User Payload with a Factory Constructor',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-6',
    topicId: 'mob-t10',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Deserialize JSON maps from REST APIs into strongly typed Dart model objects safely.',
    problemStatement:
      'Create a Dart class `Article` with `final int id` and `final String title`, and implement `factory Article.fromJson(Map<String, dynamic> json)` to parse `{"id": 12, "title": "Flutter HTTP"}`.',
    instructions: [
      'Declare `final int id` and `final String title`.',
      'Write `factory Article.fromJson(Map<String, dynamic> json)` returning `Article(id: json[\'id\'] as int, title: json[\'title\'] as String)`.',
    ],
    starterPrompt: 'class Article {\n  // Add fields and Article.fromJson factory\n}',
    inputLabel: 'Dart model with fromJson',
    inputPlaceholder: 'class Article { ... factory Article.fromJson(Map<String, dynamic> json) { ... } }',
    expectedOutputOrCriteria: 'Typed Dart model class with factory fromJson(Map<String, dynamic> json).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Declares class Article', regexSource: 'class\\s+Article', flags: '' },
        { label: 'Implements factory Article.fromJson', regexSource: 'factory\\s+Article\\.fromJson\\s*\\(\\s*Map<String,\\s*dynamic>', flags: '' },
        { label: 'Reads id and title from json map', regexSource: 'json\\s*\\[\\s*[\'"]id[\'"]\\s*\\].*json\\s*\\[\\s*[\'"]title[\'"]\\s*\\]', flags: 's' },
      ],
    },
    hints: [
      'Inside the factory constructor, extract `json[\'id\'] as int` and `json[\'title\'] as String`.',
    ],
    solution:
      'class Article {\n  final int id;\n  final String title;\n  const Article({required this.id, required this.title});\n\n  factory Article.fromJson(Map<String, dynamic> json) {\n    return Article(\n      id: json[\'id\'] as int,\n      title: json[\'title\'] as String,\n    );\n  }\n}',
    solutionExplanation: 'Strongly typed `fromJson` factories catch schema mismatches early instead of passing raw dynamic maps through UI widgets.',
  },
  {
    id: 'mob-t10-p2',
    orderInTopic: 2,
    title: 'Handle HTTP Status Codes and Error States in FutureBuilder',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-6',
    topicId: 'mob-t10',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 8,
    learningObjective: 'Handle non-200 HTTP responses and render loading/error/data states cleanly in Flutter.',
    problemStatement:
      'A developer writes `final data = jsonDecode(response.body);` without checking `response.statusCode`, causing crashes when the server returns HTTP 500 HTML error pages. Show how to validate `response.statusCode == 200` and render loading vs. error states in `FutureBuilder`.',
    instructions: [
      'Check `if (response.statusCode != 200) throw Exception(...)` before calling `jsonDecode`.',
      'In `FutureBuilder`, handle `snapshot.connectionState == ConnectionState.waiting` and `snapshot.hasError`.',
    ],
    inputLabel: 'HTTP error handling & FutureBuilder fix',
    inputPlaceholder: 'if (response.statusCode != 200) ... snapshot.hasError ...',
    expectedOutputOrCriteria: 'Checks statusCode == 200 before jsonDecode and handles waiting + hasError in FutureBuilder.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Checks response.statusCode', regexSource: 'statusCode', flags: '' },
        { label: 'Guards against non-200 status before decode', regexSource: '200', flags: '' },
        { label: 'Checks snapshot.hasError', regexSource: 'snapshot\\.hasError', flags: '' },
        { label: 'Shows loading indicator while waiting', regexSource: '(ConnectionState\\.waiting|CircularProgressIndicator)', flags: '' },
      ],
    },
    hints: [
      'Only decode JSON after verifying `response.statusCode == 200`, and throw an exception otherwise so `snapshot.hasError` becomes true.',
    ],
    solution:
      'Check `if (response.statusCode != 200) { throw Exception(\'HTTP ${response.statusCode}\'); }` before calling `jsonDecode(response.body)`.\n\nIn `FutureBuilder`, check `if (snapshot.connectionState == ConnectionState.waiting) return const CircularProgressIndicator();` and `if (snapshot.hasError) return Text(\'Failed to load data\');` before reading `snapshot.data`.',
    solutionExplanation: 'Checking HTTP status codes before parsing JSON prevents FormatExceptions and lets `FutureBuilder` surface clean retry/error UI.',
  },
  {
    id: 'mob-t11-p1',
    orderInTopic: 1,
    title: 'Write an Async Function with Try-Catch Error Recovery',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-6',
    topicId: 'mob-t11',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 8,
    learningObjective: 'Use `Future`, `async`, `await`, and `try/catch` to handle asynchronous failures safely in Dart.',
    problemStatement:
      'Write an `async` Dart function `Future<String> loadHeadline(Future<String> Function() fetcher)` that awaits `fetcher()`, returns the headline on success, and catches any error to return `"Offline fallback"`.',
    instructions: [
      'Declare `Future<String> loadHeadline(...) async`.',
      'Await `fetcher()` inside a `try` block.',
      'Return `"Offline fallback"` inside `catch (e)`.',
    ],
    starterPrompt: 'Future<String> loadHeadline(Future<String> Function() fetcher) async {\n  // Use try / catch with await\n}',
    inputLabel: 'Async Dart function',
    inputPlaceholder: 'Future<String> loadHeadline(...) async { try { ... } catch (e) { ... } }',
    expectedOutputOrCriteria: 'Uses async/await inside try/catch returning fallback string on error.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Returns Future<String> with async', regexSource: 'Future<String>\\s+loadHeadline.*async', flags: 's' },
        { label: 'Awaits fetcher() in try block', regexSource: 'try\\s*\\{.*await\\s+fetcher\\(\\)', flags: 's' },
        { label: 'Catches error and returns Offline fallback', regexSource: 'catch\\s*\\(.*return\\s+[\'"]Offline fallback[\'"]', flags: 's' },
      ],
    },
    hints: [
      'Wrap `return await fetcher();` inside `try { ... } catch (_) { return \'Offline fallback\'; }`.',
    ],
    solution:
      'Future<String> loadHeadline(Future<String> Function() fetcher) async {\n  try {\n    return await fetcher();\n  } catch (_) {\n    return \'Offline fallback\';\n  }\n}',
    solutionExplanation: 'Handling async exceptions with `try/catch` prevents unhandled `Future` rejections from crashing UI flows.',
  },
  {
    id: 'mob-t11-p2',
    orderInTopic: 2,
    title: 'Predict Event Order with Dart Futures and Synchronous Code',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-6',
    topicId: 'mob-t11',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Trace how the Dart event loop executes synchronous statements vs. `Future(() => ...)` callbacks.',
    problemStatement:
      'What three letters (separated by spaces) are printed in order by this Dart program?\n```dart\nvoid main() {\n  print(\'A\');\n  Future(() => print(\'B\'));\n  print(\'C\');\n}\n```',
    instructions: [
      'Enter ONLY the three letters separated by single spaces (e.g. A B C).',
      'Remember `Future(...)` schedules work on the event queue after synchronous code finishes.',
    ],
    inputLabel: 'Printed letters in order',
    inputPlaceholder: 'e.g., A C B',
    expectedOutputOrCriteria: 'Exact sequence of synchronous and event-queue prints.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['A C B', 'A, C, B'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      '`print(\'A\')` and `print(\'C\')` are synchronous; `Future(() => ...)` runs in a later event-loop turn.',
    ],
    solution: 'A C B',
    solutionExplanation: 'Dart finishes all synchronous statements (`A`, then `C`) in `main()` before draining the event queue (`B`).',
  },

  // Stage 7: Data Storage and Backend
  {
    id: 'mob-t12-p1',
    orderInTopic: 1,
    title: 'Persist User Theme Preference with SharedPreferences',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-7',
    topicId: 'mob-t12',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 8,
    learningObjective: 'Save and read lightweight key-value settings locally using `SharedPreferences`.',
    problemStatement:
      'Write two async Dart functions: `saveDarkMode(bool enabled)` storing a boolean under key `"dark_mode"` in `SharedPreferences`, and `loadDarkMode()` returning `bool` defaulting to `false` when unset.',
    instructions: [
      'Obtain the instance using `await SharedPreferences.getInstance()`.',
      'Use `prefs.setBool(\'dark_mode\', enabled)` in `saveDarkMode`.',
      'Return `prefs.getBool(\'dark_mode\') ?? false` in `loadDarkMode`.',
    ],
    starterPrompt: 'Future<void> saveDarkMode(bool enabled) async {\n  // ...\n}\nFuture<bool> loadDarkMode() async {\n  // ...\n}',
    inputLabel: 'SharedPreferences read/write code',
    inputPlaceholder: 'final prefs = await SharedPreferences.getInstance(); ...',
    expectedOutputOrCriteria: 'Uses SharedPreferences.getInstance(), setBool, and getBool with ?? false fallback.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Obtains SharedPreferences instance', regexSource: 'SharedPreferences\\.getInstance\\(\\)', flags: '' },
        { label: 'Saves dark_mode with setBool', regexSource: 'setBool\\(\\s*[\'"]dark_mode[\'"]\\s*,\\s*enabled\\s*\\)', flags: '' },
        { label: 'Reads dark_mode with ?? false fallback', regexSource: 'getBool\\(\\s*[\'"]dark_mode[\'"]\\s*\\)\\s*\\?\\?\\s*false', flags: '' },
      ],
    },
    hints: [
      '`SharedPreferences.getInstance()` is asynchronous, so await it in both functions.',
    ],
    solution:
      'Future<void> saveDarkMode(bool enabled) async {\n  final prefs = await SharedPreferences.getInstance();\n  await prefs.setBool(\'dark_mode\', enabled);\n}\n\nFuture<bool> loadDarkMode() async {\n  final prefs = await SharedPreferences.getInstance();\n  return prefs.getBool(\'dark_mode\') ?? false;\n}',
    solutionExplanation: '`SharedPreferences` is ideal for small non-sensitive settings like theme mode, whereas structured records belong in SQLite.',
  },
  {
    id: 'mob-t12-p2',
    orderInTopic: 2,
    title: 'Write a Parameterized SQLite Query Using sqflite',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-7',
    topicId: 'mob-t12',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Perform safe local SQLite CRUD reads using `where` and `whereArgs` in `sqflite`.',
    problemStatement:
      'Given an open `Database db` with a `notes(id, title, archived)` table, write a query using `db.query` that safely fetches non-archived notes (`archived = 0`) using `where` and `whereArgs` instead of string interpolation.',
    instructions: [
      'Call `await db.query(\'notes\', where: \'archived = ?\', whereArgs: [0])`.',
      'Do not concatenate values directly into the SQL `where` clause.',
    ],
    starterPrompt: 'Future<List<Map<String, Object?>>> getActiveNotes(Database db) async {\n  // Query active notes safely\n}',
    inputLabel: 'sqflite parameterized query',
    inputPlaceholder: 'return db.query(\'notes\', where: ..., whereArgs: ...);',
    expectedOutputOrCriteria: 'Uses db.query with parameterized where: \'archived = ?\' and whereArgs: [0].',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Queries notes table via db.query', regexSource: 'db\\.query\\s*\\(\\s*[\'"]notes[\'"]', flags: '' },
        { label: 'Uses placeholder ? in where clause', regexSource: 'where\\s*:\\s*[\'"]archived\\s*=\\s*\\?[\'"]', flags: '' },
        { label: 'Passes [0] in whereArgs', regexSource: 'whereArgs\\s*:\\s*\\[\\s*0\\s*\\]', flags: '' },
      ],
    },
    hints: [
      '`where: \'archived = ?\', whereArgs: [0]` binds the value safely.',
    ],
    solution:
      'Future<List<Map<String, Object?>>> getActiveNotes(Database db) async {\n  return db.query(\n    \'notes\',\n    where: \'archived = ?\',\n    whereArgs: [0],\n  );\n}',
    solutionExplanation: 'Using `whereArgs` prevents SQL injection and avoids quoting bugs even in local mobile SQLite databases.',
  },
  {
    id: 'mob-t13-p1',
    orderInTopic: 1,
    title: 'Stream Live Cloud Firestore Updates with StreamBuilder',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-7',
    topicId: 'mob-t13',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Listen to real-time Firestore collection snapshots in Flutter using `.snapshots()` and `StreamBuilder`.',
    problemStatement:
      'Connect a Flutter `StreamBuilder<QuerySnapshot>` to `FirebaseFirestore.instance.collection(\'tasks\').snapshots()`, showing a loading spinner while waiting and rendering the document count when snapshots arrive.',
    instructions: [
      'Pass `FirebaseFirestore.instance.collection(\'tasks\').snapshots()` to `stream:`.',
      'Handle `!snapshot.hasData` with a `CircularProgressIndicator`.',
      'Read `snapshot.data!.docs.length` when ready.',
    ],
    starterPrompt: 'Widget buildTaskCounter() {\n  return StreamBuilder<QuerySnapshot>(\n    // Connect Firestore snapshots stream\n  );\n}',
    inputLabel: 'Firestore StreamBuilder code',
    inputPlaceholder: 'StreamBuilder<QuerySnapshot>(stream: FirebaseFirestore.instance...)',
    expectedOutputOrCriteria: 'Uses FirebaseFirestore.instance.collection(\'tasks\').snapshots(), checks snapshot.hasData, and reads docs.length.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses StreamBuilder<QuerySnapshot>', regexSource: 'StreamBuilder<QuerySnapshot>', flags: '' },
        { label: 'Subscribes to tasks .snapshots()', regexSource: 'collection\\(\\s*[\'"]tasks[\'"]\\s*\\)\\.snapshots\\(\\)', flags: '' },
        { label: 'Handles loading when snapshot lacks data', regexSource: 'hasData', flags: '' },
        { label: 'Reads snapshot.data!.docs', regexSource: 'docs', flags: '' },
      ],
    },
    hints: [
      'Firestore `.snapshots()` emits a `QuerySnapshot` stream whenever documents in `tasks` change.',
    ],
    solution:
      'Widget buildTaskCounter() {\n  return StreamBuilder<QuerySnapshot>(\n    stream: FirebaseFirestore.instance.collection(\'tasks\').snapshots(),\n    builder: (context, snapshot) {\n      if (!snapshot.hasData) return const CircularProgressIndicator();\n      return Text(\'Tasks: ${snapshot.data!.docs.length}\');\n    },\n  );\n}',
    solutionExplanation: '`StreamBuilder` combined with Firestore `.snapshots()` automatically rebuilds Flutter widgets on live cloud changes.',
  },
  {
    id: 'mob-t13-p2',
    orderInTopic: 2,
    title: 'Author a Firestore Security Rule Protecting User Documents',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-7',
    topicId: 'mob-t13',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Restrict Firestore document reads and writes so users can access only their own UID path.',
    problemStatement:
      'Write a Firestore security rule block for `/users/{userId}` that allows `read, write` ONLY when the requester is signed in (`request.auth != null`) AND `request.auth.uid == userId`.',
    instructions: [
      'Match `/users/{userId}`.',
      'Check both `request.auth != null` and `request.auth.uid == userId`.',
    ],
    starterPrompt: 'match /users/{userId} {\n  // Add allow rule\n}',
    inputLabel: 'Firestore security rule',
    inputPlaceholder: 'match /users/{userId} { allow read, write: if ...; }',
    expectedOutputOrCriteria: 'Requires authenticated request.auth != null and request.auth.uid == userId.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Matches /users/{userId}', regexSource: 'match\\s+/users/\\{userId\\}', flags: '' },
        { label: 'Checks request.auth != null', regexSource: 'request\\.auth\\s*!=\\s*null', flags: '' },
        { label: 'Checks request.auth.uid == userId', regexSource: 'request\\.auth\\.uid\\s*==\\s*userId', flags: '' },
      ],
    },
    hints: [
      'Combine both conditions with `&&` after `allow read, write: if`.',
    ],
    solution:
      'match /users/{userId} {\n  allow read, write: if request.auth != null && request.auth.uid == userId;\n}',
    solutionExplanation: 'Enforcing ownership server-side in Firestore rules guarantees a modified mobile client cannot read another user\'s data.',
  },
  {
    id: 'mob-t14-p1',
    orderInTopic: 1,
    title: 'Build an Express POST Endpoint for a Mobile Client',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-7',
    topicId: 'mob-t14',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Create a validating JSON REST API endpoint in Node.js + Express consumed by a mobile app.',
    problemStatement:
      'Write an Express `POST /api/feedback` route that validates `req.body.message` is a non-empty string, returning HTTP `400` JSON on invalid input or HTTP `201` JSON `{ ok: true }` on success.',
    instructions: [
      'Use `app.post(\'/api/feedback\', (req, res) => { ... })`.',
      'Return `res.status(400).json(...)` if `message` is missing or blank.',
      'Return `res.status(201).json({ ok: true })` when valid.',
    ],
    starterPrompt: 'app.post(\'/api/feedback\', (req, res) => {\n  // Validate req.body.message and respond\n});',
    inputLabel: 'Express route handler',
    inputPlaceholder: 'app.post(\'/api/feedback\', (req, res) => { ... });',
    expectedOutputOrCriteria: 'Validates req.body.message, responds 400 on invalid input, and 201 JSON on success.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines POST /api/feedback', regexSource: 'app\\.post\\(\\s*[\'"]/api/feedback[\'"]', flags: '' },
        { label: 'Reads req.body.message', regexSource: 'req\\.body\\.message', flags: '' },
        { label: 'Returns 400 on invalid input', regexSource: 'status\\(\\s*400\\s*\\)', flags: '' },
        { label: 'Returns 201 JSON on success', regexSource: 'status\\(\\s*201\\s*\\)\\.json', flags: '' },
      ],
    },
    hints: [
      'Check `typeof req.body?.message !== \'string\' || !req.body.message.trim()`.',
    ],
    solution:
      'app.post(\'/api/feedback\', (req, res) => {\n  const message = typeof req.body?.message === \'string\' ? req.body.message.trim() : \'\';\n  if (!message) {\n    return res.status(400).json({ error: \'Message is required\' });\n  }\n  return res.status(201).json({ ok: true });\n});',
    solutionExplanation: 'Mobile apps rely on predictable HTTP status codes (400 vs 201) and JSON error envelopes to render accurate user feedback.',
  },
  {
    id: 'mob-t14-p2',
    orderInTopic: 2,
    title: 'Fix an Android Emulator Localhost Backend Connection Error',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-7',
    topicId: 'mob-t14',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Diagnose why `http://localhost:3000` fails inside an Android emulator and use the host loopback IP.',
    problemStatement:
      'Your Express backend runs on port 3000 on your laptop, and your Flutter app calls `http://localhost:3000/api/items` on an Android emulator—which fails with `Connection refused`. Why does this happen and what host IP should the Android emulator use instead?',
    instructions: [
      'Explain that `localhost` inside the Android emulator refers to the emulator device itself, not the host laptop.',
      'State the Android emulator host loopback address `10.0.2.2`.',
    ],
    inputLabel: 'Emulator networking diagnosis',
    inputPlaceholder: 'localhost points to... Use http://10.0.2.2:3000/...',
    expectedOutputOrCriteria: 'Explains emulator loopback isolation and specifies 10.0.2.2.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains localhost refers to the emulator itself', regexSource: 'emulator', flags: 'i' },
        { label: 'Specifies 10.0.2.2 host IP', regexSource: '10\\.0\\.2\\.2', flags: '' },
      ],
    },
    hints: [
      'Android emulators reserve a special virtual router IP to reach the development machine\'s `127.0.0.1`.',
    ],
    solution:
      'Inside the Android emulator, `localhost` (`127.0.0.1`) resolves to the virtual Android device itself rather than your development computer. Replace `localhost` with `http://10.0.2.2:3000/api/items` so requests route to the host machine.',
    solutionExplanation: 'Understanding emulator networking (`10.0.2.2` on Android vs. `localhost` on iOS Simulator) prevents wasted backend debugging.',
  },

  // Stage 8: Authentication, Device Features and Security
  {
    id: 'mob-t15-p1',
    orderInTopic: 1,
    title: 'Route Signed-In vs. Signed-Out Users via authStateChanges()',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-8',
    topicId: 'mob-t15',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Implement reactive protected routes in Flutter using `FirebaseAuth.instance.authStateChanges()`.',
    problemStatement:
      'Write a root `AuthGate` widget using `StreamBuilder<User?>` listening to `FirebaseAuth.instance.authStateChanges()` that displays `HomeScreen()` when `snapshot.hasData` is true and `LoginScreen()` otherwise.',
    instructions: [
      'Subscribe to `FirebaseAuth.instance.authStateChanges()`.',
      'Show a loading indicator while `ConnectionState.waiting`.',
      'Return `HomeScreen()` when `snapshot.hasData` and `LoginScreen()` when signed out.',
    ],
    starterPrompt: 'class AuthGate extends StatelessWidget {\n  const AuthGate({super.key});\n  // Implement build()\n}',
    inputLabel: 'Flutter AuthGate widget',
    inputPlaceholder: 'StreamBuilder<User?>(stream: FirebaseAuth.instance.authStateChanges(), ...)',
    expectedOutputOrCriteria: 'Uses StreamBuilder<User?> with authStateChanges() routing to HomeScreen or LoginScreen.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses StreamBuilder<User?>', regexSource: 'StreamBuilder<User\\?>', flags: '' },
        { label: 'Listens to authStateChanges()', regexSource: 'FirebaseAuth\\.instance\\.authStateChanges\\(\\)', flags: '' },
        { label: 'Routes to HomeScreen and LoginScreen', regexSource: 'HomeScreen.*LoginScreen|LoginScreen.*HomeScreen', flags: 's' },
      ],
    },
    hints: [
      'Do not manually `Navigator.push` on login if `AuthGate` already swaps screens reactively from `authStateChanges()`.',
    ],
    solution:
      'class AuthGate extends StatelessWidget {\n  const AuthGate({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return StreamBuilder<User?>(\n      stream: FirebaseAuth.instance.authStateChanges(),\n      builder: (context, snapshot) {\n        if (snapshot.connectionState == ConnectionState.waiting) {\n          return const CircularProgressIndicator();\n        }\n        return snapshot.hasData ? const HomeScreen() : const LoginScreen();\n      },\n    );\n  }\n}',
    solutionExplanation: 'Listening to `authStateChanges()` ensures expired sessions, sign-outs, and sign-ins automatically enforce protected screens.',
  },
  {
    id: 'mob-t15-p2',
    orderInTopic: 2,
    title: 'Design Role-Safe Password Reset & Auth Error Messaging',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-8',
    topicId: 'mob-t15',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Handle FirebaseAuth exceptions safely without leaking user account existence or raw internal errors.',
    problemStatement:
      'When a user fails to log in or requests a password reset in a mobile app, why should the UI display `"Invalid email or password"` instead of `"Email not found"` vs. `"Wrong password"`, and how should role permissions be enforced?',
    instructions: [
      'Explain user enumeration prevention with generic login/reset error messages.',
      'Explain that user roles (`admin`, `student`) must be verified on the backend or via Firebase Custom Claims/Firestore rules—not client flags.',
    ],
    inputLabel: 'Auth security rationale',
    inputPlaceholder: 'Generic errors prevent... Roles must be enforced via...',
    expectedOutputOrCriteria: 'Mentions user enumeration prevention and server-side/rules/claims role enforcement.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Mentions enumeration or account discovery risk', regexSource: 'enumerat|exist|guess|discover', flags: 'i' },
        { label: 'Requires server-side / rules / claims role checks', regexSource: 'server|rule|claim|backend', flags: 'i' },
      ],
    },
    hints: [
      'Think about what an attacker learns if login says "wrong password" vs "no account with that email".',
    ],
    solution:
      'Returning generic messages like "Invalid email or password" prevents account enumeration so attackers cannot probe which emails are registered. Role-based permissions must be verified server-side via Firebase Auth custom claims or Firestore security rules rather than trusting client-side booleans.',
    solutionExplanation: 'Secure mobile auth pairs privacy-preserving error UX with server-authoritative authorization checks.',
  },
  {
    id: 'mob-t16-p1',
    orderInTopic: 1,
    title: 'Handle Runtime Device Permissions & Permanently Denied States',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-8',
    topicId: 'mob-t16',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Request camera/location permissions gracefully at runtime and handle permanent denial.',
    problemStatement:
      'Write an async Dart helper `Future<bool> ensureCameraPermission()` using `permission_handler` (`Permission.camera.request()`) that returns `true` when granted, opens OS app settings (`openAppSettings()`) if `isPermanentlyDenied`, and returns `false` otherwise.',
    instructions: [
      'Call `final status = await Permission.camera.request();`.',
      'Return `true` if `status.isGranted`.',
      'Call `await openAppSettings();` if `status.isPermanentlyDenied` and return `false`.',
    ],
    starterPrompt: 'Future<bool> ensureCameraPermission() async {\n  // Request Permission.camera and handle denial states\n}',
    inputLabel: 'Runtime permission helper',
    inputPlaceholder: 'final status = await Permission.camera.request(); ...',
    expectedOutputOrCriteria: 'Requests Permission.camera, checks isGranted and isPermanentlyDenied, and invokes openAppSettings().',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Requests Permission.camera', regexSource: 'Permission\\.camera\\.request\\(\\)', flags: '' },
        { label: 'Checks status.isGranted', regexSource: 'isGranted', flags: '' },
        { label: 'Handles isPermanentlyDenied with openAppSettings()', regexSource: 'isPermanentlyDenied.*openAppSettings\\(\\)', flags: 's' },
      ],
    },
    hints: [
      'On Android/iOS, once a user denies permanently ("Don\'t ask again"), the OS dialog will not reappear unless they enable it in App Settings.',
    ],
    solution:
      'Future<bool> ensureCameraPermission() async {\n  final status = await Permission.camera.request();\n  if (status.isGranted) return true;\n  if (status.isPermanentlyDenied) {\n    await openAppSettings();\n  }\n  return false;\n}',
    solutionExplanation: 'Graceful runtime permission handling avoids silent camera crashes and guides users cleanly to OS settings when needed.',
  },
  {
    id: 'mob-t16-p2',
    orderInTopic: 2,
    title: 'Respond to AppLifecycleState Changes to Pause Background Sensors',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-8',
    topicId: 'mob-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Use `WidgetsBindingObserver` and `didChangeAppLifecycleState` to conserve battery and release hardware.',
    problemStatement:
      'A navigation app streams GPS location updates continuously. Explain how to use `WidgetsBindingObserver` and `didChangeAppLifecycleState(AppLifecycleState state)` to pause GPS updates when the app moves to `paused` and resume on `resumed`.',
    instructions: [
      'Mention registering `WidgetsBinding.instance.addObserver(this)` in `initState` and removing in `dispose`.',
      'Match `AppLifecycleState.paused` (stop/pause stream) and `AppLifecycleState.resumed` (restart stream).',
    ],
    inputLabel: 'Lifecycle observer strategy',
    inputPlaceholder: 'Use WidgetsBindingObserver, addObserver in initState, removeObserver in dispose...',
    expectedOutputOrCriteria: 'Explains WidgetsBindingObserver registration/disposal and handling paused vs resumed states.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses WidgetsBindingObserver', regexSource: 'WidgetsBindingObserver', flags: '' },
        { label: 'Handles AppLifecycleState paused and resumed', regexSource: 'didChangeAppLifecycleState.*paused.*resumed|paused.*resumed', flags: 'is' },
        { label: 'Registers and removes observer', regexSource: 'removeObserver|dispose', flags: 'i' },
      ],
    },
    hints: [
      'Mix `with WidgetsBindingObserver` onto your `State` class and override `didChangeAppLifecycleState`.',
    ],
    solution:
      'Mix `WidgetsBindingObserver` into the `State` class, call `WidgetsBinding.instance.addObserver(this)` in `initState()`, and call `removeObserver(this)` in `dispose()`. Override `didChangeAppLifecycleState(AppLifecycleState state)` to pause the GPS subscription when `state == AppLifecycleState.paused` and resume it on `AppLifecycleState.resumed`.',
    solutionExplanation: 'Observing lifecycle transitions prevents excessive battery drain and OS background throttling.',
  },
  {
    id: 'mob-t17-p1',
    orderInTopic: 1,
    title: 'Fix Insecure Local Token Storage and Cleartext HTTP Traffic',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-8',
    topicId: 'mob-t17',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 8,
    learningObjective: 'Replace plaintext `SharedPreferences` secret storage and `http://` endpoints with secure mobile defaults.',
    problemStatement:
      'Security review flagged two issues in a Flutter banking prototype:\n1. Auth refresh tokens are stored with `SharedPreferences.setString(\'refresh_token\', token)`.\n2. API calls use `http://api.bank-example.com/v1/balance`.\nIdentify both risks and provide the secure replacements.',
    instructions: [
      'Explain why `SharedPreferences` is plaintext and recommend `flutter_secure_storage` (Keychain/Keystore).',
      'Require `https://` (TLS) instead of cleartext `http://`.',
    ],
    inputLabel: 'Mobile security remediation',
    inputPlaceholder: '1. Replace SharedPreferences with... 2. Replace http:// with...',
    expectedOutputOrCriteria: 'Replaces SharedPreferences with flutter_secure_storage (Keychain/Keystore) and switches http to https.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Recommends flutter_secure_storage / Keychain / Keystore', regexSource: 'secure_storage|keychain|keystore', flags: 'i' },
        { label: 'Switches to HTTPS / TLS', regexSource: 'https', flags: 'i' },
        { label: 'Notes plaintext exposure risk', regexSource: 'plaintext|unencrypted|clear|intercept', flags: 'i' },
      ],
    },
    hints: [
      'Tokens stored in XML/plist `SharedPreferences` can be read on rooted/jailbroken devices or backups.',
    ],
    solution:
      '1. `SharedPreferences` stores unencrypted plaintext on disk; store refresh tokens in `flutter_secure_storage` backed by iOS Keychain and Android Keystore.\n2. Cleartext `http://` exposes bearer tokens and balances to network interception; enforce `https://` with TLS across all API endpoints.',
    solutionExplanation: 'Hardware-backed encrypted storage and mandatory TLS are baseline controls in mobile application security.',
  },
  {
    id: 'mob-t17-p2',
    orderInTopic: 2,
    title: 'Audit a Flutter App for Hardcoded Secrets and Over-Privileged Scopes',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-8',
    topicId: 'mob-t17',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Keep private API secrets off the mobile binary and enforce least-privilege device permissions.',
    problemStatement:
      'A mobile developer embeds a private Stripe secret key (`sk_live_...`) inside `lib/constants.dart` and requests `READ_CONTACTS` and `ACCESS_FINE_LOCATION` in `AndroidManifest.xml` even though the app is an offline calculator. Why are both choices dangerous and how do you fix them?',
    instructions: [
      'Explain that mobile APK/IPA binaries can be decompiled to extract embedded secrets.',
      'Move secret-key API calls behind a backend server proxy.',
      'Remove unneeded permissions following the principle of least privilege.',
    ],
    inputLabel: 'Security audit findings',
    inputPlaceholder: 'Embedded secrets can be extracted via... Fix by... Permissions...',
    expectedOutputOrCriteria: 'Identifies APK/IPA decompilation risk, moves secrets to backend proxy, and removes unnecessary permissions.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Notes binary decompilation / reverse engineering risk', regexSource: 'decompil|extract|reverse', flags: 'i' },
        { label: 'Moves secret calls to a backend server', regexSource: 'backend|server', flags: 'i' },
        { label: 'Removes unused permissions / least privilege', regexSource: 'least privilege|remove.*permission|unused permission', flags: 'i' },
      ],
    },
    hints: [
      'Anything compiled into a Flutter client app is shipped to every user\'s device.',
    ],
    solution:
      'Compiled APK/IPA binaries can be reverse-engineered to extract hardcoded strings, exposing `sk_live_...` to attackers; move privileged third-party calls to a backend API proxy. Also remove `READ_CONTACTS` and `ACCESS_FINE_LOCATION` from `AndroidManifest.xml` to follow least-privilege permissions and avoid app store rejection.',
    solutionExplanation: 'Never ship private secrets inside client binaries, and declare only permissions essential to active features.',
  },

  // Stage 9: Testing and Performance
  {
    id: 'mob-t18-p1',
    orderInTopic: 1,
    title: 'Write a Flutter Widget Test Verifying Button Tap State Updates',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-9',
    topicId: 'mob-t18',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 11,
    learningObjective: 'Test UI rendering and user interaction deterministically using `testWidgets`, `tester.tap`, and `tester.pump`.',
    problemStatement:
      'Write a Flutter `testWidgets` test for `StepCounter` (wrapped in `MaterialApp`) that asserts `"Steps: 0"` appears initially, taps the `ElevatedButton`, calls `await tester.pump()`, and expects `"Steps: 1"`.',
    instructions: [
      'Use `testWidgets(\'increments steps\', (tester) async { ... })`.',
      'Call `await tester.pumpWidget(const MaterialApp(home: StepCounter()))`.',
      'Tap with `await tester.tap(find.byType(ElevatedButton))` and `await tester.pump()`.',
      'Verify with `expect(find.text(\'Steps: 1\'), findsOneWidget)`.',
    ],
    starterPrompt: 'testWidgets(\'increments steps\', (WidgetTester tester) async {\n  // Arrange, Act, Assert\n});',
    inputLabel: 'Flutter widget test code',
    inputPlaceholder: 'await tester.pumpWidget(...); await tester.tap(...); await tester.pump(); ...',
    expectedOutputOrCriteria: 'Uses pumpWidget, find.text, tester.tap, tester.pump(), and findsOneWidget.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses testWidgets', regexSource: 'testWidgets\\s*\\(', flags: '' },
        { label: 'Mounts widget with pumpWidget', regexSource: 'tester\\.pumpWidget\\s*\\(', flags: '' },
        { label: 'Simulates tap and pumps frame', regexSource: 'tester\\.tap\\(.*tester\\.pump\\(\\)', flags: 's' },
        { label: 'Asserts Steps: 1 with findsOneWidget', regexSource: 'expect\\s*\\(.*Steps: 1.*findsOneWidget', flags: 's' },
      ],
    },
    hints: [
      'Remember `tester.tap(...)` does not trigger a frame rebuild until `await tester.pump()` runs.',
    ],
    solution:
      'testWidgets(\'increments steps\', (WidgetTester tester) async {\n  await tester.pumpWidget(const MaterialApp(home: Scaffold(body: StepCounter())));\n  expect(find.text(\'Steps: 0\'), findsOneWidget);\n\n  await tester.tap(find.byType(ElevatedButton));\n  await tester.pump();\n\n  expect(find.text(\'Steps: 1\'), findsOneWidget);\n});',
    solutionExplanation: 'Widget tests run fast without launching a full emulator while validating real widget trees, taps, and accessibility semantics.',
  },
  {
    id: 'mob-t18-p2',
    orderInTopic: 2,
    title: 'Verify Accessibility Semantics Inside a Flutter Widget Test',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-9',
    topicId: 'mob-t18',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 8,
    learningObjective: 'Automate accessibility verification in Flutter tests using `tester.ensureSemantics()` and semantic finders.',
    problemStatement:
      'Write a short snippet inside a `testWidgets` block that enables semantics via `final handle = tester.ensureSemantics();`, verifies a widget with semantics label `"Bookmark lesson"` exists (`find.bySemanticsLabel`), and disposes `handle.dispose()`.',
    instructions: [
      'Call `final handle = tester.ensureSemantics();`.',
      'Assert `expect(find.bySemanticsLabel(\'Bookmark lesson\'), findsOneWidget);`.',
      'Clean up with `handle.dispose()`.',
    ],
    starterPrompt: 'final handle = tester.ensureSemantics();\n// Verify semantic label and dispose handle',
    inputLabel: 'Semantics test assertions',
    inputPlaceholder: 'expect(find.bySemanticsLabel(...), findsOneWidget); handle.dispose();',
    expectedOutputOrCriteria: 'Enables ensureSemantics(), checks find.bySemanticsLabel, and calls handle.dispose().',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Calls tester.ensureSemantics()', regexSource: 'tester\\.ensureSemantics\\(\\)', flags: '' },
        { label: 'Uses find.bySemanticsLabel', regexSource: 'find\\.bySemanticsLabel\\s*\\(', flags: '' },
        { label: 'Disposes semantics handle', regexSource: 'handle\\.dispose\\(\\)', flags: '' },
      ],
    },
    hints: [
      'Without `tester.ensureSemantics()`, Flutter widget tests do not compile the semantics tree.',
    ],
    solution:
      'final handle = tester.ensureSemantics();\nexpect(find.bySemanticsLabel(\'Bookmark lesson\'), findsOneWidget);\nhandle.dispose();',
    solutionExplanation: 'Testing semantic labels automatically catches regressions for screen-reader users on every pull request.',
  },
  {
    id: 'mob-t19-p1',
    orderInTopic: 1,
    title: 'Eliminate Unnecessary Widget Rebuilds and List Jank',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-9',
    topicId: 'mob-t19',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 8,
    learningObjective: 'Optimize Flutter frame times using lazy `ListView.builder`, `const` constructors, and localized state.',
    problemStatement:
      'A feed screen renders 2,000 image cards using `SingleChildScrollView(child: Column(children: items.map(...).toList()))`, causing startup lag and memory spikes. Identify why this drops frames and state the two primary Flutter fixes.',
    instructions: [
      'Explain that `Column` eagerly builds all 2,000 widgets off-screen at once.',
      'Replace with `ListView.builder` (lazy viewport rendering).',
      'Mention `const` constructors or `ValueKey` / localized rebuilds to reduce widget allocation overhead.',
    ],
    inputLabel: 'Performance optimization fix',
    inputPlaceholder: 'Column builds all 2,000 items upfront... Switch to ListView.builder and...',
    expectedOutputOrCriteria: 'Identifies eager Column build cost and recommends ListView.builder + const/scoped rebuilds.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains Column builds all items upfront', regexSource: 'all.*at once|eager', flags: 'i' },
        { label: 'Switches to ListView.builder', regexSource: 'ListView\\.builder', flags: '' },
        { label: 'Adds const or rebuild scoping optimization', regexSource: 'const|repaint|key|rebuild', flags: 'i' },
      ],
    },
    hints: [
      'Contrast eager `Column` children vs. lazy viewport recycling in `ListView.builder`.',
    ],
    solution:
      '`Column` inside `SingleChildScrollView` builds all 2,000 cards eagerly at startup, spiking memory and dropping frames. Switch to `ListView.builder` so Flutter lazily builds only visible viewport items, and mark static subtrees `const` while scoping `setState` / `Selector` rebuilds to leaf widgets.',
    solutionExplanation: 'Lazy list builders and `const` widgets eliminate unnecessary work during frame rendering to maintain smooth 60/120fps scrolling.',
  },
  {
    id: 'mob-t19-p2',
    orderInTopic: 2,
    title: 'Diagnose Jank Using Flutter DevTools Performance View',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-9',
    topicId: 'mob-t19',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Profile UI thread vs. Raster thread frame timings accurately in `--profile` mode.',
    problemStatement:
      'A developer benchmarks scroll jank in Flutter `--debug` mode and panics over 40ms frames. Explain why performance profiling must run in `--profile` mode on a physical device and how to distinguish UI thread work from Raster thread bottlenecks in Flutter DevTools.',
    instructions: [
      'Explain that `--debug` mode enables JIT overhead and assertions that distort timings; use `--profile` mode.',
      'Differentiate UI thread (Dart `build()`, layout) vs. Raster thread (Skia/Impeller GPU shaders, heavy clipping/shadows).',
    ],
    inputLabel: 'Profiling workflow answer',
    inputPlaceholder: 'Run in --profile mode because... UI thread vs Raster thread...',
    expectedOutputOrCriteria: 'Specifies --profile mode, debug JIT distortion, and UI vs Raster thread distinction.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses --profile mode', regexSource: '--profile|profile\\s+mode', flags: 'i' },
        { label: 'Explains UI thread vs Raster thread', regexSource: 'ui\\s+thread.*raster|raster.*ui\\s+thread', flags: 'is' },
      ],
    },
    hints: [
      'Debug builds are unoptimized and run with checked assertions; `--profile` compiles AOT while keeping DevTools hooks.',
    ],
    solution:
      'Always profile in `--profile` mode on a real device because `--debug` mode uses unoptimized JIT execution and assertions that artificially inflate frame times. In Flutter DevTools, spikes on the UI thread point to heavy Dart `build()` or synchronous JSON work, while spikes on the Raster thread point to expensive GPU effects like saveLayer, blurs, or oversized unresized images.',
    solutionExplanation: 'Accurate profiling in `--profile` mode isolates real Dart vs. GPU bottlenecks.',
  },

  // Stage 10: Publishing and Maintenance
  {
    id: 'mob-t20-p1',
    orderInTopic: 1,
    title: 'Build a Signed Android App Bundle (AAB) for Google Play',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-10',
    topicId: 'mob-t20',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Prepare release builds (`AAB`) and manage semantic versioning and signing keys safely.',
    problemStatement:
      'Before uploading a release to Google Play Console, you bump `version: 1.2.0+14` in `pubspec.yaml` and configure Android signing. Explain what `1.2.0` vs. `+14` represent, which Flutter CLI command creates the Play Store bundle, and why the upload keystore must never be lost or committed to Git.',
    instructions: [
      'Identify `1.2.0` as `versionName` and `14` as `versionCode` (build number).',
      'Give the command `flutter build appbundle`.',
      'Explain keeping the `.jks` keystore and `key.properties` out of Git and backed up safely.',
    ],
    inputLabel: 'Release build configuration explanation',
    inputPlaceholder: '1.2.0 is versionName, 14 is versionCode... Command: flutter build...',
    expectedOutputOrCriteria: 'Distinguishes versionName vs versionCode, specifies flutter build appbundle, and protects keystore outside Git.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Distinguishes versionName and versionCode/build number', regexSource: 'versionCode|build\\s+number', flags: 'i' },
        { label: 'Uses flutter build appbundle', regexSource: 'flutter\\s+build\\s+appbundle', flags: '' },
        { label: 'Protects keystore outside version control', regexSource: 'keystore|key\\.properties', flags: 'i' },
      ],
    },
    hints: [
      'Google Play requires `.aab` (App Bundle) rather than raw debug `.apk` files for new apps.',
    ],
    solution:
      '`1.2.0` is the user-visible `versionName`, while `+14` is the monotonically increasing `versionCode` (build number) required by stores on every upload. Run `flutter build appbundle` to produce the release `.aab`, and keep your `.jks` signing keystore and `key.properties` outside Git (in `.gitignore` and an encrypted backup) so unauthorized parties cannot sign updates.',
    solutionExplanation: 'Release hygiene ensures reproducible signed bundles and unbroken upgrade paths for existing users.',
  },
  {
    id: 'mob-t20-p2',
    orderInTopic: 2,
    title: 'Prepare Store Listing & Privacy Compliance Checklist',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-10',
    topicId: 'mob-t20',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Verify app store submission readiness including icons, privacy disclosures, and staged rollout.',
    problemStatement:
      'Write a pre-submission checklist for shipping a new mobile app simultaneously to Google Play Console and Apple App Store Connect.',
    instructions: [
      'Include adaptive app icons, splash screen, and device screenshots.',
      'Include Data Safety / App Privacy declarations and privacy policy URL.',
      'Include testing a release build on physical hardware and using a staged rollout.',
    ],
    inputLabel: 'Store submission checklist',
    inputPlaceholder: '- Adaptive launcher icon & splash screen\n- Privacy policy & Data Safety...',
    expectedOutputOrCriteria: 'Covers assets/screenshots, privacy/data disclosures, release-build testing, and staged rollout.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Includes launcher icons, splash screens, and required store screenshots',
        'Covers privacy policy URL and Data Safety / App Privacy nutrition label declarations',
        'Verifies release build behavior on real hardware (not only debug emulator)',
        'Uses internal/beta testing track and staged percentage rollout',
      ],
    },
    hints: [
      'Store reviewers frequently reject builds missing demo credentials, privacy links, or accurate permission descriptions.',
    ],
    solution:
      'Pre-submission checklist:\n1. Assets: High-res app icon, adaptive Android icon, splash screen, and phone/tablet screenshots.\n2. Store metadata & compliance: Accurate Data Safety / App Privacy declarations, working privacy policy URL, and demo login credentials for reviewers.\n3. Verification: Smoke-test the signed `--release` `.aab`/IPA on physical devices.\n4. Rollout: Ship to Internal/TestFlight testers first, then enable a staged rollout (e.g., 10% -> 50% -> 100%).',
    solutionExplanation: 'A disciplined store checklist prevents avoidable review rejections and protects users from day-one release regressions.',
  },
  {
    id: 'mob-t21-p1',
    orderInTopic: 1,
    title: 'Triage a Production Crash Using Stack Traces and Rollouts',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-10',
    topicId: 'mob-t21',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Respond systematically to a production crash spike using crash analytics, symbolication, and staged fixes.',
    problemStatement:
      'After rolling out v2.1.0 to 20% of users, Crashlytics reports a sudden spike in `RangeError (index): Invalid value: Valid value range is empty: 0` on Android 14 devices. Outline your incident response and patch release workflow.',
    instructions: [
      'Pause/halt the 20% staged rollout immediately so unaffected users do not upgrade into the crash.',
      'Inspect the symbolicated stack trace and add a defensive bounds check plus unit/widget regression test.',
      'Bump the version (`versionCode`), ship a patch release (v2.1.1) to a beta track first, and monitor crash-free sessions.',
    ],
    inputLabel: 'Production hotfix response plan',
    inputPlaceholder: '1. Halt staged rollout... 2. Reproduce and add regression test... 3. Ship v2.1.1...',
    expectedOutputOrCriteria: 'Halts staged rollout, inspects symbolicated stack trace, adds regression test, and rolls out patched version.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Halts or pauses staged rollout', regexSource: 'halt|pause|stop.*rollout', flags: 'i' },
        { label: 'Inspects stack trace & adds regression test', regexSource: 'stack\\s*trace|test', flags: 'i' },
        { label: 'Releases incremented patch version', regexSource: 'patch|2\\.1\\.1|versionCode|bump', flags: 'i' },
      ],
    },
    hints: [
      'Staged rollouts exist specifically so you can halt distribution before 100% of users receive a regression.',
    ],
    solution:
      '1. Immediately halt the 20% staged rollout in Google Play Console to limit blast radius.\n2. Inspect the Crashlytics stack trace to locate the empty-list `[0]` access, guard it safely, and write a regression unit/widget test.\n3. Bump the build version (`versionCode`) and ship patch `2.1.1` through internal testing before resuming a monitored staged rollout.',
    solutionExplanation: 'Halting rollouts, writing a regression test, and verifying crash-free rates keeps production apps reliable over years of updates.',
  },
  {
    id: 'mob-t21-p2',
    orderInTopic: 2,
    title: 'Plan Safe Dependency Upgrades Without Breaking Production Builds',
    domainId: 'mobile-app-development',
    stageId: 'mob-stage-10',
    topicId: 'mob-t21',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Manage Flutter SDK and `pubspec.yaml` package upgrades safely across Android and iOS targets.',
    problemStatement:
      'Your app uses 18 packages in `pubspec.yaml`, and Google Play announces a new Android `targetSdkVersion` requirement alongside three outdated plugin versions. Describe a safe maintenance workflow.',
    instructions: [
      'Use `flutter pub outdated` and commit `pubspec.lock` for deterministic builds.',
      'Review changelogs for breaking changes and test Android + iOS release builds before merging.',
    ],
    inputLabel: 'Dependency maintenance workflow',
    inputPlaceholder: '1. Check flutter pub outdated... 2. Update incrementally and verify...',
    expectedOutputOrCriteria: 'Mentions flutter pub outdated, pubspec.lock, incremental upgrades, and full test/build verification.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Inspects outdated packages (`flutter pub outdated`) and reads breaking-change notes',
        'Keeps `pubspec.lock` under version control for reproducible builds',
        'Updates targetSdkVersion / Gradle / CocoaPods configs carefully in dedicated branch',
        'Runs automated tests and smoke-tests Android & iOS release builds before publishing',
      ],
    },
    hints: [
      'Upgrading everything blindly at once makes isolating native Gradle/Xcode build errors very hard.',
    ],
    solution:
      '1. Run `flutter pub outdated` on a dedicated maintenance branch and review major version changelogs.\n2. Upgrade dependencies in small, testable batches while keeping `pubspec.lock` committed.\n3. Update Android `targetSdkVersion`/Gradle and iOS Pods cleanly, run `flutter test`, and verify release builds on both platforms before rolling out.',
    solutionExplanation: 'Incremental upgrades backed by `pubspec.lock` and CI test runs keep mobile maintenance predictable.',
  },
];
