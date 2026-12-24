/** A netlist is plain SPICE lines (without title, .op or .end). */
export interface Netlist { lines: string[] }
export interface SimResult {
  nodeV: Record<string, number>;
  vars: Record<string, number>; // every ngspice output, lower-case, e.g. "i(vin)"
  error?: string;
}
export interface SimBackend { solve(n: Netlist): Promise<SimResult> }
