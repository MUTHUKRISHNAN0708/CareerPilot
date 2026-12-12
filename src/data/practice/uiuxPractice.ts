import { TopicPracticeExercise } from './types';

export const UIUX_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  // Stage 1: Introduction to UI and UX Design
  {
    id: 'uiux-t1-p1',
    orderInTopic: 1,
    title: 'Distinguish UI vs. UX Problems in a Digital Product',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-1',
    topicId: 'uiux-t1',
    difficulty: 'Beginner',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Separate visual interface polish (UI) from end-to-end user flow & problem solving (UX).',
    problemStatement:
      'A food-delivery app features gorgeous typography, crisp shadows, and smooth gradients, yet 65% of first-time users abandon checkout because the app forces account creation before showing delivery fees or arrival estimates. Is this primarily a **UI** problem or a **UX** problem, and what early human-centered design step could have prevented it?',
    instructions: [
      'Identify the abandonment cause as primarily a **UX** problem (broken user flow and hidden costs), even though the visual **UI** is polished.',
      'Recommend early **user research** / usability testing or upfront fee transparency before forcing registration.',
    ],
    inputLabel: 'UI vs UX product critique',
    inputPlaceholder: 'This is primarily a UX problem because... Early user research or testing would have revealed...',
    expectedOutputOrCriteria: 'Identifies UX flow flaw vs polished UI and recommends early user research / transparent pricing.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies UX problem despite polished UI', regexSource: 'ux\\*{0,2}\\s+(problem|issue|flaw)', flags: 'i' },
        { label: 'Mentions user research / testing / human-centered discovery', regexSource: 'research|user need|usability|test|interview', flags: 'i' },
      ],
    },
    hints: [
      'UI governs visual surfaces (colors, typography, buttons); UX governs the entire experience, usefulness, and friction.',
    ],
    solution:
      'This is primarily a **UX** problem: despite polished visual **UI**, forcing registration before revealing delivery fees violates user expectations and creates unnecessary friction. Early human-centered **user research** (interviews or prototype testing during the Empathize/Define stages of Design Thinking) would have surfaced users\' need to inspect total cost before signing up.',
    solutionExplanation: 'Great visual UI cannot rescue a frustrating UX flow—human-centered research must inform product structure early.',
  },
  {
    id: 'uiux-t1-p2',
    orderInTopic: 2,
    title: 'Sequence the Five Phases of Design Thinking',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-1',
    topicId: 'uiux-t1',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Order the canonical Design Thinking stages from user empathy to validated testing.',
    problemStatement:
      'Put the five Design Thinking phases in standard order separated by commas: `Test, Ideate, Empathize, Prototype, Define` (e.g., `Empathize, ...`).',
    instructions: [
      'Reply ONLY with the 5 phase names in order separated by commas.',
    ],
    inputLabel: 'Ordered Design Thinking phases',
    inputPlaceholder: 'Empathize, Define, Ideate, Prototype, Test',
    expectedOutputOrCriteria: 'Exact sequence Empathize, Define, Ideate, Prototype, Test.',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        'Empathize, Define, Ideate, Prototype, Test',
        'Empathize,Define,Ideate,Prototype,Test',
      ],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Start by understanding users (`Empathize`), frame the problem (`Define`), brainstorm (`Ideate`), build (`Prototype`), and validate (`Test`).',
    ],
    solution: 'Empathize, Define, Ideate, Prototype, Test',
    solutionExplanation: 'Design Thinking grounds solution ideation and prototyping in user empathy and clearly defined needs.',
  },

  // Stage 2: Visual Design Fundamentals
  {
    id: 'uiux-t2-p1',
    orderInTopic: 1,
    title: 'Fix Visual Hierarchy, Whitespace, and Text Contrast on a Card',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-2',
    topicId: 'uiux-t2',
    difficulty: 'Beginner',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Apply typographic scale, spacing, and WCAG contrast readability to organize UI cards.',
    problemStatement:
      'A course summary card uses `14px` light-gray text (`#B0B0B0`) on a white `#FFFFFF` background for EVERY element (course title, instructor, price, and description) with only `2px` margins between lines. Identify three visual design fixes using **typography hierarchy**, **spacing/alignment**, and **accessible contrast**.',
    instructions: [
      'Increase typographic hierarchy (distinct size & font weight for title vs. secondary metadata).',
      'Darken text colors on `#FFFFFF` so body text passes accessible contrast (at least `4.5:1`).',
      'Add generous breathing room / consistent spacing (e.g., 8px/16px rhythm) to group related elements cleanly.',
    ],
    inputLabel: 'Visual design critique & fixes',
    inputPlaceholder: '1. Contrast: darken #B0B0B0 for 4.5:1 readability... 2. Hierarchy: enlarge/bold title... 3. Spacing: ...',
    expectedOutputOrCriteria: 'Fixes contrast (>= 4.5:1), adds typographic scale/weight hierarchy, and increases spacing/whitespace.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Improves color contrast for readability', regexSource: 'contrast|4\\.5|darken|readab', flags: 'i' },
        { label: 'Establishes typographic scale/weight hierarchy', regexSource: 'hierarchy|weight|font size|scale|bold', flags: 'i' },
        { label: 'Increases spacing / padding / whitespace', regexSource: 'spacing|whitespace|padding|margin|breath', flags: 'i' },
      ],
    },
    hints: [
      'When every line shares identical size, weight, and tight `2px` spacing, users cannot scan what matters most.',
    ],
    solution:
      '1. **Accessible Contrast**: `#B0B0B0` on `#FFFFFF` has ~2.1:1 contrast and fails readability; use dark charcoal (`#1E293B`) for primary text and `#475569` for secondary text to exceed `4.5:1` contrast.\n2. **Visual Hierarchy**: Differentiate title (`18–20px` Bold), price/CTA emphasis, and metadata (`13–14px` Regular).\n3. **Spacing & Grouping**: Replace `2px` gaps with structured `8px`/`16px` padding and proximity grouping so the card breathes visually.',
    solutionExplanation: 'Contrast, typographic scale, and intentional whitespace make interfaces scannable and inclusive.',
  },
  {
    id: 'uiux-t2-p2',
    orderInTopic: 2,
    title: 'Verify WCAG AA Normal Text Contrast Minimum Ratio',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-2',
    topicId: 'uiux-t2',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Recall the minimum WCAG AA contrast ratio required for normal body text.',
    problemStatement:
      'What is the minimum WCAG AA color contrast ratio required for **normal-sized body text** (written as `X:1`, e.g. `3:1`)?',
    instructions: [
      'Reply ONLY with the ratio formatted as `4.5:1` (or `4.5`).',
    ],
    inputLabel: 'WCAG AA normal text contrast ratio',
    inputPlaceholder: '4.5:1',
    expectedOutputOrCriteria: 'Exact WCAG AA normal text ratio 4.5:1.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['4.5:1', '4.5 : 1', '4.5'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      '`3:1` applies to large text and UI components; normal body text requires higher contrast.',
    ],
    solution: '4.5:1',
    solutionExplanation: 'Normal body text requires at least **4.5:1** contrast against its background under WCAG AA (3:1 applies to large headings/icons).',
  },

  // Stage 3: Design Tools – Figma Fundamentals
  {
    id: 'uiux-t3-p1',
    orderInTopic: 1,
    title: 'Replace Static Groups with Responsive Figma Auto Layout & Components',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-3',
    topicId: 'uiux-t3',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Explain when to use Figma Frames, Auto Layout, and reusable Components instead of plain Groups.',
    problemStatement:
      'A junior designer built 18 duplicate button boxes across 6 screens using unlinked **Groups** with manually positioned text layers inside each rectangle. Whenever copy changes from `"Save"` to `"Save Changes"`, the text overflows the box. How do **Figma Auto Layout**, **Frames**, and **Components** solve this?',
    instructions: [
      'Explain how **Auto Layout** automatically resizes the button padding/container when text grows or shrinks.',
      'Explain turning the button into a **Component** so updating the main component updates all 18 instances across screens.',
    ],
    inputLabel: 'Figma workflow fix',
    inputPlaceholder: 'Use a Frame with Auto Layout so padding dynamically expands... Convert it to a Component...',
    expectedOutputOrCriteria: 'Applies Auto Layout Frame for dynamic text sizing and Main Component + Instances for reuse.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Applies Auto Layout for dynamic resizing/padding', regexSource: 'auto layout.*(pad|resiz|grow|hug|expand)|(pad|resiz|hug).*auto layout', flags: 'is' },
        { label: 'Creates reusable Component / instances', regexSource: 'component', flags: 'i' },
      ],
    },
    hints: [
      'Remember: Groups resize their contents awkwardly; Frames with Auto Layout hug text content and preserve exact horizontal/vertical padding.',
    ],
    solution:
      'Convert the button from a static Group into an **Auto Layout Frame** (`Hug contents` horizontally/vertically with consistent padding like `16px` horizontal, `10px` vertical) so the container expands automatically when `"Save"` changes to `"Save Changes"`. Then turn it into a reusable **Component** so edits to spacing, radius, or color propagate to all 18 instances instantly.',
    solutionExplanation: 'Auto Layout + Components transform fragile pixel-pushed mockups into maintainable UI.',
  },
  {
    id: 'uiux-t3-p2',
    orderInTopic: 2,
    title: 'Organize a Multi-Screen Figma File for Team Collaboration',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-3',
    topicId: 'uiux-t3',
    difficulty: 'Beginner',
    format: 'design_critique',
    estimatedMinutes: 6,
    learningObjective: 'Structure Figma pages, layer naming, and review commenting for smooth team handoff.',
    problemStatement:
      'Outline a clean Figma file organization standard (pages, semantic layer naming, and commenting practices) for a mobile banking redesign shared by 2 designers, 1 PM, and 3 engineers.',
    instructions: [
      'Separate pages logically (Cover/Status, Foundations/Components, User Flows/Screens, Archive/Explorations).',
      'Include descriptive layer/frame naming (never `Frame 482` / `Rectangle 19`) and structured `@mention` Figma comments for feedback.',
    ],
    inputLabel: 'Figma file organization plan',
    inputPlaceholder: 'Pages: Cover, Components, Ready for Dev...\nLayer naming: ...\nCommenting: ...',
    expectedOutputOrCriteria: 'Covers structured pages, clean semantic layer names, and team commenting workflows.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Organizes Figma pages cleanly (e.g., Cover/Status, Design System/Components, Flows/Screens, Sandbox/Archive)',
        'Uses semantic Frame and Layer naming instead of generic `Rectangle 12` / `Frame 99` defaults',
        'Separates exploratory drafts from developer-ready frames clearly',
        'Uses Figma comments (`@mentions`, resolved threads) directly on screens for async team feedback',
      ],
    },
    hints: [
      'Developers hate guessing which of 5 slightly different `Home Copy 3` frames is the final approved screen!',
    ],
    solution:
      '1. **Pages**: `00 Cover & Status`, `01 Foundations & Components`, `02 Flows – Ready for Dev`, `03 Explorations / Sandbox`.\n2. **Naming**: Name frames by flow and state (`Checkout / Payment Method – Error`) and layers semantically (`Submit Button`, `Email Input`).\n3. **Collaboration**: Pin Figma comments with `@mentions` on specific components, mark resolved feedback, and keep `Ready for Dev` clearly labeled.',
    solutionExplanation: 'Well-organized Figma files cut engineering confusion and speed design reviews.',
  },

  // Stage 4: UI Elements and Layout Design
  {
    id: 'uiux-t4-p1',
    orderInTopic: 1,
    title: 'Fix Form Usability, Labels, and Focus States on a Checkout Form',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-4',
    topicId: 'uiux-t4',
    difficulty: 'Beginner',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Design accessible forms with persistent visible labels, clear button hierarchy, and keyboard focus rings.',
    problemStatement:
      'A signup form uses placeholder text inside inputs with **no visible labels above fields**, removes the browser/focus outline (`outline: none`) with no replacement focus indicator, and styles both `"Cancel"` and `"Create Account"` as identical bright blue solid buttons. Identify all three UI control flaws and how to fix each.',
    instructions: [
      'Add persistent visible `<label>` text outside/above each input (placeholders disappear while typing and hurt memory/accessibility).',
      'Restore a clear high-contrast keyboard `:focus-visible` indicator.',
      'Differentiate button hierarchy: solid Primary button for `"Create Account"` and subtle Secondary/Ghost style for `"Cancel"`.',
    ],
    inputLabel: 'UI controls & accessibility critique',
    inputPlaceholder: '1. Persistent visible labels... 2. Keyboard focus ring... 3. Primary vs secondary button hierarchy...',
    expectedOutputOrCriteria: 'Fixes placeholder-only labels, restores visible focus states, and distinguishes primary vs secondary buttons.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Replaces placeholder-only inputs with visible labels', regexSource: 'label.*placeholder|placeholder.*label|visible label', flags: 'is' },
        { label: 'Restores clear keyboard focus state', regexSource: 'focus', flags: 'i' },
        { label: 'Separates Primary vs Secondary button hierarchy', regexSource: 'primary.*secondary|secondary.*primary|hierarchy|ghost|outline', flags: 'is' },
      ],
    },
    hints: [
      'Once a user clicks an input and starts typing, placeholder-only labels vanish completely!',
    ],
    solution:
      '1. **Persistent Labels**: Place visible labels directly above each input field—placeholders vanish on focus and fail screen-reader/cognitive usability.\n2. **Focus States**: Never strip focus outlines without supplying a clear high-contrast `:focus-visible` ring for keyboard navigation.\n3. **Button Hierarchy**: Make `"Create Account"` the single solid Primary CTA and demote `"Cancel"` to a Secondary outline or ghost text button.',
    solutionExplanation: 'Visible labels, distinct action hierarchy, and clear focus states make forms fast and accessible for everyone.',
  },
  {
    id: 'uiux-t4-p2',
    orderInTopic: 2,
    title: 'Select a 12-Column Responsive Layout Grid System',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-4',
    topicId: 'uiux-t4',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Understand why 12-column desktop grids divide flexibly into halves, thirds, and quarters.',
    problemStatement:
      'Why is a **12-column** grid standard for desktop web UI layouts? Enter the number of equal columns (`12`) followed by how many columns each card spans in a **3-card equal row** (`4`), formatted as `12, 4`.',
    instructions: [
      'Reply ONLY with `12, 4`.',
    ],
    inputLabel: 'Grid columns, span per card',
    inputPlaceholder: '12, 4',
    expectedOutputOrCriteria: 'Exact values 12, 4.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['12, 4', '12,4', '12 4'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      '`12 / 3 = 4` columns per card.',
    ],
    solution: '12, 4',
    solutionExplanation: '`12` divides evenly by 2, 3, 4, and 6—so a 3-card row cleanly spans `4` columns per card.',
  },

  // Stage 5: Wireframing Fundamentals
  {
    id: 'uiux-t5-p1',
    orderInTopic: 1,
    title: 'Choose Low-Fidelity vs. High-Fidelity Wireframes at the Right Stage',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-5',
    topicId: 'uiux-t5',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Use fast low-fidelity wireframes to validate layout and task flows before investing in high-fidelity visual polish.',
    problemStatement:
      'A designer spends 3 days polishing exact hex colors, custom illustrations, and drop shadows on Screen 1 before verifying whether the 5-step onboarding task flow even makes sense to users. Why should they start with **low-fidelity wireframes** instead, and how do early user-research insights connect to those wireframes?',
    instructions: [
      'Explain that low-fidelity (grayscale boxes/placeholders) keeps focus on structure, hierarchy, and task flow—allowing fast cheap iteration.',
      'Explain mapping validated user goals/pain points from early research directly into screen sections and step-by-step task flows.',
    ],
    inputLabel: 'Wireframing strategy explanation',
    inputPlaceholder: 'Low-fidelity wireframes test structure and task flow quickly without getting distracted by colors...',
    expectedOutputOrCriteria: 'Justifies low-fidelity speed/structure focus and links early user research to task flows.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains low-fidelity focuses on structure/flow rapidly', regexSource: 'low-?fidelity.*(structure|flow|layout|fast|iterate|color)|(structure|flow).*low-?fidelity', flags: 'is' },
        { label: 'Connects wireframes back to user research/needs', regexSource: 'research|user need|pain point|task flow', flags: 'i' },
      ],
    },
    hints: [
      'Clients and stakeholders critique colors instead of usability if you show polished pixels too early!',
    ],
    solution:
      'Starting with **low-fidelity wireframes** (grayscale blocks and real content structure without final brand colors or illustrations) lets the team validate screen hierarchy and step-by-step task flows quickly and throw away bad ideas cheaply. Each wireframe screen should directly address pain points uncovered in early user research before advancing to high-fidelity UI.',
    solutionExplanation: 'Low-fidelity wireframing protects teams from polishing the wrong layout.',
  },
  {
    id: 'uiux-t5-p2',
    orderInTopic: 2,
    title: 'Map a Step-by-Step Task Flow for Passwordless Appointment Booking',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-5',
    topicId: 'uiux-t5',
    difficulty: 'Beginner',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Outline clear screen-by-screen task flows including decision points and edge cases before wireframing.',
    problemStatement:
      'Map the step-by-step task flow and key wireframe screens for a clinic patient booking a lab visit (`Select Service -> Pick Date/Time -> Enter Contact Info -> Confirm -> Confirmation`), including one error/empty-slot fallback.',
    instructions: [
      'List each sequential screen, primary user action, and decision/error path (e.g., no slots available on selected date).',
    ],
    inputLabel: 'Booking task flow outline',
    inputPlaceholder: '1. Select Service -> 2. Date & Slot Picker (Fallback: Next available slot)...',
    expectedOutputOrCriteria: 'Covers complete end-to-end screen sequence, primary actions, and empty/error branch.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Sequences logical screens from service selection through booking confirmation',
        'Specifies primary user action and required inputs on each screen',
        'Handles decision/edge state (e.g., no available time slots -> suggest nearest open date)',
        'Confirms clear next steps on the final Confirmation screen (calendar add / reschedule link)',
      ],
    },
    hints: [
      'Good task flows always account for unhappy paths like fully booked dates or invalid phone numbers.',
    ],
    solution:
      '1. **Service Selection**: Choose lab test -> tap Continue.\n2. **Date & Time Picker**: Select date -> choose open slot. *Edge state*: if day is full, show "No slots available" + one-tap "Jump to next open day".\n3. **Patient Details**: Name, phone/email with inline validation.\n4. **Review & Confirm**: Summary of test, clinic address, prep instructions -> Confirm Booking.\n5. **Confirmation Screen**: Booking ID, Add to Calendar, and Reschedule/Cancel action.',
    solutionExplanation: 'Mapping every happy and unhappy branch before drawing rectangles eliminates missing screens later.',
  },

  // Stage 6: Prototyping Fundamentals
  {
    id: 'uiux-t6-p1',
    orderInTopic: 1,
    title: 'Define All Five Interactive Component States for a Submit Button',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-6',
    topicId: 'uiux-t6',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Specify Default, Hover, Active/Pressed, Disabled, and Error/Loading interactive states in prototypes.',
    problemStatement:
      'A designer hands off ONLY the Default static state of a `"Pay Now"` button and form field. Describe how the button and input should behave across **Hover**, **Active/Pressed**, **Disabled**, and **Error** states so prototypes and developers handle real feedback.',
    instructions: [
      'Describe visual/cursor feedback for **Hover**, **Active/Pressed**, **Disabled** (preventing premature clicks), and **Error** (clear inline message + border/icon, not color alone).',
    ],
    inputLabel: 'Interactive states specification',
    inputPlaceholder: 'Hover: subtle tint & pointer... Active: pressed scale/darken... Disabled: muted & non-clickable... Error: ...',
    expectedOutputOrCriteria: 'Covers Hover, Active, Disabled, and Error interactive state behaviors cleanly.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Covers Hover and Active states', regexSource: 'hover.*active|active.*hover', flags: 'is' },
        { label: 'Covers Disabled state', regexSource: 'disabl', flags: 'i' },
        { label: 'Covers Error state with clear text/icon', regexSource: 'error.*(message|text|icon|inline)|(message|inline).*error', flags: 'is' },
      ],
    },
    hints: [
      'Interactive prototypes feel real—and help usability tests catch confusion—when hover, disabled, and error states work.',
    ],
    solution:
      '- **Hover**: slight background darkening/elevation and pointer cursor indicating clickability.\n- **Active / Pressed**: deeper fill or subtle downward press confirming tap registration.\n- **Disabled**: reduced contrast/opacity (`cursor: not-allowed`) until required fields pass validation (or while submitting).\n- **Error**: distinct border + warning icon + descriptive inline error message explaining exactly how to fix the input.',
    solutionExplanation: 'Designing interactive states upfront eliminates awkward gaps between Figma prototypes and live React/Flutter code.',
  },
  {
    id: 'uiux-t6-p2',
    orderInTopic: 2,
    title: 'Wire Figma Prototype Connections Without Dead-End Screens',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-6',
    topicId: 'uiux-t6',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Link interactive prototype screens cleanly with back navigation, overlays, and realistic transitions.',
    problemStatement:
      'During a clickable Figma prototype test, a participant taps into `"Filter Results"` modal and gets stuck because there is no Close/`X` or Back link wired—forcing the moderator to restart the prototype. State two prototyping rules that prevent dead ends and awkward transitions.',
    instructions: [
      'Always wire bidirectional escape routes (`Back`, `Close / X`, overlay click-outside) on every screen/modal.',
      'Match transition animations to hierarchy (e.g., slide-in for forward drill-down, modal/fade for overlays, instant swap for tabs).',
    ],
    inputLabel: 'Prototype navigation best practices',
    inputPlaceholder: 'Always wire Back/Close links on overlays... Match transitions like Smart Animate / Slide...',
    expectedOutputOrCriteria: 'Requires Back/Close escape routes and purposeful transition matching.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Wires Back / Close escape links on screens & overlays', regexSource: 'back|close|escape|dead[- ]?end', flags: 'i' },
        { label: 'Matches transitions/animations purposefully', regexSource: 'transition|slide|overlay|animate|dissolve|swap', flags: 'i' },
      ],
    },
    hints: [
      'Every overlay or detail screen you can enter must have a wired exit path.',
    ],
    solution:
      '1. **Eliminate dead ends**: every detail view, drawer, or modal overlay must wire its Back button, Close (`X`) icon, and Cancel/Apply actions back to the parent flow.\n2. **Match transitions to mental models**: use `Instant` for bottom tab switches, `Slide/Push` for forward/back hierarchy, and `Open Overlay` with "Close when clicking outside" for filter sheets.',
    solutionExplanation: 'Smooth bidirectional prototype wiring lets usability participants explore naturally without moderator rescue.',
  },

  // Stage 7: User Research Fundamentals
  {
    id: 'uiux-t7-p1',
    orderInTopic: 1,
    title: 'Rewrite Biased Leading User Interview Questions',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-7',
    topicId: 'uiux-t7',
    difficulty: 'Intermediate',
    format: 'design_critique',
    estimatedMinutes: 8,
    learningObjective: 'Ask neutral, open-ended, past-behavior interview questions instead of leading hypotheticals.',
    problemStatement:
      'A researcher asks: `"Don\'t you love how fast our new dashboard is, and wouldn\'t you use a daily AI summary button if we built it?"` Identify two flaws in this question and rewrite it into a neutral, behavior-focused interview prompt.',
    instructions: [
      'Identify the two biases: leading positive framing ("Don\'t you love...") and unreliable future hypothetical ("wouldn\'t you use...").',
      'Rewrite as a neutral, open-ended question asking about recent real workflow behavior (e.g., `"Walk me through the last time you checked this dashboard..."`).',
    ],
    inputLabel: 'Unbiased interview question rewrite',
    inputPlaceholder: 'Flaws: leading phrasing & hypothetical future prediction. Rewrite: "Tell me about the last time you..."',
    expectedOutputOrCriteria: 'Flags leading + hypothetical bias and rewrites into open-ended past-behavior prompt.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Flags leading question bias', regexSource: 'lead|bias', flags: 'i' },
        { label: 'Flags unreliable future hypothetical', regexSource: 'hypothetical|future|would you', flags: 'i' },
        { label: 'Rewrites as neutral past-behavior question', regexSource: 'last time|walk me through|recent|how do you currently', flags: 'i' },
      ],
    },
    hints: [
      'Users politely say "yes" to hypothetical features they never actually touch—ask about what they actually did last week.',
    ],
    solution:
      '**Flaws**: (1) Leading language ("Don\'t you love...") pressures agreement, and (2) future hypotheticals ("wouldn\'t you use...") yield inaccurate polite guesses.\n**Neutral Rewrite**: `"Walk me through the last time you reviewed your weekly team metrics—what took the longest or felt hardest to find?"`',
    solutionExplanation: 'Neutral questions rooted in real past behavior uncover genuine user needs instead of polite validation.',
  },
  {
    id: 'uiux-t7-p2',
    orderInTopic: 2,
    title: 'Combine Qualitative + Quantitative Research & Informed Consent',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-7',
    topicId: 'uiux-t7',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Pair quantitative analytics with qualitative interviews while upholding ethical participant consent.',
    problemStatement:
      'Analytics show 40% of users drop off on Step 3 of onboarding, yet you don\'t know *why*. Which research method pairs with those quantitative numbers to explain *why*, and what two ethical consent disclosures must you provide before recording sessions?',
    instructions: [
      'Pair **qualitative research** (user interviews / contextual observation / moderated usability sessions) to uncover *why*.',
      'Include ethical **informed consent**: explain recording/data usage clearly, state participation is voluntary with the right to stop/withdraw anytime, and anonymize personal data.',
    ],
    inputLabel: 'Mixed-methods & ethics plan',
    inputPlaceholder: 'Use qualitative interviews/observation to uncover why... Ethical consent requires...',
    expectedOutputOrCriteria: 'Pairs qualitative interviews/observation with quantitative metrics and covers voluntary informed consent + privacy.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Pairs qualitative interviews / observation', regexSource: 'qualitative|interview|observ|usability', flags: 'i' },
        { label: 'Covers informed consent, voluntary withdrawal & privacy', regexSource: 'consent.*(voluntary|withdraw|stop|record|anonym|privacy)', flags: 'is' },
      ],
    },
    hints: [
      'Quantitative metrics reveal *where/how many* drop off; qualitative sessions explain *why*.',
    ],
    solution:
      'Quantitative analytics pinpoint *where* 40% drop off, so pair them with **qualitative user interviews or moderated observation** on Step 3 to learn *why* users hesitate or misunderstand fields. Before starting or recording, obtain explicit **informed consent**: explain how recordings/data will be used, confirm participation is completely voluntary (they may skip questions or stop anytime), and keep findings anonymized.',
    solutionExplanation: 'Mixed-methods rigor + ethical participant consent produce trustworthy, respectful UX insights.',
  },

  // Stage 8: User Personas and Journey Mapping
  {
    id: 'uiux-t8-p1',
    orderInTopic: 1,
    title: 'Replace a Generic Marketing Persona with a Research-Backed UX Persona',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-8',
    topicId: 'uiux-t8',
    difficulty: 'Intermediate',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Focus UX personas on goals, behaviors, context, and pain points rather than irrelevant demographics.',
    problemStatement:
      'A team creates a persona reading: `"Sarah, 29, owns a golden retriever, drinks oat lattes, and likes indie music"` with zero mention of her workflow, goals, or frustrations using their B2B expense software. Why is this persona unhelpful for design decisions, and what 3 sections must replace the fluff?',
    instructions: [
      'Explain that lifestyle trivia does not inform interface or workflow decisions.',
      'Include evidence-backed **Goals**, **Pain Points / Frustrations**, and **Workflow Context / Behaviors** (grounded in research interviews).',
    ],
    inputLabel: 'UX persona improvement',
    inputPlaceholder: 'Pet/coffee trivia does not guide UX decisions... Replace with research-backed Goals, Pain Points, and Workflow Context...',
    expectedOutputOrCriteria: 'Critiques irrelevant lifestyle fluff and focuses on Goals, Pain Points, and Workflow Context.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Critiques irrelevant demographic/lifestyle fluff', regexSource: 'irrelevant|fluff|decision|workflow|trivia', flags: 'i' },
        { label: 'Includes Goals, Pain Points, and Context/Behaviors', regexSource: 'goal.*pain|pain.*goal', flags: 'is' },
      ],
    },
    hints: [
      'Ask: does drinking oat lattes change how Sarah approves 40 expense receipts on Friday afternoon?',
    ],
    solution:
      'Lifestyle details like coffee choice or pet breed do not help designers prioritize features or fix friction. Replace trivia with research-grounded **User Goals** (what Sarah is trying to achieve), **Pain Points / Frustrations** (e.g., manually re-typing blurry receipt totals), and **Behavioral Context** (batch-approving 40 receipts on desktop between meetings).',
    solutionExplanation: 'Actionable personas summarize real research patterns so every teammate designs for the same user struggles.',
  },
  {
    id: 'uiux-t8-p2',
    orderInTopic: 2,
    title: 'Identify High-Opportunity Pain Points on a Customer Journey Map',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-8',
    topicId: 'uiux-t8',
    difficulty: 'Intermediate',
    format: 'design_critique',
    estimatedMinutes: 8,
    learningObjective: 'Map user stages, actions, thoughts, emotions, and touchpoint opportunities across an end-to-end journey.',
    problemStatement:
      'Sketch a 4-stage Customer Journey Map for returning an online shoe purchase (`1. Initiate Return -> 2. Print Label -> 3. Drop Off -> 4. Refund`), highlighting one emotional dip (pain point) and one design opportunity.',
    instructions: [
      'Cover Stages, User Actions, Thoughts/Emotions (noting the frustration dip), and concrete Design Opportunities.',
    ],
    inputLabel: 'Customer journey map',
    inputPlaceholder: 'Stage 1: Initiate Return...\nStage 2: Print Label (Pain Point: no printer at home -> Opportunity: QR code)...',
    expectedOutputOrCriteria: 'Maps 4 stages with actions, emotional dip/pain point, and actionable UX opportunity.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Maps all four chronological stages (`Initiate Return`, `Print Label`, `Drop Off`, `Refund`)',
        'Captures user actions alongside thoughts and emotional highs/lows across stages',
        'Pinpoints a specific friction dip (e.g., needing a home printer or opaque refund status)',
        'Proposes concrete design opportunities (e.g., printerless QR drop-off code + proactive refund tracker)',
      ],
    },
    hints: [
      'Think about what causes stress between wanting a refund and waiting 7 days without status updates.',
    ],
    solution:
      '- **1. Initiate Return**: Selects item & reason (Emotion: Neutral).\n- **2. Print Label**: Frustration dip—user owns no printer (Pain point -> **Opportunity**: offer printerless carrier QR code).\n- **3. Drop Off**: Scans QR at local counter (Emotion: Relieved).\n- **4. Refund**: Anxiety waiting 5 days silently (**Opportunity**: send automated drop-off scan + refund ETA notifications).',
    solutionExplanation: 'Journey maps expose cross-channel friction (like printers and wait-time anxiety) that screen-level UI reviews miss.',
  },

  // Stage 9: Information Architecture
  {
    id: 'uiux-t9-p1',
    orderInTopic: 1,
    title: 'Reorganize Cluttered Navigation Using Card Sorting & Sitemaps',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-9',
    topicId: 'uiux-t9',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Group content around user mental models instead of internal company org charts.',
    problemStatement:
      'A university website\'s top navigation menu reflects internal department names (`"Office of Academic Affairs"`, `"Bursar Systems"`, `"Registrar Operations"`), confusing students trying to pay tuition or register for classes. Which IA research technique helps regroup items by student mental models, and how should navigation labels change?',
    instructions: [
      'Recommend **Card Sorting** (open or closed card sorting) with real students (plus Tree Testing to validate the sitemap).',
      'Replace internal jargon with clear task-oriented labels (e.g., `"Tuition & Billing"`, `"Course Registration"`, `"Academic Records"`).',
    ],
    inputLabel: 'Information Architecture redesign',
    inputPlaceholder: 'Run Card Sorting with students... Replace internal org jargon with task-focused labels like...',
    expectedOutputOrCriteria: 'Applies Card Sorting / Tree Testing and replaces internal jargon with user-centered labels.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Recommends Card Sorting (or Tree Testing)', regexSource: 'card\\s*sort|tree\\s*test', flags: 'i' },
        { label: 'Replaces internal jargon with clear user-task labels', regexSource: 'mental model|jargon|task|tuition|billing|registration|student', flags: 'i' },
      ],
    },
    hints: [
      'Users do not know or care which internal department owns "Bursar"—they look for "Pay Tuition".',
    ],
    solution:
      'Run **Open Card Sorting** with students so they group content naturally according to their own **mental models**, then validate findability with **Tree Testing** before finalizing the sitemap. Rename internal department jargon (`"Bursar Systems"`) to clear, task-oriented navigation labels (`"Tuition & Payments"`, `"Class Registration"`).',
    solutionExplanation: 'User-centered Information Architecture makes findability effortless before visual styling even begins.',
  },
  {
    id: 'uiux-t9-p2',
    orderInTopic: 2,
    title: 'Apply Breadcrumbs and Shallow Hierarchy for Deep Catalogs',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-9',
    topicId: 'uiux-t9',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Choose clear wayfinding patterns for multi-level hierarchies.',
    problemStatement:
      'In a 4-level e-commerce taxonomy (`Home > Electronics > Audio > Headphones`), which UI navigation pattern displays the user\'s current hierarchical location and lets them jump back up to parent categories (`Breadcrumbs` or `Carousel`)?',
    instructions: [
      'Reply ONLY with `Breadcrumbs`.',
    ],
    inputLabel: 'Hierarchical wayfinding pattern',
    inputPlaceholder: 'Breadcrumbs',
    expectedOutputOrCriteria: 'Identifies Breadcrumbs.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['Breadcrumbs', 'Breadcrumb', 'Breadcrumb trail'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Named after the trail showing exactly how deep you walked from Home.',
    ],
    solution: 'Breadcrumbs',
    solutionExplanation: '**Breadcrumbs** orient users inside deep Information Architecture hierarchies and provide one-click jumps to parent categories.',
  },

  // Stage 10: Interaction Design and Usability
  {
    id: 'uiux-t10-p1',
    orderInTopic: 1,
    title: 'Audit an Interface Using Nielsen\'s Usability Heuristics',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-10',
    topicId: 'uiux-t10',
    difficulty: 'Intermediate',
    format: 'design_critique',
    estimatedMinutes: 8,
    learningObjective: 'Map UI defects to Nielsen\'s 10 Usability Heuristics (Error Prevention, Visibility of System Status, User Control & Freedom).',
    problemStatement:
      'Match each usability bug to the exact Nielsen heuristic it violates and give a quick fix:\n1. Clicking `"Delete Account"` wipes everything immediately with no confirmation or undo.\n2. Clicking `"Export Report"` shows zero spinner or toast for 8 seconds, making users click 4 times.\n3. An error banner says `"ERR_VALIDATION_402"` with no explanation of how to fix the form.',
    instructions: [
      'Map 1 -> **Error Prevention** (plus **User Control and Freedom**), 2 -> **Visibility of System Status**, 3 -> **Help Users Recognize, Diagnose, and Recover from Errors**.',
      'Suggest concrete fixes (confirmation modal/undo, loading indicator, plain-language actionable error text).',
    ],
    inputLabel: 'Heuristic evaluation critique',
    inputPlaceholder: '1. Error Prevention (add confirmation)... 2. Visibility of System Status (add loading spinner)... 3. Error Recovery...',
    expectedOutputOrCriteria: 'Maps all 3 heuristics accurately with actionable UI fixes.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies Error Prevention / User Control for Delete', regexSource: 'error prevention|user control|confirm|undo', flags: 'i' },
        { label: 'Identifies Visibility of System Status for Export', regexSource: 'visibility of system status|loading|spinner|feedback', flags: 'i' },
        { label: 'Identifies plain-language Error Recovery for ERR_402', regexSource: 'recognize|diagnose|recover|plain', flags: 'i' },
      ],
    },
    hints: [
      'Nielsen\'s #1 is Visibility of System Status; #5 is Error Prevention; #9 is Help Users Recognize, Diagnose, and Recover from Errors.',
    ],
    solution:
      '1. Violates **Error Prevention** (& User Control & Freedom): require an explicit confirmation dialog or typed verification (and Undo where reversible) before destructive account deletion.\n2. Violates **Visibility of System Status**: show an immediate loading spinner / disabled state and completion toast during the 8-second export.\n3. Violates **Help Users Recognize, Diagnose, and Recover from Errors**: replace `ERR_VALIDATION_402` with clear plain language explaining which field failed and how to fix it.',
    solutionExplanation: 'Nielsen\'s heuristics catch major usability flaws cheaply before engineering builds them.',
  },
  {
    id: 'uiux-t10-p2',
    orderInTopic: 2,
    title: 'Design Keyboard-Accessible Custom Dropdowns and Affordances',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-10',
    topicId: 'uiux-t10',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Ensure clear visual affordances and full keyboard navigation (`Tab`, `Enter`, `Arrow`, `Escape`) on interactive controls.',
    problemStatement:
      'A custom filter menu looks like plain text (no chevron icon or border) and can only be opened by hovering with a mouse—blocking keyboard and touch users. What **affordance** fix and **keyboard interaction** requirements must be added?',
    instructions: [
      'Add clear visual affordance (button border/fill + downward chevron icon) so users recognize it is clickable.',
      'Replace hover-only activation with click/`Enter`/`Space` open, `Arrow Up/Down` item navigation, `Escape` close, and clear focus highlight.',
    ],
    inputLabel: 'Affordance & keyboard usability fix',
    inputPlaceholder: 'Visual affordance: add chevron & interactive styling... Keyboard: open on Enter/Space, navigate with Arrows, close on Escape...',
    expectedOutputOrCriteria: 'Adds visual affordance (chevron/container) and click + Enter/Arrow/Escape keyboard behavior.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Adds visual affordance (chevron / border / button styling)', regexSource: 'affordance|chevron|arrow|border|clickable', flags: 'i' },
        { label: 'Supports click + keyboard Enter/Arrow/Escape controls', regexSource: '(enter|space|tab).*escape|escape.*(enter|arrow|keyboard)', flags: 'is' },
      ],
    },
    hints: [
      'Hover-only triggers fail completely on touchscreens and keyboard navigation!',
    ],
    solution:
      '1. **Visual Affordance**: style the control as an interactive trigger with a container border/background and downward chevron icon.\n2. **Keyboard & Touch Accessibility**: open/toggle on click, `Enter`, or `Space` (never hover-only), allow `ArrowUp`/`ArrowDown` navigation through options, close on `Escape` returning focus to the trigger button, and display a visible focus ring.',
    solutionExplanation: 'Clear affordances + predictable keyboard support make interactions feel intuitive across mouse, touch, and keyboard.',
  },

  // Stage 11: Responsive and Adaptive Design
  {
    id: 'uiux-t11-p1',
    orderInTopic: 1,
    title: 'Reflow a Desktop Data Table & 3-Column Layout for Mobile-First',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-11',
    topicId: 'uiux-t11',
    difficulty: 'Intermediate',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Adapt multi-column grids, navigation, and wide tables cleanly across Mobile, Tablet, and Desktop breakpoints.',
    problemStatement:
      'A 1440px desktop dashboard has an 8-column wide invoice table, a 260px permanent left sidebar, and a 3-column card grid. On a `375px` mobile screen, users must pinch-zoom and horizontally scroll the entire page. Describe how to redesign each of the 3 areas using **mobile-first responsive design**.',
    instructions: [
      'Collapse the permanent sidebar into a mobile top header + drawer/bottom tab bar.',
      'Stack the 3-column card grid into a 1-column mobile stack (`1 -> 2` tablet -> `3` desktop).',
      'Convert the 8-column table on mobile into stacked summary cards (or prioritized columns + scoped scroll) with comfortable `>= 44x44px` touch targets.',
    ],
    inputLabel: 'Mobile-first responsive adaptation',
    inputPlaceholder: '1. Sidebar -> drawer/bottom nav... 2. 3-col grid -> 1-col mobile stack... 3. 8-col table -> stacked cards...',
    expectedOutputOrCriteria: 'Adapts sidebar, 3->1 column grid stacking, and wide table into mobile cards without page overflow.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Converts sidebar to drawer or bottom nav on mobile', regexSource: 'drawer|hamburger|bottom nav|collapse', flags: 'i' },
        { label: 'Stacks 3-column grid into 1 column on mobile', regexSource: 'stack|single[- ]column|1[- ]column', flags: 'i' },
        { label: 'Transforms 8-col table into mobile cards or prioritized view', regexSource: 'card|prioritiz|wrap|reflow', flags: 'i' },
      ],
    },
    hints: [
      'Mobile-first starts by designing the cleanest 375px 1-column experience, then progressively expands columns at tablet (`768px`) and desktop (`1024px+`) breakpoints.',
    ],
    solution:
      '1. **Navigation**: collapse the 260px sidebar into a compact top bar + slide-out drawer (or bottom navigation bar for top 4 destinations) on mobile.\n2. **Card Grid**: start 1-column mobile-first (`375px`), expand to 2 columns at tablet (`~768px`), and 3 columns on desktop (`>=1024px`).\n3. **Data Table**: transform each invoice row into a scannable mobile card showing key fields (Vendor, Amount, Status, Date) with >=44px tap targets so the page never overflows horizontally.',
    solutionExplanation: 'Designing mobile-first forces ruthless prioritization before expanding onto larger tablet and desktop viewports.',
  },
  {
    id: 'uiux-t11-p2',
    orderInTopic: 2,
    title: 'Apply Minimum Touch Target Sizes on Mobile Breakpoints',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-11',
    topicId: 'uiux-t11',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Size interactive mobile controls comfortably for finger taps.',
    problemStatement:
      'According to Apple HIG and WCAG 2.2 AA / Material touch guidance, what is the standard minimum recommended clickable/tappable button target size in CSS pixels (`44x44` or `48x48`)? Enter `44x44` (Apple/WCAG AAA) or `48x48` (Material).',
    instructions: [
      'Reply ONLY with `44x44` or `48x48`.',
    ],
    inputLabel: 'Minimum mobile touch target (px)',
    inputPlaceholder: '44x44',
    expectedOutputOrCriteria: 'Standard touch target dimension 44x44 or 48x48.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['44x44', '44x44px', '44 x 44', '48x48', '48x48px', '48 x 48'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Small `16x16px` icon-only links cause frequent mis-taps on phones.',
    ],
    solution: '44x44',
    solutionExplanation: 'Sizing touch targets to at least `44x44px` (`48x48dp` in Material Design) prevents frustrating mis-taps on mobile devices.',
  },

  // Stage 12: Design Systems and Components
  {
    id: 'uiux-t12-p1',
    orderInTopic: 1,
    title: 'Define Semantic Design Tokens for Light & Dark Themes',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-12',
    topicId: 'uiux-t12',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Separate raw primitive palette tokens from semantic UI tokens so themes scale cleanly.',
    problemStatement:
      'A Figma library names color styles `#2563EB` as `blue-600` directly inside components. When the company adds Dark Mode or rebrands primary buttons to emerald, hundreds of components break. Explain the difference between **primitive tokens** and **semantic design tokens**, and give 3 semantic token examples.',
    instructions: [
      'Contrast raw primitive palette values (`blue-600`, `slate-900`) vs. purpose-based semantic tokens (`color-bg-surface`, `color-text-primary`, `color-action-primary`).',
      'Show how aliasing semantic tokens enables instant rebranding and Dark Mode swaps.',
    ],
    inputLabel: 'Design token architecture',
    inputPlaceholder: 'Primitive tokens store raw hex values (blue-600)... Semantic tokens map intent (color-action-primary)...',
    expectedOutputOrCriteria: 'Separates primitive vs semantic tokens and names 3+ clear semantic UI tokens.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Contrasts primitive vs semantic tokens', regexSource: 'primitive.*semantic|semantic.*primitive', flags: 'is' },
        { label: 'Gives semantic token examples (bg/text/action/border)', regexSource: '(bg|surface|text|action|primary|border|accent)', flags: 'i' },
      ],
    },
    hints: [
      'Think *what the color is used for* (`color.text.primary`, `color.surface.card`) rather than *what color it looks like* (`white`).',
    ],
    solution:
      '**Primitive tokens** store raw palette values (`blue-600 = #2563EB`, `slate-900 = #0F172A`), whereas **semantic tokens** encode UI intent and reference primitives: e.g., `color-surface-card`, `color-text-primary`, and `color-action-primary`. Components consume ONLY semantic tokens—so switching to Dark Mode or changing the brand primary color updates the entire Figma library and CSS variables in one place.',
    solutionExplanation: 'Two-tier primitive -> semantic design tokens bridge Figma component libraries directly into maintainable code.',
  },
  {
    id: 'uiux-t12-p2',
    orderInTopic: 2,
    title: 'Consolidate Component Variants with Figma Properties',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-12',
    topicId: 'uiux-t12',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Organize reusable component variants (`Variant`, `Size`, `State`, `HasIcon`) cleanly without combinatorial bloat.',
    problemStatement:
      'A Figma library currently contains 36 separate disconnected button components (`Primary Large Default`, `Primary Large Hover`, `Secondary Small Icon`, etc.). How should you consolidate them using a single Figma **Component Set with Variants and Component Properties**?',
    instructions: [
      'Group them into one `Button` Component Set with axes like `Hierarchy` (`Primary`, `Secondary`, `Ghost`), `Size` (`Sm`, `Md`, `Lg`), and `State` (`Default`, `Hover`, `Disabled`).',
      'Use a Boolean + Instance Swap property (`showLeadingIcon`) instead of doubling every variant manually.',
    ],
    inputLabel: 'Component Variant consolidation plan',
    inputPlaceholder: 'Combine into one Button Component Set with properties: Hierarchy, Size, State, and Boolean showIcon...',
    expectedOutputOrCriteria: 'Consolidates into one Button Component Set with Variant axes and Boolean/Instance Swap properties.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses Component Set / Variants axes', regexSource: 'component set|variant', flags: 'i' },
        { label: 'Defines structured axes & Boolean/Instance property', regexSource: 'boolean|property|size|state|hierarchy', flags: 'i' },
      ],
    },
    hints: [
      'Figma Boolean properties let you toggle a leading icon on/off without creating duplicate "With Icon" and "Without Icon" variant rows!',
    ],
    solution:
      'Merge all 36 detached buttons into a single `Button` **Component Set** organized by clean variant axes (`Hierarchy`: Primary/Secondary/Ghost, `Size`: Sm/Md/Lg, `State`: Default/Hover/Disabled). Then add a Figma **Boolean property** (`hasIcon`) and **Instance Swap** (`icon`) + **Text property** (`label`) so designers configure any button cleanly from one properties panel without variant explosion.',
    solutionExplanation: 'Well-structured Component Sets keep design systems fast to browse and consistent with coded React/Flutter props.',
  },

  // Stage 13: Advanced Interaction Design
  {
    id: 'uiux-t13-p1',
    orderInTopic: 1,
    title: 'Design Purposeful Micro-Interactions & Reduced-Motion Fallbacks',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-13',
    topicId: 'uiux-t13',
    difficulty: 'Advanced',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Use micro-interactions to communicate state transitions clearly while respecting `prefers-reduced-motion`.',
    problemStatement:
      'A designer adds 1.5-second bouncing animations to every table row hover, button click, and modal open. Critique why slow decorative motion harms usability and describe two purposeful micro-interactions plus an accessibility motion safeguard.',
    instructions: [
      'Explain why slow (>500ms) or gratuitous animations block productivity and distract users.',
      'Give purposeful fast feedback examples (150–250ms toggle switch slide, optimistic save checkmark, inline shake/highlight on error) and honor `prefers-reduced-motion` (fade/instant swap instead of large zooms/bounces).',
    ],
    inputLabel: 'Micro-interaction & motion critique',
    inputPlaceholder: '1.5s bouncing delays every task... Keep functional transitions 150-250ms and honor prefers-reduced-motion...',
    expectedOutputOrCriteria: 'Critiques slow decorative delay, uses fast functional micro-interactions, and honors prefers-reduced-motion.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Critiques slow 1.5s delay harming task speed', regexSource: 'slow|delay|distract|150|200|250|300ms', flags: 'i' },
        { label: 'Respects prefers-reduced-motion accessibility', regexSource: 'reduced[- ]motion|vestibular', flags: 'i' },
      ],
    },
    hints: [
      'Functional animation guides attention and confirms actions in ~150–250ms; users with vestibular sensitivities disable heavy motion.',
    ],
    solution:
      '1.5-second bouncing animations force users to wait on routine clicks and add visual noise. Functional micro-interactions should be brisk (`150–250ms`) and meaningful—such as a crisp toggle transition, an inline save checkmark confirming state, or a smooth drawer slide showing spatial origin. Always respect `prefers-reduced-motion` by replacing large slides/bounces with subtle opacity fades or instant swaps.',
    solutionExplanation: 'Motion works best when it clarifies state changes quickly and remains inclusive for motion-sensitive users.',
  },
  {
    id: 'uiux-t13-p2',
    orderInTopic: 2,
    title: 'Design Skeleton Loading & Optimistic Feedback for Async Flows',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-13',
    topicId: 'uiux-t13',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Maintain layout stability and clear state feedback across loading, empty, success, and rollback error states.',
    problemStatement:
      'When a user clicks `"Bookmark Course"` or opens a feed screen over a 3G connection, the screen flashes blank white for 2 seconds and then shifts content abruptly downward. Which two interaction patterns solve blank flashes and layout jumps (`CLS`)?',
    instructions: [
      'Use **Skeleton placeholders** (matching final card dimensions) during initial feed loads to prevent blank screens and Cumulative Layout Shift.',
      'Use **Optimistic UI feedback** (instant bookmark toggle with silent retry or clear rollback toast if the API fails) for lightweight actions.',
    ],
    inputLabel: 'Async interaction pattern answer',
    inputPlaceholder: 'Use Skeleton screens matching layout dimensions... Use Optimistic UI with error rollback...',
    expectedOutputOrCriteria: 'Specifies skeleton loaders for layout stability and optimistic UI + error rollback.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses Skeleton loaders matching card dimensions', regexSource: 'skeleton', flags: 'i' },
        { label: 'Applies Optimistic UI with rollback on failure', regexSource: 'optimistic.*(rollback|revert|fail|error)|(rollback|revert).*optimistic', flags: 'is' },
      ],
    },
    hints: [
      'Skeleton placeholders preserve exact card geometry so content does not jump when data arrives.',
    ],
    solution:
      '1. Replace the blank white flash with **Skeleton loaders** sized to the exact dimensions of incoming cards so layout stays stable with zero jump.\n2. For `"Bookmark Course"`, apply **Optimistic UI** (flip the icon state immediately for snappy feedback) paired with automatic **rollback + error toast** if the background request fails.',
    solutionExplanation: 'Thoughtful async states make apps feel instant and resilient even on slow networks.',
  },

  // Stage 14: Accessibility and Inclusive Design
  {
    id: 'uiux-t14-p1',
    orderInTopic: 1,
    title: 'Audit a UI Flow Against WCAG 2.2 POUR Principles',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-14',
    topicId: 'uiux-t14',
    difficulty: 'Advanced',
    format: 'design_critique',
    estimatedMinutes: 8,
    learningObjective: 'Identify Perceivable, Operable, Understandable, and Robust (POUR) accessibility violations and fix them.',
    problemStatement:
      'Audit these four UI flaws and fix each under WCAG 2.2:\n1. Status is indicated ONLY by red vs. green dots (`Perceivable`).\n2. A modal cannot be dismissed or navigated via keyboard `Tab`/`Escape` (`Operable`).\n3. Form errors reset all typed fields without clear guidance (`Understandable`).\n4. Clickable actions are built with `<div onclick>` instead of semantic `<button>` (`Robust`).',
    instructions: [
      'Provide a concrete accessibility fix for each of the four POUR categories.',
    ],
    inputLabel: 'WCAG 2.2 POUR remediation',
    inputPlaceholder: '1. Perceivable: add text/icon labels alongside color... 2. Operable: ... 3. Understandable: ... 4. Robust: ...',
    expectedOutputOrCriteria: 'Fixes all 4 POUR issues (non-color cues, keyboard focus/trap, preserved error guidance, semantic HTML button).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Adds text/icon label alongside color (Perceivable)', regexSource: 'text|icon|colorblind|shape', flags: 'i' },
        { label: 'Adds keyboard Tab/Escape focus management (Operable)', regexSource: 'keyboard|focus|escape|tab', flags: 'i' },
        { label: 'Uses semantic button element for screen readers (Robust)', regexSource: 'semantic|<button>|button', flags: 'i' },
      ],
    },
    hints: [
      'Screen readers announce native `<button>` roles and states automatically, whereas `<div onclick>` hides from keyboard and assistive tech.',
    ],
    solution:
      '1. **Perceivable**: Never convey status by color alone—pair red/green dots with text labels (`"Failed"`, `"Passed"`) and distinct icons, maintaining >=4.5:1 text contrast.\n2. **Operable**: Trap focus cleanly inside the open modal, support `Tab`/`Shift+Tab` and `Escape` to close, and restore focus to the trigger.\n3. **Understandable**: Preserve typed input on error, announce inline error text linked via `aria-describedby`, and explain how to fix it.\n4. **Robust**: Replace `<div onclick>` with a native semantic `<button>` so keyboard activation and screen-reader roles work reliably.',
    solutionExplanation: 'Designing with POUR (Perceivable, Operable, Understandable, Robust) builds products usable across visual, motor, and cognitive diversity.',
  },
  {
    id: 'uiux-t14-p2',
    orderInTopic: 2,
    title: 'Specify Screen-Reader Labels and Logical Focus Order for an Icon Toolbar',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-14',
    topicId: 'uiux-t14',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Provide accessible names (`aria-label`), decorative image hiding, and logical DOM focus order.',
    problemStatement:
      'A rich-text toolbar contains 3 icon-only buttons (Bold, Italic, Delete Draft) plus a decorative divider icon, and CSS `flex-direction: row-reverse` visually flips the button order from the DOM order. What two accessibility bugs does this create for screen-reader and keyboard users?',
    instructions: [
      'Icon-only buttons lack accessible text names (`aria-label` or visually-hidden text), while decorative icons should have `aria-hidden="true"` / `alt=""`.',
      'Using CSS `row-reverse` mismatches visual order vs. DOM `Tab` focus order—fix the HTML source order to match visual reading order.',
    ],
    inputLabel: 'Screen reader & focus order fixes',
    inputPlaceholder: '1. Add aria-label to icon-only buttons and aria-hidden to decorative icons... 2. Match DOM order to visual order...',
    expectedOutputOrCriteria: 'Adds accessible names (aria-label), hides decorative icons, and aligns DOM tab order with visual layout.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Adds aria-label / accessible name for icon buttons', regexSource: 'aria-label|accessible name|screen[- ]reader', flags: 'i' },
        { label: 'Matches DOM Tab order to visual order', regexSource: 'tab order|focus order|dom order|row-reverse', flags: 'i' },
      ],
    },
    hints: [
      'Keyboard users get disoriented when pressing `Tab` jumps backward right-to-left across a toolbar!',
    ],
    solution:
      '1. **Missing Accessible Names**: Add descriptive `aria-label` (or visually hidden text) like `"Bold"`, `"Italic"`, and `"Delete draft"` to every icon-only `<button>`, and mark decorative dividers `aria-hidden="true"`.\n2. **Broken Focus Order**: CSS `row-reverse` forces `Tab` focus to jump opposite the visual layout; reorder the DOM elements to match left-to-right visual order so keyboard focus flows predictably.',
    solutionExplanation: 'Accessible names and logical DOM focus order make icon toolbars effortless with VoiceOver, NVDA, or keyboards.',
  },

  // Stage 15: Usability Testing
  {
    id: 'uiux-t15-p1',
    orderInTopic: 1,
    title: 'Write a Non-Leading Usability Test Task Scenario',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-15',
    topicId: 'uiux-t15',
    difficulty: 'Advanced',
    format: 'design_critique',
    estimatedMinutes: 7,
    learningObjective: 'Craft realistic, unguided usability test scenarios without giving away UI labels or steps.',
    problemStatement:
      'A usability test script reads: `"Click the Account Settings gear icon in the top-right, scroll to Notifications, and toggle Email Alerts off."` Why does this script invalidate the test, and how do you rewrite it into a realistic, non-leading task scenario?',
    instructions: [
      'Explain that naming the exact UI controls ("gear icon", "Account Settings", "Notifications") tests obedience—not whether users can actually find the setting themselves.',
      'Rewrite as a goal-driven scenario without UI hints (e.g., `"You\'re receiving too many emails from the app. Show me how you would stop receiving email notifications."`).',
    ],
    inputLabel: 'Usability test scenario rewrite',
    inputPlaceholder: 'Naming the gear icon and exact menu spoils findability testing... Rewrite: "You are getting too many emails..."',
    expectedOutputOrCriteria: 'Flags leading UI hints and writes a goal-based, hint-free task scenario.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains UI hints invalidate findability testing', regexSource: 'hint|give away|findability|discover|obey|follow.*instruction|leading', flags: 'i' },
        { label: 'Rewrites as realistic goal without UI labels', regexSource: 'too many|stop|email|goal|scenario', flags: 'i' },
      ],
      forbiddenPatterns: [
        { label: 'Rewrite must not instruct clicking the gear icon', regexSource: 'click the.*gear icon', flags: 'i' },
      ],
    },
    hints: [
      'Describe *what the participant wants to accomplish*, never *which button to click*.',
    ],
    solution:
      'Giving exact button names ("gear icon", "Notifications") turns the test into following instructions instead of measuring whether real users can discover the feature. Rewrite it around a realistic user goal:\n\n*"Imagine you\'ve been getting too many promotional emails from this app lately. Show me how you\'d change that—and please think aloud as you look around."*',
    solutionExplanation: 'Hint-free task scenarios reveal true navigation, labeling, and discoverability issues.',
  },
  {
    id: 'uiux-t15-p2',
    orderInTopic: 2,
    title: 'Synthesize Usability Test Findings by Severity & Frequency',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-15',
    topicId: 'uiux-t15',
    difficulty: 'Advanced',
    format: 'design_critique',
    estimatedMinutes: 8,
    learningObjective: 'Prioritize usability observations systematically into actionable design iterations.',
    problemStatement:
      'Across 5 moderated usability sessions: (A) 4 of 5 users failed to complete checkout because `"Apply Promo Code"` looked like `"Submit Order"`, (B) 3 of 5 hesitated 10 seconds before finding `"Saved Items"`, and (C) 1 user wished the header blue was slightly darker. Rank A, B, and C by priority and propose targeted design iterations.',
    instructions: [
      'Rank **A (Critical task blocker)** -> **B (Moderate friction/delay)** -> **C (Low/cosmetic preference)**.',
      'Propose specific UI/copy fixes for A and B and explain why 1 subjective color preference should not derail sprint scope.',
    ],
    inputLabel: 'Usability prioritization & iteration plan',
    inputPlaceholder: 'Priority 1 (Critical): A... Priority 2 (Moderate): B... Priority 3 (Low): C...',
    expectedOutputOrCriteria: 'Prioritizes task failure (A) > delay (B) > subjective preference (C) with concrete UI fixes.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Ranks Finding A highest (task failure affecting 4/5 users), B second (friction/delay for 3/5), C lowest (1 user cosmetic preference)',
        'Proposes distinct CTA hierarchy/labeling fix for A (`Apply` secondary inline button vs primary `Place Order`)',
        'Proposes clearer navigation labeling/placement for B (`Saved Items`)',
        'Avoids overreacting to single-user subjective aesthetic preferences without broader evidence',
      ],
    },
    hints: [
      'Prioritize issues causing task **failure** first, then task **slowdown/confusion**, then isolated subjective preferences.',
    ],
    solution:
      '1. **Critical (A — 4/5 failed checkout)**: Separate `"Apply"` as a subtle inline Secondary button inside the promo input and keep `"Place Order"` as the single clear Primary button.\n2. **Moderate (B — 3/5 delayed)**: Elevate `"Saved Items"` into top-level navigation or label it clearly with a bookmark icon.\n3. **Low/Deferred (C — 1/5 subjective)**: Note the color comment without immediate change unless brand or WCAG contrast testing flags an issue.',
    solutionExplanation: 'Severity-based synthesis directs design iteration effort directly toward measurable conversion and usability gains.',
  },

  // Stage 16: UX Analysis and Optimization
  {
    id: 'uiux-t16-p1',
    orderInTopic: 1,
    title: 'Diagnose Funnel Drop-Offs and Formulate an A/B Test Hypothesis',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-16',
    topicId: 'uiux-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Combine behavioral funnel metrics with qualitative insights to form testable A/B optimization hypotheses.',
    problemStatement:
      'Your funnel shows Step 1 (`Landing`: 100%) -> Step 2 (`Pricing`: 68%) -> Step 3 (`Signup Form`: 18%) -> Step 4 (`Completed`: 16%). Heatmaps show users clicking `"Start Free Trial"` on Pricing, seeing an 11-field signup form requiring a credit card upfront, and bouncing. Write a structured **A/B hypothesis** stating the change, primary metric, and one guardrail metric.',
    instructions: [
      'Pinpoint Step 2 -> Step 3 (`68% -> 18%`) as the largest friction drop-off.',
      'Write a hypothesis: `"Because [evidence], changing [X: progressive 2-field signup without upfront card] will increase [primary metric: signup completion rate] while monitoring [guardrail: trial-to-paid conversion / spam rate]."`',
    ],
    inputLabel: 'Funnel analysis & A/B hypothesis',
    inputPlaceholder: 'Biggest drop is Step 2 -> 3 (68% to 18%)... Hypothesis: If we simplify to email + password without upfront card...',
    expectedOutputOrCriteria: 'Identifies Step 2->3 drop-off and states clear A/B change, primary metric, and guardrail metric.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Pinpoints Step 2 to Step 3 signup drop', regexSource: 'step\\s*3|signup|18%|68%', flags: 'i' },
        { label: 'States testable hypothesis with primary metric', regexSource: 'because|if we|hypothesis|completion|conversion', flags: 'i' },
        { label: 'Includes a guardrail metric', regexSource: 'guardrail|paid|retention|quality|spam|activation', flags: 'i' },
      ],
    },
    hints: [
      'Removing a credit card barrier might raise signups, so your guardrail checks whether those extra signups actually activate or convert!',
    ],
    solution:
      'The sharpest funnel leak is **Step 2 -> Step 3** (dropping from 68% to 18% upon hitting the 11-field credit-card form).\n**Hypothesis**: *Because users hesitate to enter 11 fields and a credit card before trying the product, testing a 2-field email+password trial signup (Variant B) will increase **Signup Completion Rate** (primary metric) without reducing **30-day Trial-to-Paid Conversion or Activation Rate** (guardrail metrics).*',
    solutionExplanation: 'Pairing primary conversion goals with downstream quality guardrails prevents short-term UX tricks that hurt retention.',
  },
  {
    id: 'uiux-t16-p2',
    orderInTopic: 2,
    title: 'Calculate Task Completion Rate from Usability Sessions',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-16',
    topicId: 'uiux-t16',
    difficulty: 'Advanced',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Compute core quantitative UX benchmark metrics accurately.',
    problemStatement:
      'Out of `20` usability test attempts on a redesigned bill-pay flow, `17` participants completed payment unassisted without errors. What is the **Task Completion Rate** (as a percentage, e.g. `80%`)?',
    instructions: [
      'Reply ONLY with the exact percentage (e.g. `85%`).',
    ],
    inputLabel: 'Task Completion Rate (%)',
    inputPlaceholder: '85%',
    expectedOutputOrCriteria: 'Exact percentage 17 / 20 = 85%.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['85%', '85', '85.0%'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      '`17 / 20 = 0.85`.',
    ],
    solution: '85%',
    solutionExplanation: '`17 / 20 = 85%`. Tracking task completion rate across design iterations quantifies measurable UX improvement.',
  },

  // Stage 17: Developer Handoff and Collaboration
  {
    id: 'uiux-t17-p1',
    orderInTopic: 1,
    title: 'Prepare Complete Developer Handoff Specs, Assets, and Annotations',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-17',
    topicId: 'uiux-t17',
    difficulty: 'Advanced',
    format: 'design_critique',
    estimatedMinutes: 8,
    learningObjective: 'Package Figma specs, tokens, edge states, responsive rules, and exportable assets for smooth engineering handoff.',
    problemStatement:
      'Before handing off a new Profile Settings screen to frontend engineers, what checklist items must be documented in Figma so developers don\'t have to guess spacing, edge states, or asset formats?',
    instructions: [
      'Cover design tokens/typography/spacing specs, interactive + empty/loading/error edge states, responsive behavior across breakpoints, and export formats (SVG for icons/logos, WebP/PNG @1x/@2x for photos).',
    ],
    inputLabel: 'Developer handoff checklist',
    inputPlaceholder: '- Design tokens & spacing...\n- Edge states (empty, loading, error)...\n- Asset exports (SVG vs PNG/WebP)...',
    expectedOutputOrCriteria: 'Covers tokens/spacing, edge states, responsive annotations, and vector/raster export rules.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Documents spacing, layout grid, breakpoints, and semantic color/typography tokens',
        'Includes all component & screen edge states (Loading, Empty, Error, Validation, Long-Text truncation)',
        'Marks icons/vector illustrations for SVG export and photographic assets for WebP/PNG (@2x)',
        'Adds brief interaction annotations (focus order, transitions, max character behavior) and holds a dev walkthrough',
      ],
    },
    hints: [
      'Engineers almost always have to ask: "What happens when the user name is 45 characters long, or when there are 0 items?"',
    ],
    solution:
      '1. **Specs & Tokens**: Use consistent semantic tokens, Auto Layout spacing, and grid rules across mobile/tablet/desktop breakpoints.\n2. **Edge States**: Provide designs for Empty, Loading (skeleton), Error, Hover/Focus/Disabled, and long-text overflow/truncation.\n3. **Assets**: Configure crisp **SVG** exports for icons/logos and **WebP/PNG (`@1x`/`@2x`)** for raster photos.\n4. **Annotations & Sync**: Annotate tab focus order, transitions, and conditional rules, then walk through the file live with developers.',
    solutionExplanation: 'Proactive edge-state and export specs eliminate back-and-forth Slack questions and visual QA bugs.',
  },
  {
    id: 'uiux-t17-p2',
    orderInTopic: 2,
    title: 'Translate Figma Auto Layout into CSS Flexbox & Export Format Rules',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-17',
    topicId: 'uiux-t17',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 7,
    learningObjective: 'Bridge UI specs with HTML/CSS basics by mapping Figma horizontal Auto Layout + gap to CSS Flexbox.',
    problemStatement:
      'A Figma horizontal Auto Layout bar aligns items vertically centered (`align-items: center`), spreads left/right groups apart (`justify-content: space-between`), and uses `16px` gap (`gap: 16px`). Write the matching CSS class `.toolbar` rule.',
    instructions: [
      'Include `display: flex;`, `align-items: center;`, `justify-content: space-between;`, and `gap: 16px;`.',
    ],
    starterPrompt: '.toolbar {\n  /* Map Figma Horizontal Auto Layout to CSS Flexbox */\n}',
    inputLabel: 'CSS Flexbox rule',
    inputPlaceholder: '.toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}',
    expectedOutputOrCriteria: 'CSS Flexbox rule with display: flex, align-items: center, justify-content: space-between, gap: 16px.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Enables display: flex', regexSource: 'display\\s*:\\s*flex', flags: '' },
        { label: 'Centers cross-axis with align-items: center', regexSource: 'align-items\\s*:\\s*center', flags: '' },
        { label: 'Spreads items with justify-content: space-between', regexSource: 'justify-content\\s*:\\s*space-between', flags: '' },
        { label: 'Sets gap: 16px', regexSource: 'gap\\s*:\\s*16px', flags: '' },
      ],
    },
    hints: [
      'Figma Auto Layout maps conceptually 1-to-1 onto CSS Flexbox!',
    ],
    solution:
      '.toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}',
    solutionExplanation: 'Speaking basic HTML & CSS Flexbox lets UI/UX designers collaborate fluently with frontend developers during handoff and visual QA.',
  },

  // Stage 18: Product Design and Portfolio Fundamentals
  {
    id: 'uiux-t18-p1',
    orderInTopic: 1,
    title: 'Structure an End-to-End UX Case Study Beyond Pretty Mockups',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-18',
    topicId: 'uiux-t18',
    difficulty: 'Advanced',
    format: 'design_critique',
    estimatedMinutes: 9,
    learningObjective: 'Present problem framing, research insights, trade-offs, iterations, and measurable outcomes in a portfolio case study.',
    problemStatement:
      'Many junior portfolios show only glossy final Dribbble-style screens with no explanation. Outline the 5 core sections of a strong product design portfolio case study showing **how you think** from problem definition to impact.',
    instructions: [
      'Include Problem & Role/Context, Discovery Research & Insights, Exploration/Trade-offs (showing rejected early concepts), Validation/Iterations (usability testing changes), and Measurable Outcome + Reflection.',
    ],
    inputLabel: 'UX portfolio case study structure',
    inputPlaceholder: '1. Problem & Context...\n2. Research & Insights...\n3. Design Explorations & Trade-offs...\n4. Testing & Iteration...\n5. Outcome & Learnings...',
    expectedOutputOrCriteria: 'Covers problem framing, research insights, design trade-offs, usability iterations, and measurable outcomes.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Opens with crisp Problem Statement, user/business goal, constraints, and individual role',
        'Shows how Research Insights directly shaped key product decisions (not just generic sticky-note photos)',
        'Documents Explorations & Trade-offs—explaining why specific layouts were chosen or rejected',
        'Highlights Usability Testing Iterations (before/after improvements) and Measurable Impact + Reflection',
      ],
    },
    hints: [
      'Hiring managers read portfolios to learn *why* you made decisions and how you iterated after seeing real user confusion.',
    ],
    solution:
      '1. **Problem & Context**: Clarify the user pain point, business objective, constraints, and your specific role.\n2. **Research Insights**: Share the 2–3 key research findings that reframed the problem.\n3. **Explorations & Trade-offs**: Show early wireframes/options you rejected and *why* the chosen direction won.\n4. **Testing & Iteration**: Highlight concrete before/after fixes triggered by usability testing.\n5. **Impact & Reflection**: Report completion/conversion metrics (or validated learning) plus what you would improve next.',
    solutionExplanation: 'Decision-driven storytelling separates job-ready product designers from purely visual Dribbble galleries.',
  },
  {
    id: 'uiux-t18-p2',
    orderInTopic: 2,
    title: 'Defend a Product Design Trade-Off Using Evidence and Constraints',
    domainId: 'ui-ux-design',
    stageId: 'uiux-stage-18',
    topicId: 'uiux-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Communicate product design decisions persuasively to PMs and engineers by tying choices to user evidence and scope.',
    problemStatement:
      'During a portfolio review, an interviewer asks: `"Why did you remove the interactive 3D map and ship a clean searchable list with filters in v1 instead?"` Craft a concise, senior-sounding product design rationale balancing **user needs**, **usability/accessibility**, and **engineering scope**.',
    instructions: [
      'Cite user evidence (most users searched by city/price rather than browsing a heavy 3D canvas).',
      'Cite accessibility/mobile performance (faster load, screen-reader and keyboard friendly) and faster v1 time-to-value.',
    ],
    inputLabel: 'Design trade-off defense',
    inputPlaceholder: 'Research showed users searched by city/price... A structured list improved mobile speed, accessibility, and v1 launch velocity...',
    expectedOutputOrCriteria: 'Justifies scope trade-off via user research evidence, mobile/accessibility performance, and iterative shipping.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Cites user behavior / research evidence', regexSource: 'user|research|search|task', flags: 'i' },
        { label: 'Cites accessibility / performance / scope trade-off', regexSource: 'accessib|keyboard|mobile|performance|scope|ship|v1', flags: 'i' },
      ],
    },
    hints: [
      'Strong designers embrace constraints rather than forcing flashy widgets that slow users down.',
    ],
    solution:
      'Research showed 85% of users arrived looking to filter quickly by city and price rather than pan around a map. Shipping a structured, filterable list in v1 cut engineering complexity in half, loaded instantly on mobile connections, worked seamlessly with keyboard and screen readers, and let us validate core booking conversion before deciding whether a 2D map toggle was even needed in v2.',
    solutionExplanation: 'Justifying trade-offs with user goals, accessibility, and delivery impact shows real product design maturity.',
  },
];
