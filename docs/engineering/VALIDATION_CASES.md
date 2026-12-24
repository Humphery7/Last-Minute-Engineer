# Engineering validation cases

[Chapter 1](../CHAPTER_1.md) · **Reference index · planning and verification are separate**

| Case | Comparison | Evidence status |
|---|---|---|
| [Induction load](../chapters/chapter_1/act_1/week_01/WORKSHOP_INDUCTION.md) | At 5 V with a nominal 100 Ω load, compare 20 and 60 mA limits. Account for meter loading. | Ideal steady-state calculations checked separately. Interactive supply pending. |
| [HT-04 fixture](../equipment/HT_04.md) | Compare open and healthy D1, both references and direct versus sequential probing. | In-memory DC comparison only. Fixture behaviour and release logic pending. |
| [Station hydraulics](../world/STATION_03.md) | Check energy balance, reservoir volumes and flow assumptions. | Preliminary calculations only. Pump curves and transient behaviour open. |
| [SG-2 receiver](../equipment/STATIONGUARD.md) | Compare live zero, midpoint, full scale and out-of-range behaviour. | Nominal scaling only. Circuit and firmware tests pending. |
| [Assignment 02](../chapters/chapter_1/assignments/02_BETWEEN_READINGS.md) | Specify input, loading, bandwidth, sampling and timing before comparing instruments. | In-memory transient and ideal sampling checks recorded in the [bench brief](../equipment/CAPTURE_BENCH.md). Instrument implementation and practical tolerances pending. |

Keep numerical assumptions in the linked specification. When tests exist, record the command, case, expected values, units, tolerances, actual results and limits. Include invalid inputs and unsupported modes. [Roadmap](../DEVELOPMENT_ROADMAP.md) · [References](REFERENCES.md)

## Proposed LT-101 receiver

[Eight DC cases](../equipment/LEVEL_BENCH.md) checked against the loaded shunt equation in an isolated solver run. Repeat as automated tests when implemented. Verify ADC bins, scaling, validity and sample age independently. Installed sensor accuracy remains outside this check.

## Proposed K3 decay checks

[Two ideal clamp cases](../equipment/RELAY_BENCH.md) have independent numerical and analytical comparisons. Future solver tests should check switch voltage, current continuity and energy balance. Validate mechanical contact timing separately.
