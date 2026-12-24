# Meridian Instruments • StationGuard SG-2

**Visual development 01** / Last Minute Engineer / Palm Road Station 03

**Approved visual direction.** The Meridian identity and SG-2 concepts set the quality target for future modelling. Use the front panel as the primary reference and apply the assembly and installation corrections below. The [product brief](equipment/STATIONGUARD.md) governs instrument behaviour. The [station drawings](world/STATION_03.md) govern placement. Neither the screen examples nor the terminal artwork document the field incident.

![StationGuard SG-2 front panel](visuals/sg2/front.png)

## 01 / Meridian identity

![Meridian Instruments primary signature](visuals/sg2/meridian.svg)

The two peaks form an M. The shared valley links them, a small reference to the two pumps sharing one monitor. Use the [full signature](visuals/sg2/meridian.svg) on navy equipment panels and the [transparent symbol](visuals/sg2/symbol.svg) alone on board silk, small labels and notebook tabs. Use a single ink for etched or screen-printed marks. Keep a clear margin of at least one stroke width around the symbol.

| Colour | Design target | Use |
|---|---|---|
| Midnight navy | `#151E30` | Low-gloss faceplate and document headers |
| Signal teal | `#00C5BE` | Symbol, screen dividers and the ACK key |
| Warm grey | `#CDC6BC` | Textured moulded bezel |
| Slate | `#47566C` | Raised navigation keys |
| Cool white | `#F1F4F5` | Legends and primary readings |

Use a bold grotesque sans serif for the name, widely spaced smaller capitals for INSTRUMENTS and tabular numerals for measurements. The SVG uses live system text. Review font metrics before outlining for production. Reserve bright green, amber and red for status, always paired with a label or symbol. Teal identifies an action and never means a pump is safe.

## 02 / Face and handling

Use the first image as the master for Revision C proportions and key order. Work from the 192 × 144 × 125 mm envelope target in the product brief. Fit the face to the specified 4:3 ratio even if the photographed perspective differs. The cream rim catches light from the workshop window. Keep the bezel grain fine and the four screw recesses readable at arm's length. Put wear along projecting edges and key lips, away from legends.

- Separate the LCD glass, live content plane, five lenses, printed legends, six key caps, enclosure, mounting hardware and replaceable station ID. Keep the pivot and hit area of each control aligned with its visible surface.
- The example display uses nominal figures for composition. Rebuild its type, units, sample age and quality indicators as dynamic elements. Never bake readings, green glow or reflections into the base texture. Preserve explicit unavailable and stale states.
- The teal ACK key acknowledges one selected alarm after confirmation. It cannot reset equipment. The five lenses read PWR, FAULT, ALARM, REQ A and REQ B. The two request lenses indicate commands only.
- Check readability from a standing approach, at close inspection and at an oblique angle. With the display dark, the player should still be able to locate EVENTS and distinguish it from ACK.

## 03 / Service side

![SG-2 rear enclosure and removable terminals](visuals/sg2/rear.png)

[Rear elevation and terminal grouping](visuals/sg2/rear.svg) · The barcode and serial are illustrative. Add individual polarity and contact legends only after pin assignments are confirmed.

The rear view guides material, case depth, label placement and hand clearance. Use the following connector schedule when building selectable objects. Redraw all legends. Do not derive pin counts or wiring from the drawing.

| Block | Identity | Interaction |
|---|---|---|
| X1 | 24 V DC supply | Identify the auxiliary source and return |
| X2 | AI1–AI6 | Locate the source-level channel and trace both pumps' sensor groups |
| X3 | DI1 | Distinguish supply status from the actual supply input |
| X4 | K1, K2, K3 | Separate inhibit requests from the summary alarm used in the demonstration |
| X5 | RS-485 | Follow diagnostic data toward the gateway |

## 04 / Workshop inspection

![Unpowered SG-2 disassembly study](visuals/sg2/internal.png)

[Four-board layout](visuals/sg2/internal.svg) · The generated study shows a bright PWR lens on a disassembled unit, a second display and branded parts. In the model keep every lamp off during inspection, mount one LCD on H1, and replace component logos with fictional markings. Follow the interface sheet for terminal counts.

Kelechi uses a disconnected training sample. Build H1 behind the face, A1 beside the analogue terminals, C1 with its processor and serial interface, and P1 with the supply and relay drivers. Use consistent board IDs on silk and drawings. Check connector reach, board supports, service clearances and removal order in a mechanical study before detailing copper or cables. The artwork establishes visual density only.

## 05 / Palm Road

![StationGuard on the cabinet door](visuals/sg2/installed.png)

[Cabinet elevation](visuals/sg2/installed.svg) · Use the foreground for mounting detail only. Ignore the duplicate monitors and visible pump hall in the background. The site plan places one SG-2 in a separate electrical room.

Install the local unit on the closed door in the electrical room. From Sade's chair in operations, two walls obscure this face. Use that difference when framing the operator interview. A player at her workstation sees the utility display. A player visiting the electrical room with staff can compare it with this local panel.

## 06 / Three generations

![Revision A, B and C concept lineup](visuals/sg2/revisions.png)

[Revision comparison drawing](visuals/sg2/revisions.svg) · For A, use numbered channels on the display and physical identification tape on the case. The generated pump labels and “TAPE” screen heading are placeholders. Differences between the illustrated current readings have no diagnostic meaning.

| Build | Recognition cue | Story use |
|---|---|---|
| A · 2024 | Workshop metalwork, numbered channels, taped identification | Find the mapping that belongs to the engineering sample. |
| B · 2025 | More consistent finish and printed legends | Check a pilot assembly against its configuration sheet. |
| C · 2026 | Warm bezel, larger colour display, distinct ACK key | Verify channel names and event history against the build record. |

Exterior clues suggest a generation. The player still needs the serial, board revisions, firmware and configuration. Keep the removable training label separate from the Palm Road asset tag.

## Asset record

All five PNGs are original AI-generated design studies created with OpenAI image generation for this project. The front concept was generated from the written SG-2 brief. The other views use that front image as their visual reference. No third-party photography, logo or game texture was supplied. The emblem and signature SVGs interpret the front-panel mark. Four additional original SVG drawings provide the rear, assembly, installation and revision studies. The rear and revision PNGs supplement the original vector drawings. No font files are embedded. These files belong to planning and are outside the playable asset tree.
