# Assignment 06 • Can someone repeat this test?

[Week 5](../act_2/week_05/OVERVIEW.md) · [Palm Road control boundary](../../../world/STATION_03.md) · [Previous water balance](05_WATER_DELIVERY.md)

**Approved work order.** Give Chidi a short, repeatable demonstration of fill-request behaviour and tell Tara what still requires a longer run. Keep the utility PLC, the workshop model and the SG-2 distinct. The player cannot issue plant commands or edit live settings.

## The shortest useful comparison

Use valid, fresh TK-201 levels referenced to the tank floor. At or below 1.50 m the model requests filling. At or above 3.00 m it drops the request. Between them it retains the preceding state. This is hysteresis. The [MathWorks relay reference](https://www.mathworks.com/help/simulink/slref/relay.html) describes the general mechanism. Palm Road's drawing defines the polarity and inclusive thresholds here.

| Ordered training inputs in metres | Expected request after each sample | What this tests |
|---|---|---|
| 1.50 → 1.51 → 2.25 → 2.99 → 3.00 | On → on → on → on → off | Lower boundary sets the request and upper boundary clears it |
| 3.00 → 2.99 → 2.25 → 1.51 → 1.50 | Off → off → off → off → on | Same interior readings can preserve the opposite state |
| 2.25 alone, prior state unavailable | Cannot infer from supplied evidence | A cropped record cannot establish the starting state |

These input replays exercise decision logic only. Unknown history is a limit on the observer's inference. The actual controller's power-up behaviour requires separate evidence. A recorded prior state is useful only if the intervening history supports continuity.

## Close the loop on the training model

Start one run at 1.50 m and one at 3.00 m. Use TK-201 area 120 m², constant withdrawal 45 m³/h and a simplified actuator delivering 90 m³/h when requested and zero otherwise. For this exercise assume immediate response and continuous fresh feedback. Advance simulated time to each crossing and apply the new state before continuing.

- After two hours both runs reach 2.25 m. The first has received 180 m³ and lost 90 m³. The second has lost 90 m³ without inflow. Their requests differ.
- After four hours they reach opposite thresholds and switch. Each returns to its initial level and request after eight hours.
- At 2.25 m on the filling run, change withdrawal to 105 m³/h for ten minutes. The level falls by 0.02083 m while the request remains active. This artificial disturbance tests the proposed direction arrow. It is no estimate of customer demand.
- Let the player vary withdrawal and predict the next crossing. At equal inflow and withdrawal the level stays fixed. Report no crossing under those assumptions instead of dividing by zero.

Keep actual pump curves, start permissives, duty selection, independent protection, delays and restart policy outside this simplified actuator. Never present the example cycle as a plant operating recommendation.

## Evidence for sign-off

Require model and procedure identity, starting condition, ordered inputs, sample times and quality, observed request transitions and a second person's repeat. Separate observed values from expectations. A valid partial result can support the short demonstration while the longer process check remains outstanding.

If a packet arrives with an old sample, record both timestamps, quality and the applicable freshness criterion. If no criterion was supplied, request it. Do not infer a safe action, convert missing data to zero or treat receipt alone as evidence of a new measurement.
