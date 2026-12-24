# Chapter 1 — Foundations

**Planning index** · [Game design](GAME_DESIGN.md) · [Development roadmap](DEVELOPMENT_ROADMAP.md) · [Architecture](ARCHITECTURE.md)

A new graduate joins Meridian Instruments in Ikeja. Across twelve weeks the player earns responsibility for investigating StationGuard, a monitoring product being evaluated at a water utility. The field failure remains unresolved.

## Pick up the work

**Current point** — Week 5 and the shortened procedure are approved. [Checkpoint 1](CHECKPOINT_01.md) covers the opening through Day 25. Build and verify that stretch before planning Weeks 6–10.

Read [decisions](chapters/chapter_1/DECISIONS.md) for scope and [continuity](chapters/chapter_1/CONTINUITY.md) for consequences. Follow the links relevant to the current scene. New designs and scene drafts are planning material until implemented and verified.

## Chapter map

| Period | Story and learning | Detailed material |
|---|---|---|
| Act I · Weeks 1–3 | Join Meridian and earn trust at the bench | [Week 1](chapters/chapter_1/act_1/week_01/OVERVIEW.md) · [Week 2](chapters/chapter_1/act_1/week_02/OVERVIEW.md) · [Week 3](chapters/chapter_1/act_1/week_03/OVERVIEW.md) |
| Act II · Weeks 4–8 | Compare workshop evidence with the field report | [Act II outline](chapters/chapter_1/STORY_ARC.md#act-2--beneath-the-surface-weeks-48) |
| Act III · Weeks 9–12 | Witnessed qualification and probation review | [Act III outline](chapters/chapter_1/STORY_ARC.md#act-3--the-final-qualification-weeks-912) |

[Story arc](chapters/chapter_1/STORY_ARC.md) · [Curriculum coverage](chapters/chapter_1/CURRICULUM.md) · [Open decisions](chapters/chapter_1/DECISIONS.md#still-to-be-decided)

## Playthrough

- [Day 1](chapters/chapter_1/act_1/week_01/DAY_01.md) — First day at home, the grey cases, [meeting](chapters/chapter_1/act_1/week_01/MORNING_MEETING.md), [induction](chapters/chapter_1/act_1/week_01/WORKSHOP_INDUCTION.md), investigation, demonstration and handover.
- [Day 2](chapters/chapter_1/act_1/week_01/DAY_02.md) — Monday's consequences, the operator conversation and first pulse capture.
- [Day 3](chapters/chapter_1/act_1/week_01/DAY_03.md) — Filtering, missed events and aliasing.
- [Day 4](chapters/chapter_1/act_1/week_01/DAY_04.md) — Independent repeat and booking decision.
- [Day 5](chapters/chapter_1/act_1/week_01/DAY_05.md) — Customer presentation, records review or internal rehearsal.
- [Week 2](chapters/chapter_1/act_1/week_02/OVERVIEW.md) — Trace LT-101 and visit Palm Road under supervision.
- [Week 3](chapters/chapter_1/act_1/week_03/OVERVIEW.md) — Trace the workshop alarm from command to contact to indicator.
- [Week 4](chapters/chapter_1/act_2/week_04/OVERVIEW.md) — Omiwa’s field report and the evidence for water delivery.
- [Week 5](chapters/chapter_1/act_2/week_05/OVERVIEW.md) — Reproduce two different fill requests at the same tank level.

## Assignments

| Work | Scope | Status |
|---|---|---|
| [01 · Can Ebi trust her tester?](chapters/chapter_1/assignments/01_HT04.md) | [HT-04](equipment/HT_04.md), investigation and release evidence | Approved design |
| [02 · What happened between readings?](chapters/chapter_1/assignments/02_BETWEEN_READINGS.md) | Time-varying signals and measurement limits | Approved design |
| [03 · What does 12 mA actually mean?](chapters/chapter_1/assignments/03_LT101.md) | [Level bench](equipment/LEVEL_BENCH.md) and field references | Approved playthrough, draft bench model |
| [04 · When did the alarm clear?](chapters/chapter_1/assignments/04_K3.md) | [Relay bench](equipment/RELAY_BENCH.md) and evidence for release | Approved design |
| [05 · Was water moving?](chapters/chapter_1/assignments/05_WATER_DELIVERY.md) | Motor power, pump duty and tank balance | Approved playthrough |
| [06 · Can someone repeat this test?](chapters/chapter_1/assignments/06_FILL_REQUEST.md) | Feedback, hysteresis and test procedure | Approved playthrough |

Keep later assignments open until agreed. One investigation can span several days.

## People and places

- [Player and project choices](characters/PLAYER.md) · [Family](characters/FAMILY.md) · [Home](world/PLAYER_HOME.md)
- [Meridian Instruments](world/MERIDIAN_INSTRUMENTS.md) · [Meridian staff](characters/MERIDIAN_STAFF.md)
- [Omiwa Regional Water Service](world/OMIWA_WATER_SERVICE.md) · [Utility staff](characters/UTILITY_STAFF.md) · [Palm Road Station 03](world/STATION_03.md)

## Equipment and engineering

- [HT-04 schematic and measurements](equipment/HT_04.md)
- [StationGuard SG-2](equipment/STATIONGUARD.md) · [Visual guide](SG2_VISUAL_GUIDE.md)
- [Validation cases](engineering/VALIDATION_CASES.md) · [Engineering references](engineering/REFERENCES.md)

## Shared systems

- [Learning on the job](systems/LEARNING_SYSTEM.md) · [Engineering library](library/INDEX.md)
- [Experimentation](systems/EXPERIMENTATION.md) · [Story time](systems/TIME_SYSTEM.md)

## Maintaining the plan

Keep chronology in the day, the investigation in the assignment and circuit details in the equipment brief. Link them at the point of use. Add new pages when there is material to write. Keep approved decisions separate from draft scenes and test results.
