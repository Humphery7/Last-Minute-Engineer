# Last Minute Engineer — Game Design

**Status:** Handover design baseline, 24 December 2026. Working title. This document describes the intended game, not a list of implemented features.

## 1. Vision

Last Minute Engineer is an immersive, browser-based, first-person 3D engineering game. The player develops practical engineering competence by working in realistic environments, using instruments, investigating faults, designing systems, experimenting and making decisions with technical and professional consequences.

The game should feel like an engineering career, not a quiz platform or collection of disconnected exercises. Players should learn to think like engineers: understand principles, gather evidence, distinguish symptoms from causes, work within constraints, build solutions and validate them.

## 2. Progression — current agreed structure

The progression diagram overrides the older six-track list in the original blueprint.

```text
Chapter 1: Foundations
  Bench, meters, ladder networks; interdisciplinary junior engineer experience
        |
Chapter 2: Specialization Rotation
  One short mission per track
        |
Choose a track (player decides)
        |
  +-- Analog and power      [build first]
  +-- Control systems       [later]
  +-- Communications        [later]
  +-- Power systems         [later]
  +-- Semiconductors        [last]
        |
Industry storylines
  Same skills, new employer
```

The tracks are alternative paths selected by the player, not five compulsory sequential chapters. The relative development order of the three middle tracks is not fixed. Analog and power covers the electronic/circuit and power-electronics direction; Power systems is a separate system-level track. Exact curricula and boundaries still need agreement. Embedded systems is cross-disciplinary for now; its final treatment remains open.

### Chapter 1 — Foundations

The player should encounter aspects of all disciplines before specializing. Basic bench skills, meters and ladder networks are part of this foundation, but the intent is not to restrict Chapter 1 to circuit exercises. Introduce tools, engineering principles, measurements, documentation, experimentation, systems thinking and troubleshooting through the same workplace project.

Potential ways to integrate the disciplines (illustrative, not approved missions): analog sensing and conditioning, power conversion and supply issues, control feedback, communications and telemetry, power distribution, semiconductor device behavior and embedded firmware interacting with hardware. Tie these to authentic StationGuard needs; avoid turning Foundations into five disconnected specialist courses.

### Chapter 2 — Specialization Rotation

One short practical mission per track exposes the actual nature of work in that department. The player then chooses a specialization based on experience. Mission details, duration and assessment remain open.

### Chapter 3 onward — Specialization tracks

Each chosen track contains increasingly advanced tools, projects, experiments and professional challenges, using the relevant engineering simulations. Structure the game so additional tracks and missions can be authored without rewriting the foundation.

### Industry storylines

After acquiring specialist skills, the player can apply them in different industry settings and with new employers. Exact storylines and the transition out of a track are open.

## 3. Chapter 1 story: Meridian Instruments

### Setting

Meridian Instruments is a fictional engineering company developing industrial monitoring and protection equipment. The player is a newly recruited junior engineer. Meridian's major project, **StationGuard**, is a modular monitoring and protection system for regional water-utility pumping stations.

The customer is **Omiwa Regional Water Service**. At [Palm Road Station 03](STATION_03.md) on the outskirts of Lagos, duty and standby pumps transfer treated water to an elevated tank that feeds the district by gravity. The utility controller manages pumping. StationGuard monitors conditions, records events and can request an inhibit through the controller. Independent plant protection stays in place.

The [StationGuard SG-2](STATIONGUARD.md) is the approved dual-pump panel monitor. Players encounter its controls and indications first, then investigate its power, acquisition, processing and display assemblies using drawings, event logs and revision records. Engineering limits and the incident configuration remain open.

Foundations follows a continuous workplace drama across a planned twelve in-story weeks. Early responsibilities introduce the player to the bench, documentation, tools and team. As the project develops, apparently unrelated technical issues reveal deeper design and organizational problems: undocumented changes, inadequate testing, cost substitutions, questionable design decisions and deadline pressure.

The player must learn that getting equipment to work is not enough: engineering requires understanding systems, documenting evidence, managing trade-offs and taking responsibility for decisions.

### Main characters

| Character | Role and established direction |
|---|---|
| Funmi Bello | Player's supervisor; experienced, stretched across multiple responsibilities. |
| Kelechi Obi | Practical senior technician; understands equipment and the workshop. |
| Dayo Adeleke | Hardware designer; can become defensive when design decisions are challenged. |
| Tara Okafor | Project manager under commercial deadline pressure. |
| Emeka Nwosu | Omiwa's technical representative, increasingly impatient with delays. |
| Sade Lawal | Shift lead at Palm Road Station 03. Challenges Meridian to consider what operators can see and verify during a shift. |

### Recurring colleagues

The [approved supporting cast](CHAPTER_1.md#supporting-employees) includes Bisola Adeyemi in reception and dispatch, Amina Garba in HR, Chidi Eze in graduate engineering, Ebi Okoro in assembly and Musa Danjuma in stores. Chidi joined six weeks earlier and becomes the player's closest workplace friend. They learn from each other, compete occasionally and discuss their ambitions as rotation approaches. His eventual specialization remains open.

### Three-act outline

**Act 1 — New Engineer (weeks 1–3)**

The player is a recent Nigerian engineering graduate living with their parents and younger sister in a modest, middle-class household. After several months of job hunting, they join Meridian for their first professional engineering role.

Before the opening scene, players choose their name, gender, appearance, fictional Nigerian university and final-year engineering project. The [six project options](CHAPTER_1.md#character-creation) shape the player's bedroom, memories and conversations with colleagues. They confer no skill bonuses and leave all five specialization tracks open.

Chapter 1 opens with a short personal sequence at home. The player checks their employment email, gets ready for their first day and travels to Meridian. See the [Day 1 draft](CHAPTER_1.md#before-the-first-shift) for proposed scene details.

The family home is small and freely explorable. Players can spend time with family, pursue optional activities and return after work. Conversations at home can pick up on what happened during the working day.

Join Meridian, meet the team, explore the workplace, get acquainted with documentation and instruments, take initial responsibilities, and begin participating in StationGuard. Introduce essential engineering practices through purposeful work.

The first independent assignment is [HT-04](CHAPTER_1.md#0930--first-assignment). The player investigates Ebi's jumper tester, verifies what it can detect and recommends release or hold to Kelechi. Exploring meter loading is optional. The cause of the StationGuard field failure remains open.

**Act 2 — Beneath the Surface (weeks 4–8)**

Become more involved in StationGuard. Problems expose project inconsistencies; investigate using measurements, experiments and analysis. Recognize links between today's faults and earlier decisions. Encounter differing perspectives from engineers, management and the client.

**Act 3 — Final Qualification (weeks 9–12)**

Take greater responsibility for validating StationGuard. Address accumulated technical and organizational problems. Participate in final witnessed qualification. The outcome should reflect player decisions and engineering integrity, followed by a probation review. Completing Foundations unlocks the rotation.

These acts are agreed at outline level. Detailed week-by-week events, tasks, dialogue, branching and curriculum are not yet established. A separate earlier-account Chapter 1 planning conversation was mentioned but has not been imported; do not invent its contents.

## 4. Gameplay

### Story-driven time

Meaningful actions advance the working day. Players can explore, study and repeat experiments at their own pace. Specific story events can introduce genuine deadlines. After work, players can spend time with family, study or sleep. The story can skip uneventful days across the twelve weeks of probation.

Engineering simulations keep their own time. A jump to the next scene cannot stand in for measuring how a system behaves over time.

### Engineering work

The core player loop:

1. Encounter a workplace engineering problem.
2. Understand its relevant principles and constraints.
3. Investigate using tools and documentation.
4. Form hypotheses and design experiments.
5. Collect measurements and interpret the evidence.
6. Build, repair, modify or recommend a solution.
7. Test and evaluate the outcome.

Not every task must follow the same steps. Players should consistently reason and make decisions rather than simply click through instructions.

### Learning on the job

Players choose how much support they need and can move between five resources throughout their careers. The engineering library grows as they encounter new work.

| Resource | What the player can do |
|---|---|
| Engineering textbooks | Consult principles, diagrams, equations and worked examples. |
| Personal notebook | Keep predictions, calculations, measurements and open questions together. |
| Company knowledge base | Find drawings, datasheets, procedures and previous investigations relevant to the equipment. |
| Experienced colleagues | Request a demonstration, discuss an observation or challenge an interpretation. |
| Experimentation bench | Build and test ideas in simulation before applying them to assigned equipment. |

Seeking knowledge never costs reputation, marks or opportunities. Assess the evidence players gather, the decisions they make and how they verify their work. Experienced players can proceed directly to investigation. Beginners can return to an explanation or experiment as often as needed.

### Engineering library

The ten original textbooks below form the agreed initial curriculum framework. Players can browse Meridian's engineering office bookshelf, consult several books while working, bookmark pages and make notes. Reading order follows the player's questions. No book is a prerequisite for an assignment.

| Textbook | Coverage |
|---|---|
| Fundamentals of Electrical Engineering | Voltage, current, resistance, circuit analysis and AC theory |
| Practical Electronics | Diodes, transistors, amplifiers and power supplies |
| Electrical Machines and Power Systems | Transformers, motors, generation and distribution |
| Introduction to Control Engineering | Feedback, modelling, stability and controllers |
| Communication Engineering Fundamentals | Signals, modulation, transmission and noise |
| Semiconductor Devices | Semiconductor physics and device operation |
| Embedded Systems Engineering | Microcontrollers, programming, peripherals and interfacing |
| Electrical Measurements and Instrumentation | Instruments, sensors, uncertainty and calibration |
| Engineering Mathematics | Complex numbers, calculus, differential equations and transforms |
| Practical Troubleshooting | Fault isolation, diagnostic methods and failure analysis |

Develop each book incrementally alongside the work that calls for it. Build from introductory explanations to advanced treatments, with original diagrams, derivations, worked examples and interactive simulations. Connect the material to real applications, equipment and experiments players can reproduce at the bench.

### Experimentation and original projects

Players can design and build their own engineering projects from scratch. Two environments support this work.

- **Meridian workshop, first.** During the story, players can use available company equipment and components to investigate questions of their own.
- **Independent sandbox, later.** Outside the story, players have unrestricted access to all supported equipment and components.

Players can collect parts from labelled drawers, inspect markings and datasheets, wire breadboards, connect a bench supply and operate instruments. They can change component values, measure voltages, currents and waveforms, save circuits for later and record discoveries in their notebook. Both environments use the same simulation rules and identify unsupported behaviour.

### Simulation-driven instruments and consequences

A multimeter measures the electrical nodes actually probed. An oscilloscope shows the waveform calculated by the solver. Component and circuit parameter changes affect behavior. Model component limits and failure modes through a separate rating system, using appropriate physical assumptions; do not pretend unsupported effects are modeled.

Incorrect designs or assumptions can cause equipment failure, wasted resources, delays, safety consequences and damaged professional relationships. Explain consequences using available evidence. Avoid arbitrary penalties disconnected from the player's choices. AI mentoring may later offer explanations and hints without giving away solutions.

## 5. World and equipment

Planned initial environments include the workshop, workbenches, offices and shared workplace areas, with colleagues and interactive documentation, an in-game laptop and phone.

Players walk around in first person, inspect equipment and operate real-looking controls. The workbench is the center of detailed engineering work.

Planned equipment:

- Digital multimeter, probes and test leads.
- Bench power supply and oscilloscope.
- Soldering station.
- Breadboards and circuit boards.

Introduce more specialized equipment as tracks require it. Prioritize the multimeter for Stage 0. Realistic dials, buttons, displays and movable probes should have meaningful functions. The precise interaction scheme, instrument models, camera controls and accessibility settings are to be designed and tested.

## 6. Visual and experience direction

Graphics are a major priority: a believable industrial engineering environment, strong material quality and high-detail hero instruments. Use Blender assets exported to glTF/GLB. Use fictional manufacturer branding while maintaining realistic layouts and ergonomics. Keep the game's interface practical and readable rather than turning the world into a dashboard.

Initial target: desktop browsers, including lower-end machines. Balance realism with lighting, mesh, texture and loading budgets. Desktop packaging is a later possibility, not an initial requirement.

## 7. Actual implementation versus design

At handover the user reports that the existing prototype runs locally and contains a room and table, with no chapters. Its source has not been inspected in this chat. Dependencies indicate Babylon.js, React, inkjs and eecircuit-engine, but their presence does not establish working gameplay or simulation. Treat the world, story, other equipment, progression and consequences described above as planned unless verified in the repository.

## 8. Open decisions

- Detailed Chapter 1 storyline, week-by-week curriculum, missions, dialogue, variables and assessment.
- How to cover all engineering disciplines in Foundations without overwhelming a new engineer.
- Exact track boundaries and ordering among the three later middle tracks; final role of embedded systems.
- Rotation missions, specialization progression, qualification criteria and industry storylines.
- AI mentor scope, scenario authoring and validation.
- Real versus fictional component part numbers and datasheets; equipment interaction and visual design.
- Final account, cloud save and offline behavior.

Discuss decisions with Ufuoma, then record them here rather than silently treating suggestions as final.
