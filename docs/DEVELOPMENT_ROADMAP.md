# Last Minute Engineer — Development Roadmap

**Status:** Handover baseline, 24 December 2026. Planned architecture and milestones are subject to review against the existing code.

## 1. Verified starting point and limits

Facts reported by the user:

- A Claude-generated ZIP was extracted into Last_Minute_Engineer and opened in Antigravity IDE.
- Codex extension is installed and signed in.
- Local Node.js v26.15.0, npm v11.21.3 and Git v2.56.1 reported.
- npm install completed and npm run dev successfully launched the prototype.
- The existing game is a rough single room with a table; no chapters yet.
- Before installation, the project contained README.md, docs/, index.html, package.json, public/, scripts/, src/, tsconfig.json, vite.config.ts, and the original project document. No Git directory was visible at that point. GitHub setup was requested but has not been confirmed.

The package.json supplied by the user identifies a TypeScript/Vite project (version 0.0.1) with these declared dependencies:

| Dependency | Declared range |
|---|---|
| @babylonjs/core | ^7.30.0 |
| @babylonjs/loaders | ^7.54.3 |
| eecircuit-engine | ^1.9.0 |
| inkjs | ^2.4.0 |
| react, react-dom | ^18.3.1 |
| typescript | ^5.5.0 |
| vite | ^5.4.0 |
| @vitejs/plugin-react | ^4.3.0 |
| tsx | ^4.23.15 |

These are declared ranges, not verified installed versions. Presence of a dependency is not evidence of usable functionality. Do not assume how eecircuit-engine works, whether it uses ngspice/WebAssembly, or that probes, circuits, story and instruments are implemented. Inspect the actual source and lockfile.

Existing npm scripts, as reported:

| Script | Command |
|---|---|
| dev | vite |
| build | tsc --noEmit && vite build |
| preview | vite preview |
| validate | tsx scripts/validate.ts |
| check | tsx scripts/check-architecture.ts |
| verify | tsc --noEmit && tsx scripts/check-architecture.ts && tsx scripts/validate.ts |

## 2. First Codex session: read-only audit

Before modifying game code:

1. Read AGENTS.md, GAME_DESIGN.md, README, existing docs, package.json and source tree. Identify conflicting or stale documentation.
2. Check Git status, history, remote configuration and ignore rules. Verify installed versions and runtime compatibility (consider a supported LTS Node version if the project needs one; do not switch without a reason).
3. Inspect current 3D scene, camera/input, interaction system, asset pipeline, React UI, simulation adapters, instrument/probe models, story systems and persistence. Trace one instrument reading end to end if available.
4. Run existing checks/validation/build when feasible, inspect their coverage, and launch the game for browser smoke testing. Report tests that cannot be run or fail.
5. Provide a concise inventory: implemented and verified, partial, missing, unverified, technical risks and reusable components. Recommend the next smallest Stage 0 milestone and its acceptance tests. Do not rewrite or implement features during the audit.

Preserve the original ZIP and establish a Git baseline if not already done. Use a private repository if GitHub is set up, subject to user permission and authentication.

## 3. Target architecture

Keep the game browser-first and modular. Reuse what works; the following is the intended logical separation, not a mandatory folder layout.

| Layer | Responsibility |
|---|---|
| Simulation core | Domain solvers, netlists, component and instrument models, result types, limits and failure rules; testable without rendering. |
| Game layer | Player state, missions, story, progression, consequences and scenario state; consumes simulation evidence. |
| 3D presentation | Babylon.js world, camera, equipment meshes, animation, interaction and probe placement; maps objects to domain IDs. |
| UI | React menus, dialogue, mission information, laptop and instrument panels. |
| Persistence | IndexedDB for local saves/offline behavior when needed; schema migration and validation. |
| Backend (later) | Node.js/Express, authentication, PostgreSQL, progress and cloud save synchronization. |
| Content and authoring | Blender to glTF/GLB, assets/textures, scenario definitions, datasheets/schematics, mission validation and optimized delivery. |

Suggested integration boundary: player manipulates an instrument or component → interaction maps to domain action → simulation core solves the relevant state → typed results with units and status → instrument UI/3D display and mission evaluation. Handle asynchronous solver initialization, invalid connections, non-convergence and failures honestly; the display should never substitute arbitrary values for missing results.

For story, use inkjs where useful for branching dialogue; inspect existing integration before committing to a content schema. Mission progress should be based on actions and evidence, not hidden playback scripts that bypass simulation.

### Planned simulation technology

| Area | Candidate approach |
|---|---|
| Analog and power electronics | ngspice via WebAssembly; assess existing eecircuit-engine integration first |
| Basic digital circuits | ngspice / custom logic as appropriate |
| Embedded systems | avr8js (cross-disciplinary; later as needed) |
| Control systems | Custom TypeScript mathematical solvers |
| Motors | Custom mathematical models |
| Power systems | Custom solvers |
| Communications | Custom signal-processing models |
| Robotics | Rapier physics where needed |
| Thermal systems | Custom thermal models |

A separate component-rating system should evaluate voltage/current/power and model relevant failure behavior. Specific engines beyond the existing dependencies are planned, not installed facts. Verify physical assumptions, numerical accuracy, units, tolerances and browser performance before introducing new solvers. Avoid adding technologies until a playable feature requires them.

### Development tools

- Antigravity + Codex: main development environment. Node/npm and Git are ready.
- Blender: realistic model production, material and animation preparation, export to glTF/GLB. Installation and any automation integration are unverified at handover.
- Vite/Babylon.js/React/TypeScript: existing declared client stack.
- Existing validation scripts first; consider Vitest and Playwright for expanded unit and browser tests when appropriate. Emscripten is a candidate only if custom WebAssembly builds are needed.
- Git/GitHub: history, review and backups. Accounts, PostgreSQL, hosting and optional Tauri desktop packaging are later needs.

## 4. Incremental milestones

**Current priority** — [Checkpoint 1](CHECKPOINT_01.md) spans Stage 0 and the opening through Week 5 of Stage 1. Pause later content planning until this stretch is playable and verified. The prototype builds and passes the existing checks. The first DC meter increment passed automated and browser checks. The Bench 03 visual pass and camera return are ready for review.

All stages must produce playable, testable increments. The acceptance checks below are recommended development gates, not claims of completed work.

### Stage 0 — Technical proof of concept (current priority)

Goal: prove integration among the 3D world, interactive instrument and real circuit simulation.

- Audit baseline and identify what already works.
- Establish a usable first-person workshop/workbench with basic movement and interaction.
- Build or repair an interactive multimeter with realistic controls, display and movable probes that connect to identified circuit nodes.
- Verify working ngspice-based circuit simulation via the existing engine or a justified adapter.
- Use a small known circuit (e.g., a DC resistor network) to establish live, reproducible measurements. Changing circuit values or probe placement must change readings according to engineering principles.
- Validate signed voltage differences, units, disconnected/invalid probe states, simulation errors and known analytical cases; document supported instrument modes and idealizations.
- Preserve domain/presentation separation, run architecture/validation/build checks and manually test the browser interaction.

**Exit gate:** A player can move to the bench, use the multimeter on a real simulated circuit, and obtain correct, responsive readings. Unsupported cases are clearly handled. Tests substantiate the results. A polished complete lab or storyline is not required yet.

### Stage 1 — Foundations: first playable chapter

Goal: deliver a complete continuous Meridian Instruments/StationGuard workplace storyline that introduces engineering across disciplines.

- Build the agreed opening and first five weeks in playable increments. Resume detailed planning for Weeks 6–10 after Checkpoint 1.
- Deliver a small vertical slice first: environment, colleague dialogue, documentation, engineering objective, simulation-backed interaction, consequences and progression. Review its visual quality and teaching experience with Ufuoma before expanding.
- Build out the workshop and offices, main characters, instrument set, interactive laptop/phone and mission content.
- Expand simulation capabilities only as the curriculum demands. Add real measurements, experiments and meaningful decision outcomes.
- Implement player state, progression, mission evaluation and suitable local save behavior. Test progression, reload and recovery as appropriate.
- Complete the qualification and probation review, unlocking rotation.

**Exit gate:** Players can complete a connected Foundations chapter, encounter aspects of all disciplines, use tools to investigate and act on evidence, experience appropriate consequences, and reach the chapter outcome. Validate the technical results and story/progression paths.

### Stage 2 — Specialization Rotation

Create one short practical mission per track: Analog and power, Control systems, Communications, Power systems and Semiconductors. These are introductory rotations, not full specializations. Plan representative scope and required simulators; use narrowly scoped, technically honest models to support the missions. Allow the player to choose a track after rotation.

**Exit gate:** Each track has an authentic short introduction; after completion, the player can make an informed selection. Unbuilt full tracks must not be presented as playable.

### Stage 3 onward — Specialization development

- **Build first:** Analog and power.
- **Build later:** Control systems, Communications and Power systems (relative order to be agreed).
- **Build last:** Semiconductors.
- Embedded systems remains cross-disciplinary; decide its final role later.

Build each track incrementally with specific tools, models, experiments, projects and progression. Extend scenario and solver interfaces rather than rebuilding the entire game.

### Later — Industry storylines and product expansion

Industry storylines let players use their acquired skills at new employers. The independent sandbox follows the Meridian experimentation bench and opens all supported equipment to players outside the story. Exact timing is undecided. Other candidates include advanced simulations, AI mentor, improved career progression, content authoring tools, accounts/cloud saves, hosting and public launch, and optional desktop packaging.

## 5. Quality and verification

- Engineering: compare simulation outputs with reference calculations; include normal and edge cases and explicit tolerances. Validate the assumptions behind component failures and instrument behavior.
- Architecture: preserve independent solver interfaces; do not spread physics across scene callbacks, UI and story.
- Gameplay: test the player's interaction from first-person world to simulated evidence to mission outcome; test relevant branches and repeatability. Keep an accessible fallback for failed/unsupported interactions.
- Visual quality: believable materials, readable displays, precise probe/contact alignment and working controls. Profile assets, draw calls, loading and frame rate on practical desktop hardware before scaling the environment.
- Testing: run npm run verify and npm run build when applicable; inspect coverage rather than assuming scripts test everything. Use browser checks for behavior.
- Content: record provenance/license for assets and use fictional brands. Avoid unnecessary tools and deferred features.

## 6. Decision log and handover maintenance

| Decision | Status |
|---|---|
| Browser-first immersive engineering game; simulation-backed learning | Agreed vision |
| Textbooks, notebook, company records, colleagues and an experimentation bench available throughout the career | Agreed design. |
| [Experimentation and original projects](systems/EXPERIMENTATION.md) | Agreed order. Build the Meridian bench first, then the independent sandbox. Verify that players can save a circuit, reopen it, change a component and reproduce simulation-backed measurements. |
| [Omiwa Regional Water Service and Palm Road Station 03](world/STATION_03.md), with Sade Lawal as shift lead | Approved setting and functional design. Validate equipment values before simulation. The field failure and incident witnesses remain open. |
| [Meridian branding and SG-2 visual references](SG2_VISUAL_GUIDE.md) | Approved quality target. Production models and live displays remain planned. |
| [StationGuard SG-2](equipment/STATIONGUARD.md) dual-pump monitor | Architecture and product direction approved. Implementation pending. Validate interfaces, operating limits and alarm behaviour before relying on them in a mission. |
| [HT-04 as the first independent assignment](chapters/chapter_1/assignments/01_HT04.md) | Approved design, pending implementation. Retain the original supply board as a regression case. Verify the two indicator branches, open and closed references, meter loading and evidence-based release or hold. The prototype's 20 Ω load and 1N4148 overcurrent scenario do not carry over. |
| [Assignment 02](chapters/chapter_1/assignments/02_BETWEEN_READINGS.md) | Detailed investigation and acceptance criteria approved. Friday customer presentation depends on the booking and shift cover. Implementation pending. |
| [Assignment 03](chapters/chapter_1/assignments/03_LT101.md) | Week 2 playthrough approved, including the two reference heights and supervised visit. Bench model provisional. Implementation pending. |
| [Assignment 04](chapters/chapter_1/assignments/04_K3.md) | Detailed Week 3 assignment approved. Electrical examples checked analytically. Contact model, acceptance requirements and implementation pending. |
| [Assignment 05](chapters/chapter_1/assignments/05_WATER_DELIVERY.md) | Week 4 playthrough and field report approved. Implementation pending. |
| [Assignment 06](chapters/chapter_1/assignments/06_FILL_REQUEST.md) | Week 5 playthrough and shortened procedure approved. Implementation pending. |
| [Ten original engineering textbooks](library/INDEX.md) | Approved initial curriculum framework. Author and verify relevant sections alongside missions. The Day 1 reading list is a proposal. |
| No penalty for seeking knowledge | Agreed. The prototype still deducts three reputation points per hint in `src/game/mission1.ts`. When revising assessment, verify that identical work receives the same review outcome and reputation with or without help. |
| Adapt existing Claude prototype | Baseline audited. See [planning index](CHAPTER_1.md) for design progress. |
| Chapter 1 interdisciplinary Foundations, Meridian/StationGuard storyline | Agreed outline; detailed curriculum and missions pending |
| Five tracks, Analog and power first, Semiconductors last | Agreed |
| Embedded systems cross-disciplinary | Temporary decision; final role open |
| One short rotation mission per track, then player choice and industry storylines | Agreed progression |
| Final engine integrations, middle-track order, persistence/backend, mentor and publishing | Open |

Maintain this document as development proceeds: record verified features, test results, current milestone, technical decisions and the next action. Keep GAME_DESIGN.md aligned with approved narrative and gameplay decisions. Never mark a planned feature complete solely because a package, file or placeholder exists.
