# Monday 09:10 • Workshop induction

[Chapter 1](../../../../CHAPTER_1.md) · **Approved direction · training equipment and dialogue proposed**

**Agreed direction** — Kelechi leads a hands-on induction before the first assignment. The player handles equipment under supervision, can ask for demonstrations and can correct mistakes. The following scene, training equipment, settings and dialogue are proposals.

## 09:10 • Leave it as you found it

Ebi is holding two harnesses. The player can ask her to show where each one was connected, photograph the fixture as received or reach for a plug. If the player reaches first, Kelechi puts a finger on the label.

> Kelechi — “If you move that, will she be able to show me exactly what she saw?”
>
> Ebi — “This one passed on Friday. I tried it again after the third one went dark. Same thing.”

She tags the harnesses separately. Friday's passing result makes that harness worth investigating. It does not qualify it as a known-good reference today. The independently checked reference plugs stay in their own box.

Kelechi makes the fixture safe and leaves it on hold. He takes the player one bench over. The exercise uses a separate, protected low-voltage training kit. The customer's equipment stays on the inspection shelf.

## 09:12 • Whose bench is this?

Kelechi points out the bench power cut-off and how to call him if anything looks wrong. He demonstrates the output-off control separately. Switching off one channel does not establish that a board with another source is isolated. Today he supervises all powered work. The player can inspect labels, consult records and prepare the training kit. Mains equipment, panel work and unsupervised rework are outside the induction.

The player clears the dissipative work mat, checks the bench status and tests the fitted wrist strap at the station tester before handling a static-sensitive sample. Kelechi shows the designated common grounding point. If the strap fails, try the fit again or exchange it and retest. Keep the sample packaged until the station is ready. Explain that the strap protects sensitive parts from static discharge. It offers no protection against electric shock.

Musa has left two similar component packets on the mat. Match the training load's label to its job card and return the unused packet to its labelled bin. Keep any unmarked or damaged item separate for identification. Handle the sample board by its edges and return it to protective packaging.

If the player noticed the founders' photograph, the scarred corner is here. Ask about it while Kelechi puts the packets away.

> Kelechi — “We moved this table through that door in 2014. Bamidele said it would fit. I said it wouldn't.”
>
> Player — “Who was right?”
>
> Kelechi — “Depends whether you measure it before or after he got the saw.”

## 09:16 • A reading they can both trust

Kelechi lays out a manual-ranging digital multimeter, a pair of leads and a labelled, independently checked DC reference. The reference has a marked positive point, return and acceptable check interval. Let the player rotate the meter to inspect its input markings, check the leads for damage and examine the equipment status label. A damaged lead goes on hold for replacement.

> Kelechi — “You can watch me do the first one, or you can talk me through yours.”

The player seats black in COM and red in VΩ, selects DC voltage and measures across the reference. Both the 20 V and 200 V ranges accommodate the proposed 5 V reference. The player can compare the displayed resolution. A finer last digit does not establish better accuracy. Check the result against the documented interval. This is a functional check, not a calibration.

If they reverse the probe tips, keep the signed reading on screen. Kelechi rotates the reference card so the player can see both labels.

> Kelechi — “Leave your hands there. Which point did you tell the meter to call zero?”

Let the player swap the tips and compare. If the meter still fails the reference check with the correct setup, stop using it, record the discrepancy and obtain a checked replacement. Never accept a disconnected probe as evidence of zero volts.

## 09:21 • The supply says five. The meter says two.

Ebi needs the shared bench later. She asks the player to check whether the supply can run the workshop's small practice load. Kelechi shows them a single-channel bench supply with separate voltage and current controls, an output switch, preset and measured values, and constant-voltage (CV) and constant-current (CC) indicators.

With output disabled, the player connects the enclosed training load and places the meter across its test points. The kit card specifies a nominal 100 Ω, 1 W resistive load and a 5 V target. Kelechi checks the wiring and authorises the first run at a deliberately low 20 mA limit. On enabling the channel, the **preset** remains 5 V. The **actual output** and meter should both be near 2 V. The CC indicator is on.

> Ebi — “Which one do I write down?”

The player can inspect the preset, compare the two live readings, ask Kelechi about CC or switch off and inspect the load label. Let them predict the effect of changing the voltage setting while the current limit still governs. A beginner can ask Kelechi to sketch the path through the load. An experienced player can point directly to the current limit.

> Kelechi — “You set two limits. Which one did the load reach first?”

After disabling the output, check the kit card and wiring together. For this known training load only, Kelechi approves a second run with a 60 mA limit and the same 5 V setting. The player should now see CV, about 5 V and about 50 mA. Ask Ebi to read back the current. Why did it stop below 60 mA? Let the player keep the two captures side by side in the notebook.

| Ideal comparison for the writers | First run | Second run |
|---|---|---|
| Governing limit | 20 mA current limit | 5 V voltage setting |
| Voltage across 100 Ω | 0.020 A × 100 Ω = 2 V | 5 V |
| Load current | 20 mA | 5 V ÷ 100 Ω = 50 mA |
| Load dissipation | 0.04 W | 0.25 W |

These values are analytical expectations for a steady resistive load. The proposed 10 MΩ meter draws a further 0.5 µA at 5 V. Account for its loading, resistor tolerance, instrument limits and display resolution when specifying acceptance bands. The simulation must determine the readings. Do not transfer either current setting to the unknown fixture.

## Mistakes and recovery throughout the induction

| What the player does | What happens at the bench |
|---|---|
| Selects the 200 V range | Accept the reading if it meets the check criteria. Offer a closer look at what the 20 V range resolves. |
| Puts the red lead in the current jack for a voltage measurement | Kelechi stops the connection before contact. “That socket gives current a path through the meter. Where would that path go?” Trace the potential short, then correct the setup. |
| Tries to move load wiring with the output enabled | Pause the action. Kelechi points to the output status and checks the kit is safe to change before the player continues. |
| Wants to increase the limit on an unexplained low output | Ask what load is connected and what current it should draw. Only approve the second setting after checking the training kit. An unknown fault stays under investigation. |
| Writes down the preset as the measured voltage | Ebi asks the player to show her where the number came from. Keep both values with distinct labels and let them amend the note. |

These interventions prevent hazardous actions. There is no invented spark, fuse failure, damage or reputation deduction. An unsupported control must be identified as unavailable. A solver error invalidates the run and leaves the player free to retry.

## 09:28 • Give the bench back

The player disables the output, waits for Kelechi to confirm the kit is safe to disconnect, returns the load, rechecks the meter on the reference and leaves the bench ready for Ebi. A failed recheck flags earlier measurements for review and repeat. An experienced player can demonstrate the same competence without hearing every explanation.

> Ebi — “So if I come back and see two volts again?”
>
> Player — “Check what it's connected to. Then look at which light is on.”
>
> Kelechi — “Good. Now bring the meter. Leave those settings here.”

If the player is still working through a check, let the scene breathe. Funmi can deliver the assignment while the fixture remains on hold. The player needs a trustworthy setup before making a claim about it.

**Planning boundary** — The prototype has two DC voltage ranges and fixed plug positions. Movable plugs, reference checks, ESD equipment and supply regulation are proposed. The existing disconnected-probe display needs correction. The practice load is separate from the fixture's 12 V adapter.

**Writer references** — [ESD Association on workstation controls](https://www.esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf#page=5), [Fluke on checking a known voltage](https://assets.fluke.com/manuals/106_____umeng0000.pdf#page=7), [Fluke on current inputs](https://media.fluke.com/d6882a66-83b2-4309-9ea7-b10800c2b791_original%20file.pdf#page=27) and [Keysight on bench supply operation](https://www.keysight.com/blogs/en/tech/educ/2023/bench-power-supply). Confirm the chosen instruments' limits and workshop procedures before production.

[Monday](DAY_01.md) · [Continue to Assignment 01](../../assignments/01_HT04.md) · [Validation cases](../../../../engineering/VALIDATION_CASES.md)
