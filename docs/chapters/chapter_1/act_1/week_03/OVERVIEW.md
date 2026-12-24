# Week 3 • When did the alarm clear?

[Chapter 1](../../../../CHAPTER_1.md) · [Last Friday](../week_02/REVIEW.md) · [SG-2 outputs](../../../../equipment/STATIONGUARD.md)

**Approved Week 3 direction and close of Act I.** [Assignment 04](../../assignments/04_K3.md) describes the approved interactions and review criteria. All tests use a workshop K3 alarm circuit. K1 and K2 stay disabled. No field event or installed configuration is inferred.

## Monday • Ebi brings the harness back

Ebi puts two acceptance sheets on the desk. Both say “alarm cleared”. One time comes from a software event. The other comes from a recorder on the lamp circuit. The second is later. The workshop wants to know whether the harness needs rework before the next demonstration.

> Ebi — “Before I undo twelve of these, show me where you think the time went.”

Let the player retrieve the original tester record. If the harness was held, the hold stands and Kelechi provides an independently checked training assembly. Even a released jumper only passed a continuity check. Bring Friday's outstanding operator questions to the morning meeting without inventing a reply.

The player draws two paths. One runs from the alarm decision through the driver and coil to the mechanical contact. The other runs from the separate lamp supply through that contact and harness to the indicator. Mark the actual recorder point. A voltage trace alone cannot establish when a person saw the lamp go dark.

## Tuesday • Give both records one clock

Chidi proposes filming the panel. Let the player compare the frame interval with the delay they want to resolve. They can keep the video for the operator demonstration while choosing a common timebase for the electrical comparison.

Use the training fixture to assert one alarm, acknowledge it while active, then remove its cause under a documented non-latching test configuration. Check for other active alarms. Separate acknowledgement, condition return, summary command and contact opening. Repeat from the same initial state.

Capture the driver command and sensed contact state together. Use the same command edge on repeat captures of coil current and lamp voltage. Retain trial variation and uncertainty. If the captures cannot distinguish a delay from sampling error, improve the measurement before proposing a component change.

## Wednesday • The current after switch-off

Kelechi hands over two approved training variants. One has a flyback diode. The other has a diode and Zener clamp. Before running them, mark where the coil current can circulate when the transistor switches off. Predict which variant gives the higher switch voltage and which lets the current decay sooner.

Compare traces with the same relay, starting current and supply. Inspect the switch rating and clamp pulse limits. A faster release can cost voltage margin. Keep both variants protected. [TE Connectivity's relay suppression guidance](https://www.te.com/en/products/relays-and-contactors/electromechanical-relays/intersection/relay-coil-suppression-dc-relays.html) explains the trade-off.

Do not derive contact opening from zero current or invent a fixed lag. Use measured contact records or a validated electromechanical model. If neither is available, restrict conclusions to the electrical response. Relay selection, timing requirements and component ratings remain open.

## Thursday • What would justify a change?

Dayo needs a recommendation for the next build. Give the player the demonstration requirement and its measurement points before asking them to judge a pass. Let Ebi repeat the proposed test from their notes.

- If the existing assembly meets the agreed limit with margin, keep it and correct ambiguous acceptance wording.
- If it misses the limit, locate the interval responsible. Recommend a clamp change only with supporting release, voltage and energy evidence. A promising comparison can justify another trial without authorising a build change.
- If the requirement only says “alarm cleared”, ask the owner to define the endpoint. Preserve the measurements and hold that decision.

## Friday • The question changes hands

At the review, Ebi runs the demonstration while the player watches. If the procedure confuses ACK with clearing, she acknowledges the active alarm and waits. Let the player repair the instruction and have her repeat it. If the panel remains held, use the labelled training fixture and keep the release decision separate.

Funmi places the Palm Road drawing beside the two acceptance sheets. She returns to the question from the pump hall.

> Funmi — “Suppose you had a perfect record of the command. How would you prove water moved?”

Let the player request evidence of starter feedback, electrical load, pressure or flow and explain what each would leave unknown. Carry their choice into the Act II field report review. Do not invent a missing record, a pump trip or an answer to the station mystery.
