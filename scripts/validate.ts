import { validateMeter } from "./validate-meter";
import { Simulation } from "eecircuit-engine";
import { netlist, ratingCheck, D1State } from "../src/content/chapter1/mission1.circuit";

import { MISSION1_INK } from "../src/content/chapter1/mission1.ink";
import { PRELUDE_INK, SHOTS } from "../src/content/chapter1/prelude";
import { Dialogue } from "../src/story/dialogue";
const sim = new Simulation(); await sim.start();
async function solve(lines: string[]) {
  sim.setNetList("t\n" + lines.join("\n") + "\n.op\n.end\n");
  const r = await sim.runSim(); const v: Record<string, number> = {};
  for (const d of r.data) v[d.name] = (d.values as number[])[0];
  return v;
}
const run = (d1: D1State) => solve(netlist(d1));
await validateMeter({
  async solve({ lines }) {
    const vars = await solve(lines);
    const nodeV: Record<string, number> = { "0": 0 };
    for (const [name, v] of Object.entries(vars)) {
      const match = /^v\((.+)\)$/.exec(name);
      if (match) nodeV[match[1]] = v;
    }
    return { nodeV, vars };
  },
});
let bad = 0;
const check = (name: string, ok: boolean, info: string) => { console.log(ok ? "PASS" : "FAIL", name, info); if (!ok) bad++; };
const f = await run("open");
check("fault: input present", Math.abs(f["v(vin)"] - 12) < 0.01, `vin=${f["v(vin)"].toFixed(3)}`);
check("fault: TP2 dead", Math.abs(f["v(vin2)"]) < 0.5, `vin2=${f["v(vin2)"].toFixed(3)}`);
check("fault: output dead", Math.abs(f["v(vout)"]) < 0.05, `vout=${f["v(vout)"].toFixed(3)}`);
for (const p of ["1N5819", "1N5408", "link", "1N4148"] as D1State[]) {
  const v = await run(p), fails = ratingCheck(p, v);
  check(`${p}: output 5 V`, Math.abs(v["v(vout)"] - 5) < 0.05, `vout=${v["v(vout)"].toFixed(3)} vin2=${v["v(vin2)"].toFixed(3)} I=${(Math.abs(v["i(vin)"]) * 1000).toFixed(0)}mA`);
  check(`${p}: rating`, (p === "1N4148") === (fails.length > 0), fails[0]?.text ?? "within ratings");
}
try { new Dialogue(MISSION1_INK); check("mission 1 chat compiles", true, "ink"); } catch (e) { check("mission 1 chat compiles", false, String(e)); }
// walk the whole prelude with every project background and both choices: no dead ends, every shot exists
for (const project of ["motor", "radio", "solar"]) for (const pick of [0, 1]) {
  try {
    const d = new Dialogue(PRELUDE_INK, { player_name: "Test", school: "Northgate Institute of Technology", project }); let n = 0; const shots = new Set<string>();
    for (let guard = 0; guard < 80 && !d.ended; guard++) { const l = d.next(); if (l) { n++; l.tags.filter(t => t.startsWith("shot:")).forEach(t => shots.add(t.slice(5).trim())); } else d.choose(pick); }
    const missing = [...shots].filter(x => !SHOTS[x]);
    check(`prelude (${project}, choice ${pick})`, d.ended && n > 10 && missing.length === 0, `${n} lines, shots: ${[...shots].join(",")}${missing.length ? " MISSING " + missing : ""}`);
  } catch (e) { check(`prelude (${project}, choice ${pick})`, false, String(e)); }
}
console.log(bad ? `\n${bad} check(s) failed` : "\nMission 1 is solvable and consistent."); process.exit(bad ? 1 : 0);
