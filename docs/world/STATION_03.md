# Station 03 • The water behind the panel

**Approved setting for [Chapter 1](../chapters/chapter_1/act_1/week_01/DAY_01.md#1500--the-station-drawing).** Omiwa Regional Water Service, Palm Road Station 03, shift lead Sade Lawal and the station's functional design are agreed. Equipment ratings, settings and calculations are preliminary design values for the fictional station. Validate them against selected equipment and operating cases before simulation. The diagrams describe relationships for gameplay. They omit construction, protection coordination and commissioning detail. The field failure and its contributing factors remain unresolved.

## The customer and the people on shift

**Omiwa Regional Water Service** supplies several districts along a fictional corridor on the outskirts of Lagos, Nigeria. Its treatment works removes contaminants and disinfects water upstream. **Station 03, Palm Road**, transfers treated water from a covered ground reservoir to a covered elevated service tank on higher ground. Gravity feeds a neighbourhood of homes, a clinic and a market from that tank. The treatment works serves other districts too. Emeka cannot simply demand unlimited inflow.

**Sade Lawal**, shift lead, cares about how much time she has to arrange cover, verify a result or call maintenance. She once spent an afternoon chasing an alarm while a colleague had to eat lunch at the console. She wants Meridian to spend one shift beside her before moving another symbol on the screen. Emeka represents engineering at the utility. Sade can describe what a shift actually involves. Ask who was on duty before treating anyone as an eyewitness.

**What changes when pumping stops?** Water may still flow to customers while the elevated tank drains. A pump can also be energised without transferring the expected volume. This difference gives operations and engineering good reasons to ask different questions about the same minute.

## Drawing 01 • Where everyone stands

```text
                         PALM ROAD SITE • schematic plan
  ┌─────────────────────────────────────────────────────────────────┐
  │ Covered ground reservoir       Pump hall         Electrical room│
  │ TK-101  ── suction header ──►  P-101A / B         MCC, PLC, SG  │
  │                                    │                   ║       │
  │                               Meter chamber            ║       │
  │                                  FT-101         Enclosed yard  │
  │                                    │                   ║       │
  │ Gate and visitor log          Transfer main      Operations room│
  │                                    │            HMI, shift log │
  └────────────────────────────────────┼────────────────────────────┘
                                       ▼
                  Off site • elevated TK-201, then distribution
```

From her chair Sade sees the operator display and a wall clock. Two walls block her view of the StationGuard front panel. The pump hall is noisy and the rotating equipment is guarded. The elevated tank is off site. The drawing answers Ebi's question about sightlines without assuming which indicator the operator relied on. A visitor stays with station staff. Give the player drawings, observation points, recorded data and a training rig for experiments. Only utility personnel operate plant equipment.

## Drawing 02 • Water path and measurement points

```mermaid
flowchart LR
  W["Treatment works"] --> G["TK-101 ground storage"]
  G --> S["Flooded suction header"]
  S --> A["P-101A"] --> CA["Check valve A"] --> D["Discharge header"]
  S --> B["P-101B"] --> CB["Check valve B"] --> D
  D --> F["FT-101 flow meter"] --> T["TK-201 elevated tank"]
  T --> Z["Gravity supply to district"]
  G -.-> L["LT-101 source level"]
  D -.-> P["PT-101 pressure"]
  T -.-> H["LT-201 tank level"]
```

Solid arrows show the intended flow. Dotted lines identify measurements. Each pump branch also has isolation valves for maintenance, omitted for clarity. Check valves limit backflow through an idle pump. Both pumps share the source and transfer main. Swapping pumps cannot fix every loss of flow.

| Equipment | Candidate specification | What the player can learn |
|---|---|---|
| TK-101 | 600 m³ nominal, 150 m² plan area, 4 m water depth at nominal capacity | The treatment works replenishes it. Track its level independently of the elevated tank. |
| P-101A and B | Two fixed-speed centrifugal pumps, each designed for 90 m³/h at 36 m total head, one duty and one standby | One pump meets the reference duty. Alternating leads spreads use. Normal operation excludes parallel running. |
| Transfer main | Illustrative 1 km run, 150 mm internal diameter | At 90 m³/h velocity is about 1.41 m/s. Actual head depends on water levels, pipe condition and fittings. |
| TK-201 | 120 m² constant plan area, 4 m nominal depth, 480 m³ nominal storage | Water surface elevation supplies pressure. Usable storage depends on minimum service pressure and reserve constraints. |
| FT-101 and PT-101 | Common electromagnetic flow meter, 0–150 m³/h, and discharge gauge-pressure transmitter, 0–6 bar | Compare flow and pressure with the selected pump's state. A common meter cannot identify which pump ran by itself. |

**A design point, not a fixed flow.** At one reference level pair the difference between water surfaces is 22 m. Allow an illustrative 14 m for pipe and fitting losses at 90 m³/h. As a plausibility check, Darcy–Weisbach with an assumed Darcy factor 0.019 gives about 12.9 m along the straight pipe and leaves about 1.1 m for fittings. Confirm with actual geometry before simulating. For positive flow near this point a first approximation is Hsystem = Δz + 14(Q/90)², with Q in m³/h and head in metres. Obtain the operating point from the intersection with a validated pump curve. Do not manufacture a curve from one rated point. Check available suction head, pump limits, transient pressures and tank geometry before expanding the model.

## Drawing 03 • Electrical single-line concept

```mermaid
flowchart TD
  U["11 kV utility feeder"] --> X["11 kV / 400 V transformer"] --> I["LV incomer and protection"]
  I --> M["400 V three-phase 50 Hz motor control centre"]
  M --> A["Branch protection and starter A"] --> MA["Motor A"] --> PA["Pump A"]
  M --> B["Branch protection and starter B"] --> MB["Motor B"] --> PB["Pump B"]
  M --> C["Protected auxiliary supply"] --> PS["24 V DC supply"]
  PS --> PLC["Station controller and local I/O"]
  PS --> SG["StationGuard pilot"]
  PS --> H["Operator interface and gateway"]
```

- **M-101A/B** — Candidate 15 kW shaft-rated, four-pole induction motors. At 50 Hz, synchronous speed is 1,500 rpm. Loaded shaft speed depends on slip. Starting method and protection settings require a network and mechanical review.
- **Power balance** — At 0.025 m³/s and 36 m head, water receives about 8.83 kW. Assuming 75% pump and 91% motor efficiency gives 11.77 kW at the shaft and 12.94 kW electrical input. At 400 V line-to-line and an assumed power factor of 0.84, balanced line current is about 22.2 A. This is an example operating current. Never use it as a trip setting or guaranteed nameplate value.
- **Shared dependencies** — Both starters share the incoming supply. Several local devices share auxiliary power. The remote tank instrument has its own supply and telemetry. Record how each device keeps time and what survives an outage before trusting aligned plots. Generator, backup power and changeover arrangements remain open.
- **Physical boundary** — StationGuard receives conditioned signals from suitable transducers. No medium-voltage or motor feeder conductors enter the prototype. Motor protection, emergency stops and independent plant safeguards remain the utility's responsibility.

## Drawing 04 • Who knows what, and who acts?

The [approved SG-2 architecture](../equipment/STATIONGUARD.md) defines the internal assemblies and interface roles of the StationGuard block. Its workshop alarm contact and example register map are provisional.

```mermaid
flowchart LR
  TL["LT-201 remote tank"] --> RT["Remote telemetry unit"] -->|Level, age and quality| PLC["Utility PLC"]
  SL["LT-101 source level"] --> SPL["Isolated signal splitter"]
  SPL --> PLC
  SPL --> SG["Meridian StationGuard"]
  FL["Flow and discharge pressure"] --> PLC
  E["Supply monitor, motor current and temperature transducers"] --> SG
  SG -->|Dedicated inhibit request| PLC
  PLC -->|Run request| ST["Protected starter circuit"]
  SAFE["Independent plant interlocks"] --> ST
  ST -->|Auxiliary contact| PLC
  SG -->|Diagnostic registers| GW["Gateway"]
  GW --> HMI["Operator display"]
  PLC --> HMI
  SG --> L["Local display"]
```

**Utility controller.** The programmable logic controller (PLC) owns normal fill control, duty selection and start sequencing. With a valid level, it requests filling at or below 1.5 m in TK-201 and stops at or above 3.0 m. Between thresholds it retains the previous fill state. These example levels reference the tank floor. Confirm source availability, equipment readiness, minimum run and rest times, restart rules and independent limits before permitting operation. Loss of a trustworthy level calls for a defined degraded procedure. Never interpret missing data as an empty tank.

**StationGuard pilot.** Meridian supplies monitoring, local alarms, event records and a configurable request to inhibit a pump through the PLC. The request is separate from the diagnostic data link. For the first introduction use observation only. The authority, timing, fault response and reset rules of any live inhibit remain open for utility review. StationGuard cannot start a pump or bypass independent protection. The final pilot wiring and configuration at the time of the reported incident are unknown.

**Candidate instrument channels**

| Signal | Proposed path | Evidence and limitation |
|---|---|---|
| Source level | LT-101, 0–4 m, 4–20 mA via isolated splitter to PLC and StationGuard | A 150 Ω receiver gives 0.6–3.0 V. Check loop headroom, protection and ADC input limits before selecting parts. A valid 4 mA represents zero indicated depth. |
| Destination level | LT-201 to a remote telemetry unit and time-stamped link to PLC | A fresh message can contain an old sample. Retain sample time, receive time and quality. |
| Electrical conditions | Isolated supply monitor and per-motor current transducers, candidate 0–50 A steady operating range | Check bandwidth and clipping before interpreting a start. A steady-state channel may miss the event. |
| Motor temperature | Per-motor bearing sensor and conditioned transmitter | Sensor position and thermal lag matter. A bearing measurement cannot establish winding temperature. |
| Run request, starter feedback, flow | PLC event record, auxiliary contact and FT-101 | Command, contact position and delivered water answer three different questions. |
| StationGuard diagnostics | Candidate Modbus RTU over RS-485 to gateway, then operator display | Distinguish local status, returned register, cached value and screen label. The workshop demonstration lamp has a different path. |

**Operator's shift.** On handover Sade reads outstanding restrictions, checks data freshness, tank trends and which pump is available. During a fill she compares request, starter feedback, pressure, flow and level trend. She records exact indications and timestamps, acknowledges alarms under procedure and calls authorised staff when evidence conflicts. Acknowledging an alarm does not reset protection. At shift change she records unresolved discrepancies and who owns the next check.

## A calculation the player can use

A training snapshot shows TK-201 at 2.25 m. The normal fill request level is 1.50 m. The volume between those marks is 120 × 0.75 = 90 m³. If net withdrawal is steady at 45 m³/h and no inflow reaches the tank, it takes **two hours to reach the normal start level**. At 60 m³/h it takes 90 minutes. Neither time predicts the first dry tap. The snapshot is separate from the incident.

For a full normal cycle, the 1.5 m band holds 180 m³. At 45 m³/h demand and an illustrative constant 90 m³/h delivery, filling and drawing down each take four hours. If demand equals delivery the level stalls. Let the player test that prediction on a later rig. Track the two reservoirs separately and update flows with operating conditions.

## Evidence for the writing team

- [Lagos State's account of waterworks rehabilitation](https://lagosstate.gov.ng/news/all/view/69838ca988319a643b79bd8c) provides regional context for treatment works and pump replacement. Omiwa and Palm Road are invented.
- [Ontario drinking-water pumping and storage guidance](https://www.ontario.ca/document/design-guidelines-drinking-water-systems/pumping-facilities-and-treated-water-storage) informs pump layout, isolation, storage and maintenance access. [Instrumentation and control guidance](https://www.ontario.ca/document/design-guidelines-drinking-water-systems/instrumentation-control-and-distribution-systems) informs supervisory responsibilities. These are engineering references, not Nigerian regulatory requirements.
- [US Department of Energy pumping sourcebook](https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf) informs pump and system curves and energy balance. [WEG motor data](https://static.weg.net/medias/downloadcenter/h59/h8b/WEG_WMO_W22_IE4_super_premium_50103242_brochure_english_web.pdf) illustrate motor rating conventions.
- [NERC Distribution Code](https://nerc.gov.ng/wp-content/uploads/2018/07/Distribution%20Code_v02.pdf) provides local voltage context. The station topology and equipment sizes are design assumptions.
- [TI current-loop reference design](https://www.ti.com/lit/ug/tiduam6/tiduam6.pdf) and the [Modbus serial guide](https://modbus.org/docs/Modbus_over_serial_line_V1.pdf) inform candidate interfaces. The utility's actual configuration remains an open story question.
