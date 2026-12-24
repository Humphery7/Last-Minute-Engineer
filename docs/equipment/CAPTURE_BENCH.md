# Measurement bench • Pulse and sampling study

[Chapter 1](../CHAPTER_1.md) · [Assignment 02](../chapters/chapter_1/assignments/02_BETWEEN_READINGS.md) · **Approved training design · instrument implementation pending**

This shared bench specification covers the signal generator, two-channel digital oscilloscope, integrating DC bench meter and borrowed digital recorder. It is independent of the HT-04 and SG-2. None of these sample rates or thresholds is a Palm Road fact.

## What the player handles

| Instrument | Controls and visible state | A recoverable mistake |
|---|---|---|
| Generator | Output enable, DC, pulse or sine, high and low levels, timing, load convention, single burst | A 50 Ω load convention with a high-impedance load can give unexpected levels. Check the actual source node. |
| Scope | CH1 and CH2 enable, probe factor, DC coupling, volts/division, position, seconds/division, source, edge, level, single, run/stop, cursors and record length | A trigger above the selected trace waits. Keep the previous trace visibly marked as old. |
| Bench meter | DC volts, range, integration window, reading time, hold | A held value can survive a change. Keep its age and HOLD visible. |
| Recorder | Input range, acquisition rate, sample phase in training mode, raw sample export and threshold events | A display refresh or repeated timestamp is insufficient evidence of a fresh conversion. |

Kelechi verifies the common reference on an independent low-voltage training board before energising. Model the generator return and ordinary earth-referenced scope probe grounds as common. Only the designated return accepts ground clips on this rig. Block unsafe connections, explain the potential short and preserve protective earthing. No plant connections or live cabinet work. See [Tektronix on ground references](https://www.tek.com/en/documents/application-note/three-facets-floating-measurement-solutions).

## Signal path

```text
ideal source ── 50 Ω ── A ── 10 kΩ ── B
                        │              ├── selected capacitor ── return
                        │              ├── CH2 10 MΩ ────────── return
                        │              ├── DC meter 10 MΩ ───── return
                        │              └── recorder 1 MΩ ────── return
                        └── CH1 10 MΩ ───────────────────────── return
```

A is the generator terminal after its source resistance. All three instrument comparisons use B. CH1 provides independent timing context at A. Keep loading identical when comparing runs. The initial model uses resistive instrument inputs, ideal capacitors and no parasitic inductance or probe capacitance. It cannot establish real edge fidelity. Change components with outputs disabled and the board confirmed safe by Kelechi.

## Repeatable pulse case

Use the generator's high-impedance convention. A SPICE PULSE source goes from 1 to 3 V after 32 ms, rises in 10 µs, stays high 5 ms, falls in 10 µs and repeats every 100 ms. That's a nominal 2 V excursion at 10 Hz. Actual levels at A depend on load. The 2 V comparison threshold at B belongs only to the training recorder.

**Starting scope view.** Try 10 ms/division over ten divisions, DC coupled, CH1 rising through 2 V with pre-trigger context. Zoom out to see successive rising edges and in to compare the two channels. Check actual sample rate after every timebase change. A proposed 100 kSa/s per channel resolves the millisecond response. A 10 µs sample spacing is insufficient for a detailed measurement of a 10 µs edge. For the single-pulse trial use one continuous 200 ms record, at least 20,000 samples per channel at that rate, plus a known start marker. A trigger timeout alone is inconclusive.

**Bench meter.** For this example integrate B uniformly over 100–200 ms, then display the mean to 0.001 V. This is a specified averaging model, separate from Monday's handheld meter. Changing the window, phase or signal can change the answer. The indicated number has no claim to capture the peak.

**Recorder.** Sample B at 50 samples/s with ideal instantaneous point sampling, no extra filtering and a 2 V inclusive threshold. Retain the raw values. Log the first qualifying sample as detection time. Do not backdate it to the physical edge. A phase adjustment changes the first sample instant without changing the analogue circuit. The preview graph must distinguish points from interpolation.

## Reference values for the writers

Planning checks used the installed eecircuit-engine in memory. Reproduce with the paths above, 1 µF then 100 nF and the following source and transient settings. No code was added to the game.

```text
Vg src 0 PULSE(1 3 32m 10u 10u 5m 100m)
Rs src a 50
Rlead a b 10k
C b 0 1u
Rprobe1 a 0 10Meg
Rprobe2 b 0 10Meg
Rmeter b 0 10Meg
Rlog b 0 1Meg
.tran 5u 200m 0 5u
```

Add a title, substitute the selected capacitor and terminate with .end. Preserve adaptive time stamps. Interpolate for sample instants and integrate by elapsed time, never by counting solver rows.

| At B | 1 µF | 100 nF |
|---|---:|---:|
| Loaded time constant, approximately | 9.93 ms | 0.993 ms |
| First peak | 1.771 V | 2.951 V |
| Sample at 134 ms | 1.348 V | 2.699 V |
| Sample at 140 ms | 1.568 V | 1.085 V |
| Mean from 100 to 200 ms | 1.087 V | 1.087 V |
| Any sample ≥ 2 V at 100, 120, 140, 160, 180 ms? | No | No |
| Any sample ≥ 2 V at 114, 134, 154, 174, 194 ms? | No | Yes |

The resistance seen by C is (10 kΩ + (50 Ω ∥ 10 MΩ)) in parallel with the three loads at B. Multiply by C for the time constant. During a constant drive, the response approaches the new loaded equilibrium exponentially. After one time constant about 63% of the step is complete. The decay follows the same rule. The first-order corner 1/(2πRC) is about 16 Hz or 160 Hz. A pulse includes frequency components above its repetition rate. A 10 Hz repetition rate does not ensure its shape survives the slower filter.

For the fast circuit the first above-threshold interval is approximately 32.72–37.67 ms. A 20 ms sampling interval can miss it. For the slow circuit B never reaches 2 V, even if sampled faster. A quiet event list has different explanations in the two cases.

**Validation limits.** First-peak differences were below 0.01 mV when the maximum step was halved from 10 to 5 µs over 80 ms. Proposed numerical checks for this ideal netlist use ±1 mV for the table and ±0.02 ms for the crossing estimates. These numerical targets say nothing about real instrument accuracy. Component tolerances, quantisation, analogue bandwidth, clock error, input range, trigger dead time and failures require separate checks. Solver failure, clipping or incomplete acquisition must be visible and cannot become a zero trace.

## Single-pulse and quiet checks

For an independent planning check, extend the pulse period to 1 s so only one excursion occurs during 200 ms. Compare with a steady 1 V control. Interpolate the transient results at 100 kSa/s for both channels and at 50 samples/s for B, all starting at zero. These ideal observations omit analogue front-end errors.

Across delays of 30, 32, 34, 39 and 140 ms with each capacitor, channel A crossed 2 V in all ten active runs. B crossed only in the five 100 nF runs. Of those five, the slow recorder detected only the pulse beginning at 39 ms. Neither quiet run crossed on either channel. These deliberately chosen cases illustrate phase sensitivity. They do not estimate a detection probability.

## Alias comparison

Use a separate sine test on the training recorder. Compare a 42 Hz sine at 50 samples/s with an 8 Hz sine of opposite phase, equal offset and amplitude **at B**. Adjust source amplitude and phase for the actual filter response or use aligned analytical records for the comparison. For integer n, sin(2π × 42n/50) equals −sin(2π × 8n/50). The first 50 analytical sample pairs agreed within 4 × 10⁻¹⁴ in unit amplitude. This checks the identity only.

With the same 42 Hz analogue input, increase sampling to 200 samples/s and compare with the independently resolved scope trace. Discuss the trade-off between filtering before conversion and preserving short events. The simple RC stage alone is not a guaranteed anti-alias filter. Label unavailable rates or modes explicitly.

## Technical references

- [Keysight on generator load settings](https://helpfiles.keysight.com/Standalone_BenchVueSoftware_PW_HelpFiles/PWFGApp/Content/Configure%20Waveforms/Waveform%20Configuration/Output%20Load%20Termination.htm) and [Tektronix on oscilloscope controls](https://www.tek.com/en/blog/understanding-vertical-and-horizontal-settings-tbs2000-part-1-xyzs-series)
- [NI on meter aperture](https://www.ni.com/docs/en-US/bundle/ni-dmm/page/408x-aperture-time.html) and [OpenStax on RC response](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits)
- [Analog Devices on anti-aliasing](https://www.analog.com/en/resources/glossary/anti-aliasing.html)
