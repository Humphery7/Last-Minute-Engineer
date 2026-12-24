# Assignment 02 • What happened between readings?

[Chapter 1](../../../CHAPTER_1.md) · **Approved assignment design · implementation pending**

[Tuesday at 09:20](../act_1/week_01/DAY_02.md#0920--what-goes-in-the-minutes) · [Previous assignment](01_HT04.md) · [Curriculum](../CURRICULUM.md)

**Approved direction** — Across several working days, the player investigates what a multimeter, oscilloscope and digital monitor can each detect when observing the same changing signal. Use a signal generator and an independent training circuit. Explore DC and time-varying signals, amplitude, frequency, period, triggering, timebase, RC charging and discharging, time constants, bandwidth, sampling and aliasing.

The player should be able to explain what might have escaped observation and recommend how Meridian could capture it. The Tuesday–Thursday experiments and evidence criteria are agreed. Validate instrument models before implementation. Keep the operator's account, the workshop lamp and the unexplained lead change separate. A bench result cannot establish what happened at Palm Road.

## Work order • Can field services take the recorder?

**Customer of the work** — Tara needs a booking recommendation by Thursday lunchtime. Funmi wants Chidi to reproduce the evidence for a possible customer demonstration. The utility has not confirmed Friday. The challenge is to document fast changes on a standalone training board without overstating what the equipment witnessed.

**Acceptance question** — During a continuous 200 ms trial, can the chosen setup establish whether B reached 2 V during a generated pulse, preserve the surrounding signal and distinguish that case from a quiet control? The trial contains either no pulse or one 5 ms pulse starting between 30 and 140 ms. Use both filter configurations across trials. A good plan must also establish whether the pulse reached A. Exact circuit values, assumptions and computed comparisons live in the [capture bench specification](../../../equipment/CAPTURE_BENCH.md).

## Investigation across shifts

| Shift | Player responsibility | Evidence to leave behind |
|---|---|---|
| [Tuesday](../act_1/week_01/DAY_02.md) | Establish a steady baseline. Capture a pulse in context. Compare the same node with three instruments. | Labelled raw trace, meter window, recorder times and a prediction for the next run. |
| [Wednesday](../act_1/week_01/DAY_03.md) | Change one component, then hold the circuit fixed and change when the recorder looks. Challenge a slow-looking sine trend. | Paired observations that separate filtering, point sampling and aliasing. |
| [Thursday](../act_1/week_01/DAY_04.md) | Hand the setup to Chidi. Check a single unexpected event and a quiet run against the independent source record. | A recommendation, supporting captures and explicit limits. |

## What the player can try

Start from the source, the meter or the allegedly empty event file. Let the player operate the instruments, ask for a demonstration or have Chidi reproduce a setup. A player who can already explain the basic controls can proceed directly to the comparison. The example settings in the bench brief are one workable route.

- **If the traces disagree**, confirm points, units, references and time windows before changing a component. Preserve a disputed capture for comparison.
- **If faster sampling does not recover the pulse**, compare A and B. A threshold outside the filtered signal's range will remain unreachable.
- **If the same pulse is always caught**, vary its arrival relative to the sampling clock. A lucky alignment can repeat indefinitely when the clocks are synchronised.
- **If the player lowers the threshold**, preserve the result as an exploratory run. The original question still concerns 2 V. A different threshold requires a new justification.
- **If no capture is available**, record the gap. Retrieve a full-window trace or repeat the trial. A flat trace and a waiting trigger are different observations.

## Review and consequences

Funmi checks the following claims against evidence. Allow alternative equipment choices and equivalent measurements. No required knob order or penalty for seeking help.

1. **Identity.** Can another person recover the source, probe points, time origin, filter selection, scales, sampling and meter window?
2. **Explanation.** Can the player show one change attenuated before measurement and one visible at B but missed by sampling? Can they challenge an apparent low frequency with a second observation?
3. **Repeatability.** Does a colleague capture the defined event and recognise the quiet control without knowing the answer in advance? Preserve failed attempts and any blind intervals.
4. **Decision.** Can Tara identify which equipment to keep or return, what the team can show and what remains unknown?

A full-window scope acquisition with sufficient resolution on both channels can justify releasing the borrowed recorder for this narrow demonstration. A recorder that misses a pulse cannot establish its absence. A documented gap can justify a different instrument or a narrower demonstration. Neither a hire nor a successful trace proves a field diagnosis.

**Friday follow-up** — The [customer presentation](../act_1/week_01/DAY_05.md) depends on verified equipment and utility availability. The detailed dialogue, scene length and customer response remain proposals. The bench comparison should earn a useful change in the team's procedure even if Friday is deferred.

[Validation plan](../../../engineering/VALIDATION_CASES.md) · [Story constraints](../CONTINUITY.md)
