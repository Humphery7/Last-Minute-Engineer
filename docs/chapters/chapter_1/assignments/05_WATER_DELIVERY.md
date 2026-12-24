# Assignment 05 • Was water moving?

[Week 4 scenes](../act_2/week_04/OVERVIEW.md) · [Station design](../../../world/STATION_03.md) · [SG-2](../../../equipment/STATIONGUARD.md)

**Approved work order.** Advise Tara whether the supplied records establish delivery to TK-201 during the reported recovery. Return an annotated evidence timeline, a reproducible counterexample and a request for the most useful missing record. Keep training cases visibly separate from customer records.

## Start with the player's request

| Prior interest | First record to inspect | Remaining uncertainty |
|---|---|---|
| Operator account or display | Original caption, tag mapping, sample quality and time | Who observed the event and what drove the label? |
| Starter feedback | PLC contact history and input definition | Did the motor draw power or turn? |
| Motor load | Per-motor current channel and its acquisition limits | What were the other phases and real power? |
| Pressure or flow | PT-101 location, FT-101 history and meter quality | Which branch contributed and did water arrive at the tank? |
| Tank level | LT-201 sample times, resolution and withdrawal records | Could demand mask incoming water? |

Honour earlier requests and retain the actual response status. A player who spots the clock problem first can pursue it immediately. Compare sources only over a supported common interval. Preserve uncertain ordering if clock offsets, sample gaps or rounding can reverse it.

## Electrical and mechanical reference

Use the candidate Palm Road duty point as a design review. Let the player work backwards from the required water power or forwards from a balanced motor input. Reveal assumptions on the drawing. Removing a required assumption should remove its dependent estimate.

- At 50 Hz with four poles the field rotates at 120 × 50 / 4 = 1,500 rpm. A hypothetical 1,455 rpm shaft record gives 3% slip. Relative motion induces rotor current and permits motoring torque. This speed alone cannot supply a load estimate without motor data.
- At 90 m³/h and 36 m total head, water power is 1000 × 9.81 × (90/3600) × 36 = 8,829 W. At assumed pump and motor efficiencies of 75% and 91%, shaft demand is 11.772 kW and electrical input about 12.94 kW. The 15 kW shaft rating is capacity at rated conditions.
- With balanced sinusoidal supply, 400 V line-to-line and assumed power factor 0.84, the reference line current is 12,936 / (√3 × 400 × 0.84) ≈ 22.23 A. Changing the assumed power factor changes the estimate. SG-2 supplies one current scalar per motor. It cannot verify the balanced assumption or real power on its own.

Use the [DOE motor load guide](https://www.energy.gov/sites/prod/files/2014/04/f15/10097517.pdf#page=3) for measurement assumptions and the [pumping sourcebook](https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf) for the system operating point. A single discharge pressure reading is insufficient to reconstruct pump total head. Leave off-design flow open until curves and boundary conditions exist.

## A counterexample the player can build

Use a ten-minute interval, 120 m² constant tank area and initial level 2.25 m. Choose constant inflow at the tank and district withdrawal independently. Exclude other flows. Integrate the net volume and divide by area. These are prescribed boundary flows for a tank balance. They do not predict how a pump responds to a valve change.

| Inflow m³/h | Withdrawal m³/h | Volume entering | Final level |
|---:|---:|---:|---:|
| 90 | 45 | 15 m³ | 2.3125 m |
| 90 | 90 | 15 m³ | 2.2500 m |
| 0 | 0 | 0 m³ | 2.2500 m |
| 0 | 45 | 0 m³ | 2.1875 m |

The zero-demand case is a limiting comparison. Let the player find other equal-flow pairs. Reveal the unrounded level and recorded resolution separately. A held display sample belongs in a separate telemetry test. Do not silently turn missing data into a steady physical level.

## What earns a defensible handover

Accept a narrower finding when evidence warrants it. A valid common FT-101 record supports flow at the meter during its sampled interval. To infer receipt at TK-201, identify the transfer path and account for possible losses and storage. To identify A, seek independent branch evidence. To interpret the screen, trace its actual source and freshness. No single export has to answer every question.

The player should be able to show two physically distinct histories compatible with the same observation and explain which additional evidence would separate them. A request that merely repeats the same signal under a new label goes back to Chidi for review. No training result establishes the incident cause.
