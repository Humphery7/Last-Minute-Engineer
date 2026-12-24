import type { SimBackend, SimResult } from "../simulation/types";
import { DIAL } from "../content/equipment";
import { D1State, TP, TP_NODE, netlist } from "../content/chapter1/mission1.circuit";
export interface Reading { text: string; unit: string; value: number | null }

export async function solveBoard(sim: SimBackend, d1: D1State): Promise<SimResult> { return sim.solve({ lines: netlist(d1) }); }

export async function readMeter(sim: SimBackend, dial: number, red: TP | null, black: TP | null, d1: D1State): Promise<Reading> {
  const range = DIAL[dial].range;
  if (!range) return { text: "", unit: "", value: null };
  if (!red || !black) return { text: range === 20 ? "0.000" : "00.0", unit: "V", value: null };
  const a = TP_NODE[red], b = TP_NODE[black];
  const r = await sim.solve({ lines: netlist(d1, a === b ? [] : [`Rmeter ${a} ${b} 10Meg`]) }); // the meter loads the circuit with 10 Mohm
  if (r.error) return { text: "Err", unit: "", value: null };
  const v = r.nodeV[a] - r.nodeV[b];
  if (Math.abs(v) >= range) return { text: "1", unit: "V", value: v }; // over-range
  return { text: v.toFixed(range === 20 ? 3 : 1), unit: "V", value: v };
}
