# Checkpoint 1 • Opening through Week 5

[Roadmap](DEVELOPMENT_ROADMAP.md) · [Chapter index](CHAPTER_1.md) · [Decisions](chapters/chapter_1/DECISIONS.md)

**Content planning stops here.** Build and play through the opening and Days 1–25 before resuming detailed planning for Weeks 6–10. This includes Assignments 01–06 because Week 1 contains two assignments. Keep the existing later outline. Resolve specific design and engineering questions as each playable increment needs them.

## First build • Trust the meter

**Status — DC measurement integrity implemented and tested on the prototype board.** The meter shows LEAD for a missing connection, Err for invalid results and the selected manual range while powered. Only the latest setup can update the reading and evidence. Keep the existing board as a regression fixture.

- `npm run verify` passed. [Meter checks](../scripts/validate-meter.ts) compare ngspice results with expected voltages within 1 µV on this fixture, including the 10 MΩ input loading at TP2. Controlled delayed solves cover probe, range and component changes. Invalid and overrange values stay out of the log.
- Headless Chrome at 1200 × 800, using `?phase=bench` and mouse clicks, reported TP1 to TP4 at 12.0 V and 12.000 V, TP4 to itself at 0.000 V, and TP4 to TP1 at −12.000 V. Picking up a lead displayed LEAD. OFF blanked the display. The log contained the three distinct valid configurations. Checks observed display calls and log entries, without a visual review of LCD legibility.
- `npm run build` passed with a large bundle warning.

This increment addresses measurement integrity. The full Stage 0 gate still includes player movement, accessible bench controls and a responsive simulation.

## Bench 03 visual pass • Ready for review

Open `?phase=bench`. F enters the bench and returns to the previous walking viewpoint. H expands controls and the checklist. The layout, mat, fixtures, job sheet and instrument graphics are original procedural work in `src/scene3d`, using the approved [Meridian symbol](visuals/sg2/symbol.svg). The unpowered scope and supply are scenery. The original hands and regression circuit remain.

Chrome checks at 1200 × 800 and 1366 × 768 covered the dial, lead placement, signed voltage and the evidence log. A separate movement check verified position and orientation after entering and leaving the bench. Review visual quality and LCD readability with Ufuoma before expanding the room. No desktop performance target has been verified.

## Instrument quality benchmark

The prototype falls short on readable markings, control detail and believable hands. The [Meridian MD-20](equipment/MD_20.md) concept and 3D appearance are approved. Its standalone DC fixture now has connected leads and an active display. Integration into induction and HT-04 remains pending. Test on an ordinary laptop with integrated graphics.

## Proposed build order

Deliver each row in small playable changes. Show the first complete workshop interaction to Ufuoma before expanding the environment.

| Increment | What the player can do | Evidence to retain |
|---|---|---|
| Stage 0 bench | Reach the bench, place probes and reproduce a signed DC measurement | Browser interaction and comparison with known voltages |
| Day 1 workshop | Use the induction setup, investigate HT-04 and give Ebi a defensible handover | Supply behaviour, reference checks and release or hold decision |
| Opening through Day 1 | Begin at home, arrive at Meridian, meet the team and reach the workshop in context | Player identity, notebook and first shift consequences survive resuming |
| Rest of Week 1 | Investigate missed events with Chidi and deliver the appropriate Friday review | Repeatable captures and branches for attendance and equipment |
| Week 2 | Trace LT-101, visit Palm Road and reconcile the two reference heights | Separate receiver results, installed evidence and missing observations |
| Week 3 | Investigate K3 and hand the test to Ebi | Separate harness and driver decisions, verified evidence for contact timing |
| Week 4 | Review Omiwa's report and test competing explanations for a flat trend | Original customer evidence stays distinct from training runs |
| Week 5 | Reproduce both requests at 2.25 m and revise the shortened procedure | Independent repeat, evidence limitations and open customer questions |

## When to resume planning

Play from a fresh start through Friday of Week 5 in the browser. Check save and resume across weeks and replay consequential alternatives, including a held fixture, a deferred presentation and an unavailable record. Verify the [engineering cases](engineering/VALIDATION_CASES.md) used in play, record known limitations and review the playable checkpoint with Ufuoma. Keep the incident cause open. A passing build by itself does not complete the checkpoint.
