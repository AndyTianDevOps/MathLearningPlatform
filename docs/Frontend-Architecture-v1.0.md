# Frontend Architecture v1.0 + Math Visualization Engine v1.0
## GitHub Copilot Project Generation Specification

**Project Name:** MathLearningPlatform  
**Solution Name:** MathLearningPlatform.Frontend  
**Version:** 1.0.0  
**Architecture:** Modular Frontend Architecture  
**Frontend Framework:** React + Vite + TypeScript  
**Target Devices:** Desktop, Laptop, iPad, Android Tablet  
**Primary Users:** Grade 1–6 Elementary School Students  
**Language:** Chinese (Simplified)  
**Document Type:** GitHub Copilot Agent Implementation Specification

---

# 1. Project Overview

## 1.1 Project Purpose

Build an Interactive Math Learning Platform for Chinese elementary school students (Grade 1–6).

The platform allows students to understand mathematical concepts through:

- Interactive mathematical visualization
- Animated mathematical demonstrations
- Touch and mouse interactions
- Guided learning experiences
- Interactive exercises

The primary objective of Version 1.0 is to establish:

1. Frontend Architecture v1.0
2. Reusable Math Visualization Engine v1.0
3. Responsive student learning interface
4. A working Fraction Visualization demonstration

## 1.2 Architecture Principles

The implementation MUST follow these principles:

- Component-based architecture.
- Feature-based modular organization.
- Separation of UI, mathematical logic, interaction logic and rendering.
- Reusable visualization engines.
- Configuration-driven lesson content.
- Responsive-first development.
- Touch and mouse compatibility.
- Strong TypeScript typing.
- Testable and maintainable code.
- Backend-independent frontend architecture.

Do not implement a micro-frontend architecture.

Do not introduce unnecessary architectural complexity.

## 1.3 Scope

### Included

- React application initialization.
- Responsive application layout.
- Student dashboard.
- Grade selection.
- Subject navigation.
- Lesson navigation.
- Visualization engine abstraction.
- SVG rendering.
- Canvas rendering foundation.
- Animation controller.
- Fraction visualization.
- Mathematical calculation utilities.
- Pointer interaction foundation.
- Mock lesson data.
- Unit testing.

### Excluded

- ASP.NET Core backend.
- Database implementation.
- User authentication.
- Azure deployment.
- AI Math Tutor.
- Teacher administration.
- Parent account management.

These features will be introduced in future versions.

---

# 2. Technology Stack

Use the following technology stack.

| Category | Technology | Purpose |
|---|---|---|
| Framework | React | UI development |
| Build Tool | Vite | Development and build |
| Language | TypeScript | Type safety |
| UI Library | Material UI | Application UI |
| Routing | React Router | Page navigation |
| State Management | Zustand | Client-side state |
| API State | TanStack Query | Future API integration |
| Styling | CSS Modules / CSS | Component styling |
| Visualization | SVG | Mathematical graphics |
| Visualization | HTML Canvas | Advanced graphics |
| Animation | Framer Motion | UI and object animations |
| Formula Rendering | KaTeX | Mathematical expressions |
| Testing | Vitest | Unit testing |
| Component Testing | React Testing Library | UI testing |
| Linting | ESLint | Code quality |
| Formatting | Prettier | Code formatting |

## 2.1 Development Requirements

- Use the latest mutually compatible stable versions of dependencies.
- Use npm as the package manager.
- Use TypeScript strict mode.
- Use functional React components.
- Use React Hooks.
- Avoid unnecessary class components.
- Avoid using `any`.
- Prefer named exports.
- Use path aliases such as `@/`.
- Keep business logic outside presentation components.

---

# 3. Solution and Folder Structure

Create the following project structure.

```text
MathLearningPlatform/
│
├── MathLearningPlatform.Frontend.sln
│
├── frontend/
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── eslint.config.js
│   ├── .prettierrc
│   ├── .env.example
│   ├── .gitignore
│   │
│   ├── public/
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── audio/
│   │   │
│   │   └── favicon.svg
│   │
│   ├── src/
│   │   │
│   │   ├── app/
│   │   │   ├── App.tsx
│   │   │   ├── AppProviders.tsx
│   │   │   ├── router/
│   │   │   │   ├── AppRouter.tsx
│   │   │   │   └── routes.ts
│   │   │   │
│   │   │   └── theme/
│   │   │       ├── theme.ts
│   │   │       ├── palette.ts
│   │   │       └── typography.ts
│   │   │
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── AppLayout.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── MainContent.tsx
│   │   │   │
│   │   │   ├── common/
│   │   │   │   ├── PageContainer.tsx
│   │   │   │   ├── LoadingState.tsx
│   │   │   │   └── EmptyState.tsx
│   │   │   │
│   │   │   └── navigation/
│   │   │       ├── Breadcrumbs.tsx
│   │   │       └── GradeSelector.tsx
│   │   │
│   │   ├── features/
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   ├── pages/
│   │   │   │   │   └── DashboardPage.tsx
│   │   │   │   └── components/
│   │   │   │       ├── WelcomeCard.tsx
│   │   │   │       └── SubjectCard.tsx
│   │   │   │
│   │   │   ├── curriculum/
│   │   │   │   ├── pages/
│   │   │   │   │   ├── GradePage.tsx
│   │   │   │   │   └── SubjectPage.tsx
│   │   │   │   ├── components/
│   │   │   │   │   ├── GradeGrid.tsx
│   │   │   │   │   └── SubjectGrid.tsx
│   │   │   │   └── data/
│   │   │   │       └── subjects.ts
│   │   │   │
│   │   │   ├── lessons/
│   │   │   │   ├── pages/
│   │   │   │   │   └── LessonPage.tsx
│   │   │   │   ├── components/
│   │   │   │   │   ├── LessonHeader.tsx
│   │   │   │   │   ├── LessonContent.tsx
│   │   │   │   │   └── LessonNavigation.tsx
│   │   │   │   ├── data/
│   │   │   │   │   └── lessons.ts
│   │   │   │   └── types/
│   │   │   │       └── lesson.types.ts
│   │   │   │
│   │   │   ├── fractions/
│   │   │   │   ├── components/
│   │   │   │   │   └── FractionLesson.tsx
│   │   │   │   └── data/
│   │   │   │       └── fractions.data.ts
│   │   │   │
│   │   │   ├── practice/
│   │   │   │   ├── components/
│   │   │   │   └── types/
│   │   │   │
│   │   │   └── progress/
│   │   │       ├── components/
│   │   │       └── stores/
│   │   │
│   │   ├── engines/
│   │   │   │
│   │   │   ├── visualization/
│   │   │   │   ├── core/
│   │   │   │   │   ├── VisualizationEngine.ts
│   │   │   │   │   ├── VisualizationRegistry.ts
│   │   │   │   │   ├── VisualizationConfig.ts
│   │   │   │   │   └── VisualizationState.ts
│   │   │   │   │
│   │   │   │   ├── controllers/
│   │   │   │   │   └── VisualizationController.ts
│   │   │   │   │
│   │   │   │   ├── renderers/
│   │   │   │   │   ├── SvgRenderer.tsx
│   │   │   │   │   ├── CanvasRenderer.tsx
│   │   │   │   │   └── RendererFactory.ts
│   │   │   │   │
│   │   │   │   ├── interactions/
│   │   │   │   │   ├── PointerInteraction.ts
│   │   │   │   │   ├── DragInteraction.ts
│   │   │   │   │   └── InteractionTypes.ts
│   │   │   │   │
│   │   │   │   └── hooks/
│   │   │   │       ├── useVisualization.ts
│   │   │   │       └── useAnimationController.ts
│   │   │   │
│   │   │   ├── animation/
│   │   │   │   ├── AnimationEngine.ts
│   │   │   │   ├── AnimationTimeline.ts
│   │   │   │   └── AnimationTypes.ts
│   │   │   │
│   │   │   └── math-logic/
│   │   │       ├── fractions/
│   │   │       │   ├── fraction.utils.ts
│   │   │       │   └── fraction.types.ts
│   │   │       │
│   │   │       ├── arithmetic/
│   │   │       │   └── arithmetic.utils.ts
│   │   │       │
│   │   │       └── geometry/
│   │   │           └── geometry.utils.ts
│   │   │
│   │   ├── hooks/
│   │   │   ├── useResponsive.ts
│   │   │   └── usePointer.ts
│   │   │
│   │   ├── stores/
│   │   │   ├── app.store.ts
│   │   │   └── learning.store.ts
│   │   │
│   │   ├── services/
│   │   │   ├── api/
│   │   │   │   ├── apiClient.ts
│   │   │   │   └── apiConfig.ts
│   │   │   │
│   │   │   └── mock/
│   │   │       └── mockLessonService.ts
│   │   │
│   │   ├── types/
│   │   │   ├── common.types.ts
│   │   │   └── curriculum.types.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── device.utils.ts
│   │   │   └── validation.utils.ts
│   │   │
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   └── variables.css
│   │   │
│   │   ├── test/
│   │   │   └── setup.ts
│   │   │
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   │
│   └── tests/
│       ├── unit/
│       ├── components/
│       └── integration/
│
├── docs/
│   ├── architecture/
│   │   ├── frontend-architecture.md
│   │   └── visualization-engine.md
│   │
│   ├── product/
│   │   └── product-requirements.md
│   │
│   └── development/
│       └── coding-standards.md
│
└── README.md
```

The `.sln` file is an organizational solution file for Visual Studio. It does not imply that the React application is a .NET project.

Use a standard Vite React TypeScript application under `frontend/`.

---

# 4. Frontend Architecture Requirements

## 4.1 Application Architecture

Implement a feature-based modular architecture.

Responsibilities:

- `app/`: Application bootstrap, routing and providers.
- `components/`: Shared UI components.
- `features/`: Business and learning features.
- `engines/`: Mathematical visualization and animation infrastructure.
- `services/`: Data access and future API integration.
- `stores/`: Global client-side state.
- `hooks/`: Reusable React hooks.
- `types/`: Shared TypeScript definitions.
- `utils/`: General utilities.

Do not place mathematical calculation logic inside React UI components.

Do not allow feature components to directly manipulate Canvas rendering internals.

## 4.2 Application Layout

Implement the following layout:

### Desktop

- Left sidebar navigation.
- Top application header.
- Main content area.
- Responsive content width.
- Large visualization workspace.

### Tablet

- Collapsible navigation.
- Touch-friendly controls.
- Responsive visualization workspace.
- Avoid horizontal scrolling.

### Student Experience

Use a child-friendly interface:

- Friendly colors.
- Rounded cards.
- Large buttons.
- Clear icons.
- Simple navigation.
- Minimal text.
- Visual feedback.

Use Simplified Chinese as the default interface language.

---

# 5. Math Visualization Engine v1.0

This is the most important technical module.

The engine must be reusable and independent from individual learning lessons.

## 5.1 Engine Architecture

Implement the following conceptual architecture:

```text
Visualization Engine
│
├── Visualization Controller
│
├── Mathematical Model
│
├── Interaction Layer
│
├── Animation Engine
│
└── Rendering Layer
    │
    ├── SVG Renderer
    │
    └── Canvas Renderer
```

Each layer must have clearly defined responsibilities.

### Mathematical Model

Responsible for:

- Mathematical calculations.
- Mathematical constraints.
- Data validation.
- Mathematical state.

### Interaction Layer

Responsible for:

- Pointer events.
- Mouse interaction.
- Touch interaction.
- Drag and drop.
- User input.

### Animation Engine

Responsible for:

- Play.
- Pause.
- Reset.
- Step-by-step execution.
- Animation state.

### Rendering Layer

Responsible for:

- SVG rendering.
- Canvas rendering.
- Visual updates.
- Responsive scaling.

## 5.2 Core Interfaces

Create strongly typed interfaces.

Example:

```typescript
export type VisualizationStatus =
  | "idle"
  | "playing"
  | "paused"
  | "completed";

export interface VisualizationConfig<TParameters> {
  id: string;
  type: string;
  parameters: TParameters;
}

export interface VisualizationController {
  play(): void;
  pause(): void;
  reset(): void;
  nextStep(): void;
  previousStep(): void;
  dispose(): void;
}

export interface VisualizationState {
  status: VisualizationStatus;
  currentStep: number;
  totalSteps: number;
}
```

The implementation should support generic parameter types rather than relying on `Record<string, any>`.

## 5.3 Visualization Registry

Create a registry to manage visualization modules.

Example:

```typescript
interface VisualizationDefinition {
  type: string;
  displayName: string;
  supportedRenderer: "svg" | "canvas";
}

class VisualizationRegistry {
  register(
    definition: VisualizationDefinition
  ): void;

  get(type: string): VisualizationDefinition | undefined;

  getAll(): VisualizationDefinition[];
}
```

The registry must support future visualization engines:

- FractionEngine
- NumberLineEngine
- MultiplicationEngine
- GeometryEngine
- MeasurementEngine
- StatisticsEngine

Do not hardcode all visualization logic into the registry.

---

# 6. Fraction Visualization Engine

Implement the first working mathematical visualization module.

## 6.1 Functional Requirements

The Fraction Engine must support:

- Numerator.
- Denominator.
- Circular fraction representation.
- Rectangular fraction representation as an extensibility point.
- Dynamic parameter changes.
- SVG rendering.
- Fraction labels.
- Interactive denominator controls.
- Reset functionality.
- Touch and mouse compatibility.

Example:

```typescript
interface FractionParameters {
  numerator: number;
  denominator: number;
  shape: "circle" | "rectangle";
  showLabels: boolean;
  interactive: boolean;
}
```

## 6.2 Mathematical Validation

Implement validation rules:

- Denominator must be greater than zero.
- Numerator must be greater than or equal to zero.
- For a simple fraction visualization, numerator must not exceed denominator.
- Invalid values must not cause rendering errors.

Keep mathematical validation separate from UI validation.

## 6.3 Fraction Utilities

Implement:

```typescript
function createFraction(
  numerator: number,
  denominator: number
): Fraction;

function simplifyFraction(
  fraction: Fraction
): Fraction;

function areEquivalentFractions(
  first: Fraction,
  second: Fraction
): boolean;
```

Use integer arithmetic for equivalence and simplification wherever practical.

Do not use floating-point equality for fraction comparisons.

## 6.4 Fraction SVG Renderer

Create an SVG-based fraction renderer.

Requirements:

- Display a complete circle.
- Divide the circle into equal sectors.
- Highlight the selected numerator sectors.
- Update the display when parameters change.
- Keep the SVG responsive.
- Support different screen sizes.
- Use accessible labels.

Example visualization:

```text
          Fraction: 1/4

              ______
           /    |    \
          /     |     \
         |------|------|
          \     |     /
           \____|____/

       Numerator: 1
       Denominator: 4
```

The actual implementation must render proper SVG sectors rather than using a static image.

---

# 7. Animation Engine

Implement a reusable animation controller.

Required operations:

- play()
- pause()
- reset()
- nextStep()
- previousStep()
- dispose()

Animation state must be independent of mathematical data.

Use Framer Motion for UI transitions and suitable SVG object animations.

Avoid creating unnecessary timers or animation loops.

Ensure animation resources are cleaned up when React components unmount.

Respect the browser's reduced-motion preference.

---

# 8. Interaction Engine

Implement Pointer Events as the common input abstraction.

Requirements:

- Pointer down.
- Pointer move.
- Pointer up.
- Pointer cancel.
- Pointer capture.
- Drag interaction.
- Touch interaction.

Do not implement separate mouse and touch versions of the same component unless required by a specific browser limitation.

For interactive mathematical objects:

- Provide sufficiently large touch targets.
- Avoid hover-only functionality.
- Support keyboard alternatives where appropriate.
- Prevent unintended page scrolling during dedicated drag interactions.
- Ensure normal page scrolling remains available outside the interaction area.

Use CSS `touch-action` carefully.

---

# 9. Lesson Content Architecture

Implement configuration-driven lesson content.

Create a lesson data model.

Example:

```typescript
interface Lesson {
  id: string;
  title: string;
  grade: number;
  subject: string;
  description: string;
  learningObjectives: string[];
  visualization: VisualizationConfig<unknown>;
}
```

Do not tightly couple lesson definitions to React component implementations.

Use a mapping or registry mechanism to resolve visualization types to their corresponding React components.

The lesson system must support future content stored in JSON or retrieved through REST APIs.

Do not use dynamically evaluated JavaScript from lesson configuration.

---

# 10. Initial UI Pages

Implement these pages:

## 10.1 Dashboard

Route:

`/`

Features:

- Welcome section.
- Grade selection.
- Four mathematics learning areas.
- Recommended lessons.
- Quick access to Math Lab.

## 10.2 Grade Selection

Route:

`/grades`

Support Grade 1 through Grade 6.

## 10.3 Subject Selection

Route:

`/grades/:grade/subjects`

Four learning areas:

- 数与代数
- 图形与几何
- 统计与概率
- 综合与实践

## 10.4 Lesson Page

Route:

`/lessons/:lessonId`

Features:

- Lesson introduction.
- Learning objectives.
- Visualization workspace.
- Explanation section.
- Lesson navigation.

## 10.5 Math Lab

Route:

`/math-lab`

Provide access to available visualization demonstrations.

The Fraction Engine must be accessible from this page.

---

# 11. State Management

Use Zustand for global application state.

Use local React state for component-specific state.

Use TanStack Query for future asynchronous API state.

Do not put all application data into Zustand.

Example global state:

```typescript
interface LearningState {
  selectedGrade: number | null;
  selectedSubject: string | null;

  setSelectedGrade(grade: number): void;

  setSelectedSubject(subject: string): void;
}
```

Visualization-specific state should remain inside the relevant visualization module unless it genuinely needs to be shared.

---

# 12. Responsive Design

Support:

- Desktop.
- Laptop.
- iPad.
- Android tablets.

Use responsive breakpoints.

Recommended initial breakpoints:

| Device | Width |
|---|---|
| Mobile | Below 768px |
| Tablet | 768px–1023px |
| Desktop | 1024px and above |

Requirements:

- Responsive navigation.
- Responsive cards.
- Responsive SVG.
- Touch-friendly controls.
- No unnecessary horizontal scrolling.
- Maintain a usable visualization workspace in landscape and portrait orientations.

Use CSS responsive layouts and Material UI breakpoints.

Do not assume all tablet devices have the same screen dimensions.

---

# 13. Testing Requirements

Use Vitest and React Testing Library.

Create tests for:

### Mathematical Logic

- Fraction validation.
- Fraction simplification.
- Equivalent fraction comparison.
- Invalid denominator handling.

### Visualization

- Fraction SVG renders correctly.
- Numerator changes update rendering.
- Denominator changes update rendering.
- Invalid configuration is handled safely.

### Interaction

- Play and pause.
- Reset.
- Pointer interaction.
- Touch-compatible behavior.

### Application

- Dashboard renders.
- Grade selection works.
- Subject navigation works.
- Lesson page renders.

All mathematical utilities should have unit tests.

---

# 14. Code Quality Standards

Follow these rules:

1. TypeScript strict mode must be enabled.
2. Avoid `any`.
3. Prefer explicit interfaces and types.
4. Keep components small and reusable.
5. Separate business logic from presentation.
6. Avoid duplicated mathematical calculations.
7. Avoid unnecessary dependencies.
8. Use consistent naming conventions.
9. Add comments for complex mathematical algorithms.
10. Ensure components clean up resources.
11. Use accessible HTML and ARIA attributes.
12. Keep all UI text in Simplified Chinese for v1.0.

Naming conventions:

| Item | Convention |
|---|---|
| React Components | PascalCase |
| Hooks | useCamelCase |
| Functions | camelCase |
| Interfaces | PascalCase |
| Constants | UPPER_SNAKE_CASE |
| CSS Modules | ComponentName.module.css |

---

# 15. Build and Development Scripts

Configure the following npm scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "vitest",
    "test:run": "vitest run"
  }
}
```

The project must support:

```bash
npm install
npm run dev
npm run build
npm run lint
npm run test:run
```

All commands must complete successfully.

---

# 16. Implementation Sequence

GitHub Copilot MUST implement the project in the following order.

## Phase 1: Project Foundation

1. Create Vite React TypeScript application.
2. Configure TypeScript strict mode.
3. Install required dependencies.
4. Configure Material UI.
5. Configure React Router.
6. Configure ESLint and Prettier.
7. Create the folder structure.
8. Create the Visual Studio solution file.

## Phase 2: Application Architecture

1. Implement AppProviders.
2. Implement AppRouter.
3. Implement application theme.
4. Implement AppLayout.
5. Implement responsive navigation.
6. Implement Dashboard.
7. Implement Grade and Subject pages.

## Phase 3: Visualization Engine

1. Create visualization interfaces.
2. Create VisualizationRegistry.
3. Create VisualizationController.
4. Implement SVG renderer.
5. Implement Canvas renderer foundation.
6. Implement Animation Engine.
7. Implement Pointer Interaction.
8. Implement visualization hooks.

## Phase 4: Fraction Engine

1. Implement Fraction data model.
2. Implement mathematical utilities.
3. Implement validation.
4. Implement Fraction SVG renderer.
5. Implement interactive controls.
6. Integrate Framer Motion.
7. Add Fraction lesson page.
8. Add tests.

## Phase 5: Verification

1. Run npm install.
2. Run TypeScript build.
3. Run ESLint.
4. Run unit tests.
5. Run production build.
6. Fix all errors.
7. Update README.
8. Verify desktop and tablet layouts.

---

# 17. Acceptance Criteria

The generated project is considered complete when:

- [ ] The project runs using npm run dev.
- [ ] Visual Studio can open the solution.
- [ ] React application loads successfully.
- [ ] Material UI theme is configured.
- [ ] Responsive application layout works.
- [ ] Dashboard page is implemented.
- [ ] Grade selection is implemented.
- [ ] Subject navigation is implemented.
- [ ] Lesson navigation is implemented.
- [ ] Visualization Engine core interfaces exist.
- [ ] SVG renderer works.
- [ ] Canvas renderer foundation exists.
- [ ] Animation controller works.
- [ ] Pointer interaction foundation works.
- [ ] Fraction Engine renders actual SVG sectors.
- [ ] Fraction numerator and denominator can be changed.
- [ ] Fraction validation works.
- [ ] Desktop and tablet layouts work.
- [ ] Mathematical logic tests pass.
- [ ] TypeScript compilation succeeds.
- [ ] ESLint succeeds.
- [ ] Production build succeeds.
- [ ] README contains setup and execution instructions.

---

# 18. GitHub Copilot Execution Instructions

You are acting as a Senior Frontend Architect and Senior React Engineer.

Your task is to generate a production-oriented frontend foundation based on this specification.

IMPORTANT:

1. Read this entire specification before generating code.
2. Follow the defined architecture and technology stack.
3. Generate actual source files, not just folder names.
4. Do not generate placeholder implementations for core engine interfaces.
5. Implement the Fraction Visualization Engine as a working example.
6. Keep mathematical logic independent from React components.
7. Keep visualization rendering independent from lesson content.
8. Ensure mouse and touch compatibility.
9. Do not introduce a backend in this version.
10. Do not introduce technologies outside the approved stack without a clear technical justification.
11. Do not generate all six years of lesson content.
12. Generate representative mock data only.
13. Add meaningful tests.
14. Keep the code clean, strongly typed and maintainable.
15. Do not silently omit files or acceptance criteria.

If the full implementation cannot be completed in one execution, work phase by phase and maintain a checklist of completed and pending tasks.

Before finishing:

- Run the TypeScript build.
- Run ESLint.
- Run all tests.
- Run the production build.
- Fix all errors.
- Update README.md.
- Report the generated folder structure.
- Report all completed features.
- Report any remaining limitations.

The final output must be a runnable React application, not merely an architectural demonstration.

**Start with Phase 1 and continue through Phase 5.**
