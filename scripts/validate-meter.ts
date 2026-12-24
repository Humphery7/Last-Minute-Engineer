import { measureJig } from "../src/game/md20";
import assert from "node:assert/strict";
import { MissionController } from "../src/app/MissionController";
import { readMeter } from "../src/game/meter";
import type { SimBackend, SimResult } from "../src/simulation/types";
import type { Bench } from "../src/scene3d/bench";

export async function validateMeter(sim: SimBackend) {
  for (const source of [5, 12] as const) {
    const full = await measureJig(sim, source, 20, "supply", "0");
    const reversed = await measureJig(sim, source, 200, "0", "supply");
    assert.equal(full.text, source.toFixed(3));
    assert.equal(reversed.text, (-source).toFixed(2));
    const mid = await measureJig(sim, source, 20, "mid", "0");
    // Divider Thevenin source is half supply with 50 kΩ in series.
    const expected = source / 2 * 10e6 / (10e6 + 50e3);
    assert.ok(mid.volts !== null && Math.abs(mid.volts - expected) < 1e-6);
    assert.equal(mid.text, expected.toFixed(3));
  }
  assert.equal((await measureJig(sim, 5, 2, "0", "0")).text, "0.0000");
  assert.equal((await measureJig(sim, 5, 2, "supply", "0")).text, "OL");
  assert.equal((await measureJig(sim, 5, 20, null, "0")).text, "LEAD");
  console.log("PASS MD-20: divider loading, polarity, DC ranges, overload and disconnected tip");

  for (const dial of [1, 2]) {
    const digits = dial === 1 ? 1 : 3;
    for (const [red, black, voltage] of [["TP1", "TP4", 12], ["TP4", "TP1", -12], ["TP4", "TP4", 0]] as const) {
      const r = await readMeter(sim, dial, red, black, "open");
      assert.equal(r.text, voltage.toFixed(digits));
      assert.equal(r.unit, "V");
      assert.ok(r.value !== null && Math.abs(r.value - voltage) < 1e-6);
    }
  }
  // Open D1 is 1 GΩ. Meter and 1 MΩ leakage form the lower divider leg.
  const loaded = await readMeter(sim, 2, "TP2", "TP4", "open");
  const lower = 1 / (1 / 1e6 + 1 / 1e7);
  assert.ok(loaded.value !== null && Math.abs(loaded.value - 12 * lower / (1e9 + lower)) < 1e-6);
  console.log("PASS meter: signed DC, equal potentials and 10 MΩ loading");

  const pending: Array<(result: SimResult) => void> = [];
  const backend: SimBackend = { solve: () => new Promise(resolve => pending.push(resolve)) };
  const noop = () => {};
  let display = "";
  const bench = {
    setDisplay(text: string) { display = text; },
    setDial: noop, setD1: noop, setLed: noop, smoke: noop,
  } as unknown as Bench;
  const ctl = new MissionController(bench, backend, {
    changed: noop, openReview: noop, closeLaptop: noop, failed: noop, partClosed: noop,
  });
  const settle = () => new Promise<void>(resolve => setImmediate(resolve));
  const board = { nodeV: { vin: 12, vin2: 0.01, vout: 0, "0": 0 }, vars: {} };
  ctl.onDial();
  ctl.onProbe("black", "TP4");
  await settle();
  assert.equal(display, "LEAD");
  assert.equal(pending.length, 0);
  ctl.onProbe("red", "TP1");
  ctl.onProbe("red", "TP3");
  pending.pop()!(board);
  await settle();
  pending.shift()!(board);
  await settle();
  assert.equal(display, "0.0");
  assert.deepEqual(ctl.game.log, [{ red: "TP3", black: "TP4", v: 0, afterFit: false }]);

  ctl.onProbe("red", "TP1");
  ctl.onDial();
  pending.shift()!(board);
  await settle();
  assert.equal(display, "----");
  ctl.onProbe("black", null);
  pending.shift()!(board);
  await settle();
  assert.equal(display, "LEAD");
  assert.equal(ctl.game.log.length, 1);

  ctl.onProbe("black", "TP4");
  const fitting = ctl.fit("1N5819");
  pending.shift()!(board);
  await settle();
  assert.equal(ctl.game.log.length, 1);
  pending.shift()!(board);
  await settle();
  pending.shift()!(board);
  await fitting;
  assert.equal(display, "12.000");
  assert.equal(ctl.game.log.length, 2);
  assert.equal(ctl.game.log[1].afterFit, true);

  for (const result of [{ ...board, error: "failed" }, { nodeV: {}, vars: {} },
    { nodeV: { vin: Infinity, "0": 0 }, vars: {} }]) {
    const refresh = ctl.refresh();
    pending.shift()!(result);
    await refresh;
    assert.equal(display, "Err");
  }
  const over = ctl.refresh();
  pending.shift()!({ nodeV: { vin: 20, "0": 0 }, vars: {} });
  await over;
  assert.equal(display, "1");
  ctl.onDial();
  await settle();
  assert.equal(display, "");
  assert.equal(ctl.game.log.length, 2);
  assert.equal(pending.length, 0);
  console.log("PASS meter: probe, range and board races, invalid readings, overrange and OFF");
}
