# Architecture

The game is split into **layers by responsibility**. Each folder under `src/` answers one question, and a layer may only depend on the layers below it. `npm run check` enforces this.

## The layers

| Folder | Question it answers | May import | Must not use |
|---|---|---|---|
| `content/` | **What is in the game?** Authored material as data: the company, characters, circuits, parts, ink scripts, camera shots. | `content` | React, Babylon, anything else |
| `simulation/` | **How do circuits get solved?** ngspice (WebAssembly) in a Web Worker. | `simulation` | React, Babylon |
| `story/` | **How does a script run?** The ink runner. It takes a script as input and knows no game content. | `story` | React, Babylon |
| `game/` | **What are the rules?** Player profile, meter readings, grading, reviews, reputation. | `game`, `content`, `simulation` | React, Babylon |
| `scene3d/` | **What does it look like and how do you touch it?** The Babylon.js world: room, props, hands, camera, picking. | `scene3d`, `content` | React |
| `ui/` | **What does the player read and click?** React screens, HUD, laptop. | `ui`, `game`, `story`, `content` | Babylon |
| `app/` | **How is it all connected?** The composition root: creates the scene and simulator, runs the phase flow, owns the mission controller. | everything | (nothing: it is the only place that may mix layers) |

```
                 app
        ┌─────────┼──────────┐
       ui      scene3d       │
        │         │          │
   ┌────┼─────────┤          │
 story  game      │          │
        │  \      │          │
        │   simulation       │
        └─────┬──────────────┘
           content   (everything may read content)
```

Why these rules exist:
- **`game/`, `content/`, `simulation/` and `story/` can be tested without a browser.** `npm run validate` runs them in Node.
- **`scene3d/` and `ui/` never import each other.** You can replace the 3D engine, or the whole 3D layer with a desktop engine, without touching the rules, the story or the UI.
- **Only `app/` connects things**, so there is one place to look for "who calls whom".

## What is in each folder

```
src/
  main.tsx                        entry point; mounts app/App
  app/
    App.tsx                       phase flow, creates Bench + simulator, mounts screens
    phases.ts                     the order of screens: title → creation → cards → prelude → bench
    MissionController.ts          connects mission 1 rules to the 3D bench (readings, repair, review)
  content/
    schema.ts                     types for authored data (Shot, Character, Choice)
    world.ts                      company, cast, school and project choices
    equipment.ts                  multimeter dial positions
    chapter1/
      prelude.ts                  intro cards, camera shots, the day-one ink script
      mission1.circuit.ts         the PSU-5V circuit, parts, fault, rating check
      mission1.ink.ts             supervisor chat for mission 1
  simulation/
    types.ts  worker.ts  client.ts   netlist in, voltages and currents out (ngspice in a Web Worker)
  story/
    dialogue.ts                   runs any ink script; one line at a time or up to the next choice
  game/
    profile.ts                    player name/school/project, saved in the browser
    meter.ts                      what the multimeter reads for a given circuit and probe position
    mission1.ts                   game state, report options, the incident review
  scene3d/
    bench.ts                      the interactive scene: input, hands, probes, camera shots
    room.ts                       the workshop room and lighting
    kit.ts                        shared helpers: materials, rounded boxes, labels, clickable tags
    textures.ts                   drawn surface textures
    props/
      multimeter.ts  probe.ts  hand.ts  psu-board.ts  person.ts   (person.ts loads a rigged glTF character)
  ui/
    theme.ts                      shared colours and panel styles
    screens/                      TitleScreen, CharacterCreation, TitleCards, Prelude
    hud/                          Hud (status, checklist, controls), Modals (part picker, failure)
    laptop/Laptop.tsx             in-game laptop: mail, chat, schematic, datasheets, report
public/
  models/characters/              binary assets served as-is (glTF characters). SOURCES.md records where each came from.
scripts/
  check-architecture.ts           enforces the table above
  validate.ts                     proves missions are solvable and every story path completes
docs/ARCHITECTURE.md              this file
```

## How one thing flows: measuring a voltage

1. **scene3d** — you click a test point; `bench.ts` reports `onProbe(red, "TP2")`.
2. **app** — `App.tsx` forwards it to `MissionController.onProbe`.
3. **game** — `meter.ts` builds a netlist from the circuit in **content** (`mission1.circuit.ts`) and adds the meter's 10 MΩ load.
4. **simulation** — the worker runs ngspice and returns node voltages.
5. **game** — `meter.ts` turns that into a reading; **MissionController** logs it as evidence.
6. **scene3d** — `bench.setDisplay(...)` draws the reading on the multimeter screen.

## How the story flows

`content/chapter1/prelude.ts` holds the ink. `story/dialogue.ts` runs it. Lines carry tags: `# speaker: Name` picks the portrait, `# shot: name` makes `scene3d` play the matching camera move from `SHOTS`. `ui/screens/Prelude.tsx` shows the lines and reads the tags; `app/App.tsx` connects the shot request to the 3D scene.

## Where does new work go?

| You want to… | Put it in… |
|---|---|
| Add a mission | `content/chapter1/missionN.circuit.ts` and `.ink.ts`; grading in `game/missionN.ts`; a 3D board in `scene3d/props/`; wiring in `app/` |
| Change a character, company name or school list | `content/world.ts` |
| Write or edit a cutscene | `content/chapter1/prelude.ts` (ink + shots) |
| Add an instrument | spec in `content/equipment.ts`; model in `scene3d/props/`; reading logic in `game/` |
| Change how a screen looks | `ui/` (`theme.ts` for shared colours) |
| Swap in a Blender model | the matching file in `scene3d/props/` (load a glTF instead of building shapes) |
| Add a new kind of solver | `simulation/` |

## Checks

- `npm run check` — layer rules.
- `npm run validate` — the circuit is solvable, every fix behaves as designed, every story path completes.
- `npm run verify` — type check, then both of the above.

## Not built yet

Accounts, cloud saves, a backend, more missions, character animation (people stand and breathe; talking and walking animations are not loaded yet), and the later chapters.
