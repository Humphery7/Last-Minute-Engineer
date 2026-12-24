import { Simulation } from "eecircuit-engine";
import type { Netlist, SimResult } from "./types";

const sim = new Simulation();
const ready = sim.start(); // loads ngspice (WebAssembly)
let queue: Promise<unknown> = Promise.resolve(); // ngspice runs one job at a time

async function run(net: Netlist): Promise<SimResult> {
  try {
    await ready;
    sim.setNetList("bench\n" + net.lines.join("\n") + "\n.op\n.end\n");
    const r = await sim.runSim();
    const nodeV: Record<string, number> = { "0": 0 }, vars: Record<string, number> = {};
    for (const d of r.data) {
      const v = (d.values as number[])[0], name = d.name.toLowerCase(); vars[name] = v;
      const m = /^v\((.+)\)$/.exec(name); if (m) nodeV[m[1]] = v;
    }
    return { nodeV, vars };
  } catch (err) { return { nodeV: {}, vars: {}, error: String(err) }; }
}
self.onmessage = (ev: MessageEvent<{ id: number; net: Netlist }>) => {
  queue = queue.then(async () => (self as unknown as Worker).postMessage({ id: ev.data.id, result: await run(ev.data.net) }));
};
