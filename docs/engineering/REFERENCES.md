# Engineering references

[Chapter 1](../CHAPTER_1.md) · **Research background · check assumptions before use**

- [OpenStax, University Physics Volume 2, §10.3](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules) grounds the signed voltage comparisons on the first bench. A voltage balance can narrow the search without establishing the physical failure mechanism.
- [Åström and Murray, Feedback Systems, second edition](https://www.cds.caltech.edu/~murray/FBS/Second_Edition.html) informs the later link between the water process, measurements, decisions and actuators. Begin with observable behaviour before introducing a mathematical model.
- [Texas Instruments, current-loop reference design](https://www.ti.com/lit/ug/tiduam6/tiduam6.pdf) illustrates the relationship between wiring, supply headroom and receiver load if we choose a current-loop sensor. [Analog Devices on ADC inputs](https://www.analog.com/en/resources/analog-dialogue/articles/wideband-adc-design-considerations-2.html) gives an example of why sampling hardware can affect the analogue signal.
- [Schneider Electric on motor starting and transformer sizing](https://www.se.com/us/en/faqs/FA102209/) gives one way to connect a motor to its supply network. Its examples must not be treated as measurements at our fictional station.
- [Modbus serial guide](https://modbus.org/docs/Modbus_over_serial_line_V1.pdf) provides examples of frame checking and response timeouts if serial communications are selected. How to present old data to an operator is a separate product decision.
- [IEC 62381:2024 public overview](https://webstore.iec.ch/en/publication/67572) distinguishes factory, integration and site testing. Define what the witness can actually accept before writing the ending. A factory demonstration alone cannot settle every question about an installation.

These references inform the proposal. No equipment selection, field procedure, numerical acceptance limit or standards compliance is implied.

## Sources kept beside their application

[Workshop procedures](../chapters/chapter_1/act_1/week_01/WORKSHOP_INDUCTION.md) · [HT-04](../equipment/HT_04.md) · [Pumping station](../world/STATION_03.md) · [SG-2 interfaces](../equipment/STATIONGUARD.md)
