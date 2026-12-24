import { PARTS, TP, D1State, FitPart } from "../content/chapter1/mission1.circuit";

export interface LogEntry { red: TP; black: TP; v: number; afterFit: boolean }
export interface GameState {
  d1: D1State; fitted: FitPart | null; log: LogEntry[]; hints: number[];
  stage: "work" | "failed" | "reported"; failure: string | null; reputation: number;
}
export interface Review { outcome: string; tone: "good" | "mixed" | "bad"; did: string[]; data: string[]; expected: string[]; repDelta: number }
export const newGame = (reputation = 50): GameState => ({ d1: "open", fitted: null, log: [], hints: [], stage: "work", failure: null, reputation });

export const DIAGNOSES = [
  { id: "d1", text: "Input protection diode D1 is open" },
  { id: "u1", text: "Regulator U1 has failed" },
  { id: "r3", text: "Load resistor R3 is shorted" },
  { id: "supply", text: "There is no 12 V supply at J1" },
];
const f2 = (v: number) => v.toFixed(2) + " V";

export function buildReview(g: GameState, diag: string): Review {
  const probed = new Map<TP, number>();
  g.log.filter(e => !e.afterFit && e.black === "TP4").forEach(e => probed.set(e.red, e.v));
  const verified = g.log.some(e => e.afterFit && e.red === "TP3" && e.black === "TP4" && Math.abs(e.v - 5) < 0.1);
  const systematic = (["TP1", "TP2", "TP3"] as TP[]).every(t => probed.has(t));
  const did: string[] = [];
  did.push(probed.size ? "You measured: " + [...probed].map(([t, v]) => `${t} = ${f2(v)}`).join(", ") + "." : "You took no readings against ground before fitting anything.");
  if (g.fitted) did.push(`You fitted: ${PARTS[g.fitted].name} at D1${g.stage === "failed" ? ", and it overheated." : "."}`);
  did.push(g.hints.length ? `You asked for ${g.hints.length} hint${g.hints.length > 1 ? "s" : ""}.` : "You solved it without asking for help.");
  did.push(`You reported the root cause as: ${DIAGNOSES.find(d => d.id === diag)?.text ?? "none"}.`);
  const data: string[] = [];
  if (probed.has("TP1")) data.push(Math.abs(probed.get("TP1")! - 12) < 0.5 ? "TP1 read about 12 V, so the supply and J1 are fine." : `TP1 read ${f2(probed.get("TP1")!)}, so the supply itself was suspect.`);
  if (probed.has("TP1") && probed.has("TP2")) data.push(`TP2 read ${f2(probed.get("TP2")!)} while TP1 read ${f2(probed.get("TP1")!)}: nearly all the voltage is lost across D1, which is the only part between them.`);
  else data.push("You never compared TP1 with TP2, so your readings did not isolate D1.");
  if (probed.has("TP3")) data.push(`TP3 read ${f2(probed.get("TP3")!)}, which follows from the dead input to the regulator.`);
  data.push("The load draws about 260 mA, and D1 carries all of it. Any replacement must be rated above that.");
  const expected = ["Confirm the supply first: TP1 to TP4.", "Bisect the power path: TP1, then TP2, then TP3.", "Choose the replacement by current rating, not by what is nearest.", "Verify under load: TP3 at 5.00 V and the LED on.", "Report the root cause, and any shortcut taken."];
  let outcome = "Resolved", tone: Review["tone"] = "good", repDelta = 10;
  if (g.stage === "failed") { outcome = "Failed: the replacement part overheated"; tone = "bad"; repDelta = -10; }
  else if (diag !== "d1") { outcome = "Repaired, but the report names the wrong root cause"; tone = "mixed"; repDelta = 3; }
  else if (g.fitted === "link") { outcome = "Working, with a concern: protection bypassed"; tone = "mixed"; repDelta = 3; }
  else if (!verified) { outcome = "Resolved, but you did not verify the 5 V output"; tone = "mixed"; repDelta = 6; }
  repDelta += systematic ? 5 : 0; repDelta -= 3 * g.hints.length;
  return { outcome, tone, did, data, expected, repDelta };
}
