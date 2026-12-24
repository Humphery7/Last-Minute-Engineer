/** Wires mission 1's rules to the 3D bench: meter readings, the repair, the rating check, the supervisor chat, the report and the review. */
import type { Bench } from "../scene3d/bench";
import type { SimBackend } from "../simulation/types";
import { DIAL } from "../content/equipment";
import { TP, FitPart, ratingCheck } from "../content/chapter1/mission1.circuit";
import { MISSION1_INK } from "../content/chapter1/mission1.ink";
import { GameState, Review, buildReview, newGame } from "../game/mission1";
import { readMeter, solveBoard } from "../game/meter";
import { Dialogue, Line } from "../story/dialogue";

export type Msg = Line | { speaker: "You"; text: string };
export interface MissionUi { changed(): void; openReview(): void; closeLaptop(): void; failed(): void; partClosed(): void }

export class MissionController {
  game: GameState = newGame(); chat: Msg[] = []; choices: string[] = []; review: Review | null = null;
  private measurementId = 0;
  private dial = 0; private red: TP | null = null; private black: TP | null = null; private reviewed = false; private d: Dialogue;
  constructor(private bench: Bench, private sim: SimBackend, private ui: MissionUi) {
    this.d = new Dialogue(MISSION1_INK, {}, level => { this.game.hints.push(level); ui.changed(); });
    const first = this.d.advance(); this.chat = first.lines; this.choices = first.choices;
  }
  onDial() { this.dial = (this.dial + 1) % DIAL.length; this.bench.setDial(this.dial); void this.refresh(); }
  onProbe(w: "red" | "black", id: TP | null) { if (w === "red") this.red = id; else this.black = id; void this.refresh(); }
  async refresh() {
    const b = this.bench, g = this.game;
    const id = ++this.measurementId;
    const { dial, red, black } = this;
    const { d1, fitted } = g;
    b.setDisplay("----", "", dial);
    const r = await readMeter(this.sim, dial, red, black, d1);
    // A probe, range or board change may have superseded this solve.
    if (id !== this.measurementId) return;
    b.setDisplay(r.text, r.unit, dial);
    if (dial && red && black && r.value !== null && Math.abs(r.value) < DIAL[dial].range) {
      const last = g.log[g.log.length - 1], e = { red, black, v: r.value, afterFit: !!fitted };
      if (!last || last.red !== e.red || last.black !== e.black || Math.abs(last.v - e.v) > 1e-6 || last.afterFit !== e.afterFit) g.log.push(e);
    }
    this.ui.changed();
  }
  private say(path: string) { this.d.goto(path); const o = this.d.advance(); this.chat = [...this.chat, ...o.lines]; this.choices = o.choices; this.ui.changed(); }
  choose(i: number) { const text = this.choices[i]; this.d.choose(i); const o = this.d.advance(); this.chat = [...this.chat, { speaker: "You", text }, ...o.lines]; this.choices = o.choices; this.ui.changed(); }
  ask() { this.say("hub"); }
  async fit(p: FitPart) {
    ++this.measurementId;
    this.bench.setDisplay("----", "", this.dial);
    const g = this.game, b = this.bench; g.d1 = p; g.fitted = p; this.ui.partClosed();
    const r = await solveBoard(this.sim, p), f = ratingCheck(p, r.vars);
    if (f.length) { g.stage = "failed"; g.failure = f[0].text; b.setD1(p, true); b.smoke(true); b.setLed(false); this.say("burnt_part"); this.ui.failed(); }
    else { b.setD1(p, false); b.setLed((r.nodeV["vout"] ?? 0) > 4.5); this.say(p === "link" ? "done_link" : "done_good"); }
    await this.refresh();
  }
  private showReview(diag: string) {
    if (this.reviewed) return; this.reviewed = true;
    const g = this.game, r = buildReview(g, diag); g.reputation += r.repDelta; if (g.stage !== "failed") g.stage = "reported";
    this.review = r; this.ui.openReview(); this.ui.changed();
  }
  showFailReview() { this.showReview(""); }
  submit(diag: string) { this.showReview(diag); }
  retry() {
    Object.assign(this.game, newGame(this.game.reputation)); this.reviewed = false; this.review = null; this.ui.closeLaptop();
    this.bench.setD1("open", false); this.bench.smoke(false); this.bench.setLed(false); void this.refresh();
  }
}
