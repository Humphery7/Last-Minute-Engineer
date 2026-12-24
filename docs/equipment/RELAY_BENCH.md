# K3 • Relay turn-off study

[Assignment 04](../chapters/chapter_1/assignments/04_K3.md) · [SG-2 boundaries](STATIONGUARD.md)

**Proposed analytical cases only.** Use a separate training circuit. K3 switches a separately supplied indicator. K1 and K2 remain disabled. These examples establish no installed ratings, contact times or acceptance limits.

## What happens to the coil current?

Assume a 24 V ideal supply, a 600 Ω winding with constant 1.2 H inductance and an ideal low-side switch. After a long on-time the current is 40 mA. At turn-off the current continues through the winding and the clamp across it. The switch node rises above the supply. Compare two idealised constant clamp drops while current remains positive.

| Clamp | Voltage across switch | Time from 40 to 10 mA |
|---|---:|---:|
| Diode, 0.7 V | 24.7 V | 2.609 ms |
| Diode plus 12 V Zener, 12.7 V total | 36.7 V | 1.349 ms |

With positive clamp drop Vc, the decay follows L di/dt = −Ri − Vc. Time to a chosen positive current I is (L/R) ln[(R I₀ + Vc)/(R I + Vc)]. Stop the ideal decay at zero. The 10 mA mark is an arbitrary comparison point. It carries no information about the actual dropout threshold.

The initial magnetic energy is ½LI₀² = 0.96 mJ. At 10 mA, 0.06 mJ remains. The winding and clamp together dissipate 0.90 mJ over that interval. A forward Euler check with a 10 ns step matched both analytical times within 30 ns and both energy differences within 10 nJ. This checks the equations under the stated assumptions only.

## What the player still needs

[TE Connectivity's relay application note](https://www.te.com/en/products/relays-and-contactors/electromechanical-relays/intersection/relay-coil-suppression-dc-relays.html) explains how suppression affects release dynamics. For a build decision, obtain actual clamp curves and tolerances, maximum supply, switch rating, transient overshoot, pulse energy, repetition rate and thermal limits. Use measured contact data or a validated model covering armature motion and bounce.

Record channel skew, sample interval, threshold and sensor delay. Distinguish first contact opening from sustained opening over an agreed observation window. A connector voltage crossing cannot date visible extinction without optical evidence. Keep unresolved intervals visible in the report.
