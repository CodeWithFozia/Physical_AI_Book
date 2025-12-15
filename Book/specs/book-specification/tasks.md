# Tasks: Physical AI Book

**Input**: Design documents from `specs/book-specification/`
**Prerequisites**: plan.md, spec.md

## Phase 1: Docusaurus Setup (US1)

**Goal**: Initialize and configure the Docusaurus project.
**Independent Test**: The Docusaurus development server can be started, and the default home page is accessible.

- [X] T001 Initialize a new Docusaurus site using `npx create-docusaurus@latest physical-ai-book classic`
- [X] T002 [P] Configure `docusaurus.config.js` with the book title ("Physical AI: A Hands-On Guide"), tagline, and GitHub repository URL.
- [X] T003 [P] Configure `sidebars.js` to automatically generate the sidebar from the `docs` directory structure.
- [X] T004 [P] Create a custom CSS file at `src/css/custom.css` for branding and styling.
- [X] T005 [P] Create a GitHub issue template for reporting content errors at `.github/ISSUE_TEMPLATE/bug_report.md`.

## Phase 2: Chapter 1 - Introduction to Physical AI (US2)

**Goal**: Create the content for the first chapter.
**Independent Test**: Chapter 1 and its lessons are visible in the sidebar and render correctly.

- [X] T006 [P] Create the directory `docs/chapter1`.
- [X] T007 Create `docs/chapter1/_category_.json` with the title "Introduction to Physical AI".
- [X] T008 [P] Create `docs/chapter1/lesson1.md` with the title "What is Physical AI?" and fill in the content.
- [X] T009 [P] Create `docs/chapter1/lesson2.md` with the title "The History and Evolution of Physical AI" and fill in the content.
- [X] T010 [P] Create `docs/chapter1/lesson3.md` with the title "Applications of Physical AI in Daily Life" and fill in the content.

## Phase 3: Chapter 2 - The Building Blocks (US2)

**Goal**: Create the content for the second chapter.
**Independent Test**: Chapter 2 and its lessons are visible in the sidebar and render correctly.

- [X] T011 [P] Create the directory `docs/chapter2`.
- [X] T012 Create `docs/chapter2/_category_.json` with the title "The Building Blocks: Sensors and Actuators".
- [X] T013 [P] Create `docs/chapter2/lesson1.md` with the title "Understanding Sensors: The Five Senses of AI" and fill in the content.
- [X] T014 [P] Create `docs/chapter2/lesson2.md` with the title "Understanding Actuators: Movement and Interaction" and fill in the content.
- [X] T015 [P] Create `docs/chapter2/lesson3.md` with the title "Project: Building a Simple Sensor-Actuator Circuit" and fill in the content.

## Phase 4: Chapter 3 - The Brain (US2)

**Goal**: Create the content for the third chapter.
**Independent Test**: Chapter 3 and its lessons are visible in the sidebar and render correctly.

- [X] T016 [P] Create the directory `docs/chapter3`.
- [X] T017 Create `docs/chapter3/_category_.json` with the title "The Brain: Core AI and ML Concepts".
- [X] T018 [P] Create `docs/chapter3/lesson1.md` with the title "Introduction to Machine Learning Models" and fill in the content.
- [X] T019 [P] Create `docs/chapter3/lesson2.md` with the title "Neural Networks and Deep Learning" and fill in the content.
- [X] T020 [P] Create `docs/chapter3/lesson3.md` with the title "Project: Training a Simple Image Classifier" and fill in the content.

## Phase 5: Chapter 4 - Bringing it Together (US2)

**Goal**: Create the content for the fourth chapter.
**Independent Test**: Chapter 4 and its lessons are visible in the sidebar and render correctly.

- [X] T021 [P] Create the directory `docs/chapter4`.
- [X] T022 Create `docs/chapter4/_category_.json` with the title "Bringing it Together: Robotics and Embodied AI".
- [X] T023 [P] Create `docs/chapter4/lesson1.md` with the title "Fundamentals of Robotics" and fill in the content.
- [X] T024 [P] Create `docs/chapter4/lesson2.md` with the title "Kinematics and Control" and fill in the content.
- [X] T025 [P] Create `docs/chapter4/lesson3.md` with the title "Project: Assembling and Programming a Small Robotic Arm" and fill in the content.

## Phase 6: Chapter 5 - Advanced Topics (US2)

**Goal**: Create the content for the fifth chapter.
**Independent Test**: Chapter 5 and its lessons are visible in the sidebar and render correctly.

- [X] T026 [P] Create the directory `docs/chapter5`.
- [X] T027 Create `docs/chapter5/_category_.json` with the title "Advanced Topics in Physical AI".
- [X] T028 [P] Create `docs/chapter5/lesson1.md` with the title "Reinforcement Learning for Physical Systems" and fill in the content.
- [X] T029 [P] Create `docs/chapter5/lesson2.md` with the title "Computer Vision and Object Recognition" and fill in the content.
- [X] T030 [P] Create `docs/chapter5/lesson3.md` with the title "Project: Teaching a Robot to Navigate a Maze" and fill in the content.

## Phase 7: Chapter 6 - The Future and Ethics (US2)

**Goal**: Create the content for the sixth chapter.
**Independent Test**: Chapter 6 and its lessons are visible in the sidebar and render correctly.

- [X] T031 [P] Create the directory `docs/chapter6`.
- [X] T032 Create `docs/chapter6/_category_.json` with the title "The Future and Ethics of Physical AI".
- [X] T033 [P] Create `docs/chapter6/lesson1.md` with the title "The Future of Work and Society with Physical AI" and fill in the content.
- [X] T034 [P] Create `docs/chapter6/lesson2.md` with the title "Ethical Challenges and Responsible AI" and fill in the content.
- [X] T035 [P] Create `docs/chapter6/lesson3.md` with the title "Your Journey into Physical AI" and fill in the content.

## Phase 8: Polish & Cross-Cutting Concerns (US3)

**Goal**: Review and refine the entire book.
**Independent Test**: The deployed site passes all quality checks.

- [ ] T036 Review all content for clarity, consistency, and correctness.
- [ ] T037 [P] Run an automated link checker to find and fix broken links.
- [ ] T038 [P] Run a Lighthouse audit and address any issues to meet the performance and accessibility goals.
- [X] T039 [P] Create contribution guidelines in a `CONTRIBUTING.md` file.

## Dependencies & Execution Order

- **Phase 1** must be completed before any other phase.
- **Phases 2-7** can be completed in parallel by different contributors.
- **Phase 8** should be completed after all content creation phases are done.

## Implementation Strategy

### Incremental Delivery

1.  Complete Phase 1: Docusaurus Setup.
2.  Develop and release chapters incrementally to gather early feedback.
3.  After all chapters are drafted, conduct a full review in Phase 8.