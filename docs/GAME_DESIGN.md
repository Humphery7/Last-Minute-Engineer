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

Foundations follows a continuous workplace drama across a planned twelve in-story weeks. Early responsibilities introduce the player to the bench, documentation, tools and team. As the project develops, apparently unrelated technical issues reveal deeper design and organizational problems: undocumented changes, inadequate testing, cost substitutions, questionable design decisions and deadline pressure.

The player must learn that getting equipment to work is not enough: engineering requires understanding systems, documenting evidence, managing trade-offs and taking responsibility for decisions.

### Main characters

| Character | Role and established direction |
|---|---|
| Funmi Bello | Player's supervisor; experienced, stretched across multiple responsibilities. |
| Kelechi Obi | Practical senior technician; understands equipment and the workshop. |
| Dayo Adeleke | Hardware designer; can become defensive when design decisions are challenged. |
| Tara Okafor | Project manager under commercial deadline pressure. |
| Emeka Nwosu | Water utility technical representative; increasingly impatient with delays. |

Characters should have distinct motives and perspectives, not simply dispense tutorials. Detailed personalities, dialogue, relationships and turning points still require development.

### Three-act outline

**Act 1 — New Engineer (weeks 1–3)**

Join Meridian, meet the team, explore the workplace, get acquainted with documentation and instruments, take initial responsibilities, and begin participating in StationGuard. Introduce essential engineering practices through purposeful work.

**Act 2 — Beneath the Surface (weeks 4–8)**

Become more involved in StationGuard. Problems expose project inconsistencies; investigate using measurements, experiments and analysis. Recognize links between today's faults and earlier decisions. Encounter differing perspectives from engineers, management and the client.

**Act 3 — Final Qualification (weeks 9–12)**

Take greater responsibility for validating StationGuard. Address accumulated technical and organizational problems. Participate in final witnessed qualification. The outcome should reflect player decisions and engineering integrity, followed by a probation review. Completing Foundations unlocks the rotation.

These acts are agreed at outline level. Detailed week-by-week events, tasks, dialogue, branching and curriculum are not yet established. A separate earlier-account Chapter 1 planning conversation was mentioned but has not been imported; do not invent its contents.

## 4. Gameplay

The core player loop:

1. Encounter a workplace engineering problem.
2. Understand its relevant principles and constraints.
3. Investigate using tools and documentation.
4. Form hypotheses and design experiments.
5. Collect measurements and interpret the evidence.
6. Build, repair, modify or recommend a solution.
7. Test and evaluate the outcome.

Not every task must follow the same steps. Players should consistently reason and make decisions rather than simply click through instructions.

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
