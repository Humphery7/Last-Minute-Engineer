/** Chapter 1 prelude: title cards, camera shots, and the day-one scene (ink). The ink reads the variables player_name, school, project. */
import type { Shot } from "../schema";

export const introCards = (school: string): string[][] => [
  [school, "Six months after graduation.", "Sixty-three applications. Three replies. One interview."],
  ["Meridian Instruments", "Junior Test & Repair Engineer", "Three-month probation. Starts Monday."],
];

/** Named camera moves. The ink triggers them with a `# shot: name` tag. */
export const SHOTS: Record<string, Shot> = {
  door: { from: [1.2, 1.65, -2.95], to: [0.6, 1.65, -2.2], lookFrom: [0, 1.3, 0.6], lookTo: [-0.2, 1.25, 0.6], seconds: 9 },
  floor: { from: [-1.3, 1.65, -2.0], to: [-0.7, 1.62, -1.3], lookFrom: [0.4, 1.2, 0.5], lookTo: [0.0, 1.1, 0.45], seconds: 9 },
  bench: { from: [0.0, 1.55, -0.8], to: [0.0, 1.35, -0.35], lookFrom: [-0.1, 1.0, 0.45], lookTo: [0.1, 0.92, 0.45], seconds: 10 },
  bench_close: { from: [0.0, 1.3, -0.05], to: [0.03, 1.2, 0.0], lookFrom: [0.2, 0.93, 0.5], lookTo: [0.03, 0.9, 0.47], seconds: 9, fov: 0.9 },
};

export const PRELUDE_INK = `VAR player_name = ""
VAR school = ""
VAR project = ""

-> arrival

=== arrival ===
# speaker: Narrator
# shot: door
Monday, 07:52. Meridian Instruments, Unit 4, Foundry Road Industrial Estate.
You are {player_name}, a graduate of {school}, and today is the first day of the only job offer you received.
You were told to ask for Funmi Bello. You were not told what happens after that.
# speaker: Funmi Bello
# shot: floor
Welcome, {player_name}. You are early, which I like. I am Funmi Bello. I run test and repair here, which for the next three months means I run you.
We repair and calibrate instruments: multimeters, bench supplies, scopes, and the boards inside them. Customers send things back when they stop being trustworthy, and our job is to find out why.
{
- project == "motor":
    You built a motor speed controller for your final-year project. Good. Control skills are rare in this building. Do not get comfortable, though. Everyone starts on the bench.
- project == "radio":
    A hand-built FM receiver. Then you already know how quickly noise ruins a measurement. You will need that here.
- else:
    You installed a solar charge controller for a neighbour. Real equipment, and a real person depending on it. That counts for more than most project reports I read.
}
# speaker: Funmi Bello
# shot: bench
Come through. Kelechi will sort your kit out.
# speaker: Kelechi Obi
Anti-static strap, safety glasses, and one rule of mine. If a board smells burnt, you do not touch it until I say so.
* [Understood.]
    # speaker: Kelechi Obi
    Good. Most people nod and ignore me. Those are the ones who fit the wrong diode.
* [How often does it really go wrong?]
    # speaker: Kelechi Obi
    More often than anyone writes in a report.
- (after)
# speaker: Funmi Bello
# shot: bench_close
This is bench 3. It is yours. The mess is not.
A board came back this morning and nobody has opened it. I want a real diagnosis, a proper repair, and a report that tells the truth even when it is not flattering.
Open the laptop. Start with the brief. I will check in.
-> END
`;
