# StationGuard SG-2 • Product architecture

**Status** — **Approved for game design.** Meridian's SG-2 is the dual-pump panel monitor at [Palm Road](../world/STATION_03.md). Its physical design direction, four assemblies, monitoring and alarm functions, interface roles, documentation set and A–C revision history are agreed.

**Still open** — Validate dimensions, component choices, electrical limits, timings and diagnostic register assignments before implementation. Workshop examples do not establish the installed configuration, authority to inhibit a pump or cause of the field incident. Detailed dialogue and sample records remain drafts.

## Why Meridian can sell it

Omiwa already has a controller that fills the elevated tank. Emeka wants a consistent record of electrical and equipment conditions across stations whose older panels differ. Sade wants to tell the next shift what she saw, how recent it was and whom to call. Meridian offers a retrofit monitor that can keep a local history even when the gateway is unavailable, provided the monitor remains powered and recording.

**One station, two pumps, one panel instrument.** A common unit makes it easy to compare A and B under the same supply conditions. One failed unit can also remove visibility of both pumps. Keep independent motor protection and the station controller outside it. Let Dayo defend the shared design and Sade ask what remains visible during service. This is a design trade-off for review, not an explanation of the incident.

## What the player sees

See the [SG-2 visual guide](../SG2_VISUAL_GUIDE.md) for the approved Meridian identity, product views and modelling corrections.

A charcoal metal case mounts through the electrical cabinet door with a pale grey bezel, recessed keys, replaceable station label and rear plug-in terminal blocks. Initial envelope target 192 × 144 × 125 mm, width × height × depth, excluding plugs and cable space. Check door swing, supports, heat, clearances and readability before settling dimensions. The station operator normally sees the utility screen elsewhere. Do not place this faceplate in the operations room.

```text
┌─────────────────────────────────────────────────────┐
│ MERIDIAN INSTRUMENTS            StationGuard SG-2   │
│ PALM ROAD 03                        [ MONITOR ]     │
│ ┌────────────────────────────────┐   ○ PWR          │
│ │ PUMP A      CURRENT     < A >  │   ○ DEVICE FAULT │
│ │ <sample>    <quality>   <age>  │   ○ ALARM        │
│ │ PUMP B      CURRENT     < A >  │   ○ REQ A        │
│ │ <sample>    <quality>   <age>  │   ○ REQ B        │
│ └────────────────────────────────┘                  │
│  [BACK]   [↑]   [↓]   [ENTER]    [EVENTS]   [ACK]  │
└─────────────────────────────────────────────────────┘
```

Placeholders describe the layout only. Every measurement, output state and displayed age needs a source. Text and symbols accompany colour. A power lamp indicates a monitored rail is present. It cannot certify that firmware is running. REQ A/B indicate local output commands. They cannot confirm relay contact closure, PLC acceptance or a stopped pump.

| Player action | Product response | What the player can investigate |
|---|---|---|
| Scroll from overview to A, B or shared inputs | Show current, bearing temperature, source level or supply monitor status with units and quality | Compare both pumps without treating zero current as proof of a particular cause. |
| Open channel detail | Show terminal tag, raw input, scaled value, range and sample age | Follow one signal back to the drawing and test the scaling. |
| Press EVENTS | Browse by occurrence, then open a record with its clock quality and build identity | Distinguish an old alarm from a live condition. |
| Select an alarm and press ACK | Preview the affected alarm, then confirm and record acknowledgement | The condition remains active while its cause persists. No reset, restart or clearing of history. |
| Open device information | Read unit serial, board revisions, firmware build, settings revision and mode | Check whether a report actually covers the unit on the desk. |

There is no pump start key. On loss of display power the face goes dark. Only a separately powered observer can report silence. A historical screen may show an explicitly labelled last valid value with its time. The live view must not substitute that value for a missing sample.

## Under the cover

Use a disconnected training unit with Kelechi for inspection. The following boards are a first mechanical and electrical partition. Field terminal IDs stay visible on the enclosure, schematic and test sheet.

```mermaid
flowchart LR
  X1["X1 • 24 V DC"] --> P["P1 • Input protection and conversion"]
  P --> CPU["C1 • Processor, clock and event storage"]
  P --> ISO["Isolated field supply"] --> AI["A1 • Six current receivers and ADC"]
  X2["X2 • Conditioned signals"] --> AI
  AI -->|Isolated digital samples| CPU
  X3["X3 • Supply status"] --> DI["Isolated digital input"] --> CPU
  CPU --> H["H1 • Display, keys and indicators"]
  CPU --> D["Drivers and relay coils"] --> X4["X4 • Requests and alarm contact"]
  CPU <-->|Isolated RS-485| X5["X5 • Diagnostic gateway"]
```

| Assembly | Function | A useful question at the bench |
|---|---|---|
| P1 power and outputs | Protected 24 V input, switched conversion to 5 V, 3.3 V logic rail, isolated field supply, supervised reset, relay drivers with coil suppression | When the display goes dark, which rail was actually measured? |
| A1 acquisition | Six protected 4–20 mA receivers, filtering, analogue-to-digital converter (ADC), isolated data link and a discrete supply-status input | Did the physical signal change, or only its interpretation? |
| C1 processor | Microcontroller, watchdog, timebase, nonvolatile settings and bounded event history, isolated serial interface | Which records survive a restart? What does the clock know? |
| H1 front panel | Display, switches, power indication and command/status indicators | How much can be checked with a lamp test alone? |

The schematic is functional. The isolation boundary around the analogue group does not imply channel-to-channel isolation. Confirm transmitter returns, common-mode limits, loop supplies, fault containment, surge behaviour, output contact ratings, heat and EMC before selecting parts. No physical test points or ratings are approved yet.

## Interface sheet • SG2-IF-01

| Connector | Proposed assignment | Limits on interpretation |
|---|---|---|
| X1 | Station 24 V DC auxiliary supply and return | Shared upstream power can affect several devices. |
| X2 AI1 | Isolated splitter output from LT-101, 0–4 m source reservoir | TK-201 is a different tank. Its telemetry belongs to the PLC. |
| X2 AI2 / AI3 | Pump A / B current transducers, candidate 0–50 A each | One scalar per motor cannot describe phase imbalance or an out-of-range start. |
| X2 AI4 / AI5 | A / B conditioned bearing temperature signals | Transmitter ranges and sensor locations need confirmation. |
| X2 AI6 | Spare, explicitly disabled until assigned | Unused channel creates no nuisance alarm. |
| X3 DI1 | External three-phase monitor's supply-status contact through a conditioned input | One contact cannot identify a bad phase or reconstruct a voltage waveform. |
| X4 K1 / K2 | Separate inhibit requests for A / B to utility PLC | Observation mode disables requests. Contact logic, power-loss response and live authority require review. |
| X4 K3 | Summary alarm contact for the workshop demonstration panel | A separate protected lamp supply feeds the remote indicator through this contact. It does not drive a pump. Confirm field use separately. |
| X5 | Isolated RS-485 to utility gateway, candidate Modbus RTU read-only diagnostics | Gateway, screen and field wiring have separate identities. No control writes in this draft. |

### One signal a player can follow

LT-101 → splitter → AI1 receiver → ADC → scaled level → local screen → gateway → operator display. The PLC also receives an independent splitter output. Both paths share a transmitter, so agreement alone cannot validate the physical level.

A nominal 150 Ω receiver turns 4, 12 and 20 mA into 0.600, 1.800 and 3.000 V. Under the proposed linear span the corresponding depths are 0, 2 and 4 m above the transmitter datum. A 3.3 V full-scale input would reach its limit at 22 mA before allowing margin for error. Evaluate a wider input range or attenuation and protection. Never silently clamp a fault to “tank full”. Distinguish a zero-depth live signal from a broken loop using the selected transmitter's documented behaviour.

**Diagnostic map excerpt.** Proposed function 04 input registers, zero-based offsets, one coherent snapshot. These are Meridian conventions, not standard Modbus meanings.

| Offset | Unsigned 16-bit value |
|---|---|
| 0 | Snapshot sequence, wraps after 65535 |
| 1 | AI1 measured current in µA |
| 2 | AI1 depth in mm when valid |
| 3 | AI1 quality code, 0 unavailable, 1 valid, 2 outside supported range, 3 stale |
| 4 | AI1 sample age in tenths of a second, 65535 means unknown |
| 5 | Command bits 0 and 1 for inhibit A and B, bit 2 for summary alarm |

Read the block together. Suppress invalid numeric fields in the live view. A frozen gateway can repeat a frozen age. The receiving side must track time since the last confirmed source update independently. Define sequence wrap, restart identity, timeout and stale thresholds before implementing the interface.

## Firmware and event evidence

1. **Startup.** Display startup state, check configuration and storage, capture reset information where available and mark samples unavailable until acquired. Never infer healthy operation from an empty event list.
2. **Acquire and qualify.** Preserve raw readings, engineering units, validity and acquisition time. Reject unsupported ranges. Mark a disabled channel separately. Do not transform missing input into a process measurement.
3. **Evaluate.** For a training alarm, apply the specified threshold, persistence and separate clearing condition. Track an input fault independently. Losing an input cannot prove a previously active alarm has cleared.
4. **Announce.** Record assertion, acknowledgement and return to normal separately. Retain unacknowledged history. Any latching and reset policy requires explicit review. The bench summary lamp follows the active alarm for the demonstration. Neither ACK nor plugging in a cable grants permission to run.
5. **Report.** Capture sequence, boot identifier, local tick, wall-clock validity, channel, event type, raw and scaled values, quality and settings revision. Link each session to unit serial, hardware and firmware. Mark gaps and overwritten records. An abrupt outage can prevent a final write. Never fill that gap with an invented event.

**Workshop configuration** — Monitoring and alarm demonstration only. Do not infer the field unit's mode from this setup. No live inhibit behaviour may be assumed until the utility and Meridian agree a cause-and-effect matrix covering loss of power, invalid inputs, startup, manual modes, acknowledgement, reset and recovery.

## The documents people actually use

| Draft document | Owner and playable purpose |
|---|---|
| SG2-DS-01 • Product data sheet | Dayo identifies nominal power, channel capacities, enclosure and unsupported uses. Leave accuracy, environmental ratings and certification unclaimed. |
| SG2-OP-01 • Operator card | Sade reviews the distinction between local alarm, acknowledged alarm, output request and actual equipment status. |
| SG2-IF-01 • Interface sheet | Chidi matches terminal IDs to scaled registers and flags missing installation details. |
| SG2-SCH-01 • Functional schematic | Kelechi traces the protected supply, measurement and indication paths on a training unit. |
| SG2-SV-01 • Service record | Capture identity, symptom, configuration and evidence before any change. Record authorisation, change, repeat results, remaining limitations and reviewer. |
| SG2-TR-01 • Comparison report | Funmi checks whether two builds saw equivalent inputs, initial conditions and loads before Tara uses the result. |

### Product revision history

| Period | What the player finds | Question left open |
|---|---|---|
| 2024 • Engineering sample A | An early build with numbered channels and a handwritten mapping tucked inside the case file | Which drawings still apply? |
| 2025 • Pilot batch B | Assembly travellers and separate utility configuration sheets. An operator asks for plain-language pump labels. | Which configuration was installed at each site? |
| 2026 • Review build C | Local channel names, quality indication and an expanded event viewer. A spare case still wears an older label. | Which build and settings did Friday's report actually test? |

A later revision is not automatically better. Keep a separate identity for the training rig, the Friday test sample and each field unit. No revision, observation or documentation discrepancy establishes the cause of the stoppage.

## Engineering references

- The [Precision Digital PD9000 manual](https://www.predig.com/sites/default/files/documents/LIM9000_PDK.pdf) illustrates industrial panel instruments combining multiple analogue channels, displays, serial data and alarm outputs. The SG-2 is an original fictional design.
- [TI's industrial input reference design](https://www.ti.com/tool/TIDA-00119) illustrates input protection, selectable ranges and isolated conversion interfaces. Its test results and ratings do not transfer to Meridian.
- [Modbus application protocol, function 04](https://www.modbus.org/docs/Modbus_Application_Protocol_V1_1a.pdf#page=16) informs the read-only register framing.
- [Rockwell Automation's operator interface manual](https://literature.rockwellautomation.com/idc/groups/literature/documents/um/9324-um001_-en-d.pdf#page=798) illustrates separate acknowledgement and latched-alarm reset actions. The exact utility policy is open.
