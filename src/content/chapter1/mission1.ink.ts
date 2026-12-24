/** Mission 1 supervisor chat (ink). Knots: start, hub, done_good, done_link, burnt_part. */
export const MISSION1_INK = `EXTERNAL hint_used(level)
-> start

=== function hint_used(level) ===
~ return 0

=== start ===
# speaker: Funmi Bello
The board is on your bench. It came back this morning: output dead, no smoke, no smell, nothing obvious.
The schematic and datasheets are on your laptop. Measure before you touch anything. Message me if you get stuck, but it costs you.
* [Understood, I'll start]
    # speaker: Funmi Bello
    Good. Work from the supply inwards.
    -> hub
* [What should I know about the board?]
    # speaker: Funmi Bello
    12 V comes in on J1. A diode guards against reverse polarity, a linear regulator makes the 5 V, and an LED shows it is alive. The load draws about 260 mA.
    -> hub

=== hub ===
# speaker: Funmi Bello
What do you need?
* [Hint: where do I start?]
    ~ hint_used(1)
    # speaker: Funmi Bello
    Follow the power. Is 12 V arriving at TP1? Then ask the same question at each test point in turn, always with the black probe on TP4.
    -> hub
* [Hint: 12 V in, nothing out]
    ~ hint_used(2)
    # speaker: Funmi Bello
    Then something between TP1 and TP3 is not passing power. Compare TP2 with TP1. What would a healthy diode drop?
    -> hub
+ [How do I measure safely?]
    # speaker: Funmi Bello
    Black probe on TP4, red probe on the point you want. Use the 20 V range for these voltages. Never leave a probe in the current jack when you measure volts.
    -> hub
+ [Back to the bench]
    -> DONE

=== done_good ===
# speaker: Funmi Bello
Output is back at 5 V and the LED is on. Good. Now write it up: what failed, how you proved it, and what you fitted.
-> hub

=== done_link ===
# speaker: Funmi Bello
It works, but you bridged out the reverse-polarity protection. That is a shortcut, not a repair. Say so in your report.
-> hub

=== burnt_part ===
# speaker: Funmi Bello
I can smell that from here. Compare the part's rating with the current this board draws. Reset the board and try again.
-> hub
`;
