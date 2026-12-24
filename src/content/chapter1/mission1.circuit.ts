/** Chapter 1, mission 1: "Dead 5 V board". Pure data + circuit logic, no UI or 3D imports. */
export type TP = "TP1" | "TP2" | "TP3" | "TP4";
export type D1State = "open" | "1N5819" | "1N4148" | "1N5408" | "link";
export type FitPart = Exclude<D1State, "open">;

/** Test point -> circuit node. TP1 = 12 V in, TP2 = after D1, TP3 = 5 V out, TP4 = ground. */
export const TP_NODE: Record<TP, string> = { TP1: "vin", TP2: "vin2", TP3: "vout", TP4: "0" };
export const TP_LABEL: Record<TP, string> = { TP1: "TP1  VIN", TP2: "TP2  AFTER D1", TP3: "TP3  +5 V OUT", TP4: "TP4  GND" };

export interface PartInfo { name: string; blurb: string; ratingA: number | null; model?: string; wire?: boolean }
export const PARTS: Record<FitPart, PartInfo> = {
  "1N5819": { name: "1N5819 Schottky", blurb: "1 A, 40 V. Low forward drop.", ratingA: 1, model: ".model D1M D(Is=3e-6 N=1.1 Rs=0.04)" },
  "1N5408": { name: "1N5408 rectifier", blurb: "3 A, 1000 V. Bulky, about 0.8 V drop.", ratingA: 3, model: ".model D1M D(Is=3e-8 N=1.9 Rs=0.01)" },
  "1N4148": { name: "1N4148 signal diode", blurb: "0.2 A, 100 V. Small and cheap.", ratingA: 0.2, model: ".model D1M D(Is=2.5e-9 N=1.75 Rs=0.6)" },
  link: { name: "Wire link", blurb: "A piece of wire across the pads.", ratingA: null, wire: true },
};

export function netlist(d1: D1State, extra: string[] = []): string[] {
  const d: string[] = d1 === "open" ? ["Rd1open vin vin2 1G"] : PARTS[d1].wire ? ["Rlink vin vin2 0.01"] : ["D1 vin vin2 D1M", PARTS[d1].model!];
  return [
    "Vin vin 0 DC 12", ...d, "Rleak vin2 0 1Meg",
    "BREG vreg 0 V = V(vin2) > 7 ? 5 : (V(vin2) > 2 ? V(vin2) - 2 : 0)", // linear 5 V regulator, 2 V dropout
    "Vsense vreg vout 0", "BIN vin2 0 I = I(Vsense)",                    // a linear regulator draws its output current from its input
    "Rload vout 0 20", "Rled vout vled 330", "DLED vled 0 DLED", ".model DLED D(Is=1e-18 N=1.8 Rs=5)",
    ...extra,
  ];
}

export interface Failure { part: string; text: string }
/** Rating check layer: compare each part's stress with its rating. */
export function ratingCheck(d1: D1State, vars: Record<string, number>): Failure[] {
  if (d1 === "open") return [];
  const i = Math.abs(vars["i(vin)"] ?? 0), r = PARTS[d1].ratingA;
  return r !== null && i > r ? [{ part: "D1", text: `D1 carried ${(i * 1000).toFixed(0)} mA but is rated ${(r * 1000).toFixed(0)} mA` }] : [];
}
