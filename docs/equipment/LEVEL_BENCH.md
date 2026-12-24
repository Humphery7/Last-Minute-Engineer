# LT-101 • Level measurement bench

[Assignment 03](../chapters/chapter_1/assignments/03_LT101.md) · [Palm Road](../world/STATION_03.md)

**Proposed model** — These values support design checks. No playable instrument has been validated.

## From the water to the splitter

Use the ground reservoir TK-101, nominal depth 4 m and area 150 m². LT-201 belongs to the separate elevated tank. LT-101 maps 0–4 m to 4–20 mA. The splitter feeds separate PLC and SG-2 X2 AI1 inputs. Both depend on the same transmitter.

For the draft, assume a vented tank and gauge transmitter with zero at floor elevation. With water density 1000 kg/m³ and gravity 9.81 m/s², gauge pressure at 2 m is 19.62 kPa by [hydrostatic pressure](https://microsites.wika.com/upload/MS_TA_0313_en_co_56492.pdf#page=2). Changing density changes pressure at fixed height. Tuesday's current source bypasses this entire conversion and the splitter.

Height depends on a [reference elevation](https://ca.water.usgs.gov/data/waterdata/text/definition.html). The approved story places the outlet centreline 0.20 m above transmitter zero. At 2.00 m the old form should read 1.80 m. At 2.65 m it should read 2.45 m. Below the centreline retain the signed difference. Neither height alone establishes usable volume.

## From the training input to the screen

Use a fictional 150 Ω shunt with a 10 MΩ meter in parallel and an ideal high-impedance input. [TI's current input example](https://www.ti.com/lit/ds/symlink/lmp7312.pdf#page=22) illustrates shunt conversion. The chosen resistance and ADC are training assumptions.

- Predict current in mA as 4 + 4h for h in metres. Loaded voltage is I in amperes divided by (1/150 + 1/10000000) in siemens.
- For an ideal 12-bit converter use floor(4096 V / 3.3 V reference), limited to codes 0–4095. Estimate voltage at the bin centre. Firmware uses nominal depth in metres of (estimated volts − 0.6) / 0.6. Preserve raw code, timestamp and quality before rounding.
- Compare the correct range with a training copy mapping 4–20 mA to 0.20–3.80 m. Both give 2 m at midpoint. At 8 mA the copy gives 1.10 m instead of 1.00 m. Use endpoints and intermediate points in both directions.

| Source mA | Loaded V | Ideal code | Expected interpretation |
|---:|---:|---:|---|
| 0 | 0.000000 | 0 | Lost current, invalid |
| 4 | 0.599991 | 744 | 0 m |
| 8 | 1.199982 | 1489 | 1 m |
| 12 | 1.799973 | 2234 | 2 m |
| 14.6 | 2.189967 | 2718 | 2.65 m |
| 16 | 2.399964 | 2978 | 3 m |
| 20 | 2.999955 | 3723 | 4 m |
| 22 | 3.299951 | 4095 | Simulated overrange, last bin |

One bin spans about 1.34 mm. A tiny negative estimate at 4 mA is consistent with quantisation. Avoid declaring a fault from rounded depth. A last-bin reading cannot establish the exact overrange current. Keep stale values visibly dated. Define source, shunt, meter and reference tolerances, quality thresholds and sample expiry before scoring accuracy.

An isolated ngspice DC check agreed with the parallel resistance calculation within 1 µV at all eight points. Codes are calculated expectations. Supply compliance, protection, settling, sensor behaviour and installed equipment remain unverified.
