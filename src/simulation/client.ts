import type { Netlist, SimBackend, SimResult } from "./types";
export class WorkerBackend implements SimBackend {
  private w = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
  private pending = new Map<number, (r: SimResult) => void>();
  private seq = 0;
  constructor() {
    this.w.onmessage = (ev: MessageEvent<{ id: number; result: SimResult }>) => {
      this.pending.get(ev.data.id)?.(ev.data.result);
      this.pending.delete(ev.data.id);
    };
  }
  solve(net: Netlist) {
    const id = ++this.seq;
    return new Promise<SimResult>(res => { this.pending.set(id, res); this.w.postMessage({ id, net }); });
  }
}
