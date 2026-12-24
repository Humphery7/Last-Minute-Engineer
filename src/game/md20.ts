import type { SimBackend } from "../simulation/types";

export const contacts = ["0", "mid", "supply"] as const;
export type Contact = typeof contacts[number] | null;
export type DcRange = 2 | 20 | 200;
export interface Md20Reading { text: string; volts: number | null }

// The review jig has two identical rows of pads wired to the same divider.
export async function measureJig(sim: SimBackend, supply: 5 | 12, range: DcRange,
  red: Contact, black: Contact): Promise<Md20Reading> {
  if (red === null || black === null) return { text: "LEAD", volts: null };
  const lines = [
    `Vref supply 0 DC ${supply}`,
    "Rupper supply mid 100k",
    "Rlower mid 0 100k",
  ];
  if (red !== black) lines.push(`Rmeter ${red} ${black} 10Meg`);
  const error = { text: "Err", volts: null };
  try {
    const result = await sim.solve({ lines });
    const volts = result.nodeV[red] - result.nodeV[black];
    if (result.error || !Number.isFinite(volts)) return error;
    // Quantize magnitude before testing overload. Never display a signed zero.
    const counts = Math.round(Math.abs(volts) * 20000 / range);
    if (counts >= 20000) return { text: "OL", volts: null };
    const sign = volts < 0 && counts ? "-" : "";
    return { text: sign + (counts * range / 20000).toFixed(range === 2 ? 4 : range === 20 ? 3 : 2), volts };
  } catch {
    return error;
  }
}
