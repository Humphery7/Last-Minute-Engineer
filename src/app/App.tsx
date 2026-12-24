/** Composition root: creates the 3D scene and the simulator, owns the current phase (title → creation → cards → prelude → bench), and hands each phase to its screen. No game rules live here. */
import { useCallback, useEffect, useRef, useState } from "react";
import { Bench } from "../scene3d/bench";
import { WorkerBackend } from "../simulation/client";
import { SCHOOLS } from "../content/world";
import { introCards, PRELUDE_INK, SHOTS } from "../content/chapter1/prelude";
import { PlayerProfile, loadProfile, saveProfile } from "../game/profile";
import { Dialogue } from "../story/dialogue";
import { MissionController } from "./MissionController";
import type { Phase } from "./phases";
import TitleScreen from "../ui/screens/TitleScreen";
import CharacterCreation from "../ui/screens/CharacterCreation";
import TitleCards from "../ui/screens/TitleCards";
import Prelude from "../ui/screens/Prelude";
import Hud from "../ui/hud/Hud";
import { PartModal, FailModal } from "../ui/hud/Modals";
import Laptop, { Tab } from "../ui/laptop/Laptop";

export default function App() {
  const ref = useRef<HTMLCanvasElement>(null), benchRef = useRef<Bench | null>(null), ctl = useRef<MissionController | null>(null), phaseRef = useRef<Phase>("title");
  const [, setTick] = useState(0), bump = useCallback(() => setTick(t => t + 1), []);
  const [phase, setPhaseState] = useState<Phase>("title"), setPhase = (p: Phase) => { phaseRef.current = p; setPhaseState(p); };
  const [profile, setProfile] = useState<PlayerProfile | null>(null), saved = useRef<PlayerProfile | null>(loadProfile()), [prelude, setPrelude] = useState<Dialogue | null>(null);
  const [fps, setFps] = useState(0), [hint, setHint] = useState(""), [state, setState] = useState("hands free"), [low, setLow] = useState(false), [err, setErr] = useState(""), [controls, setControls] = useState(false);
  const [laptop, setLaptop] = useState(false), [tab, setTab] = useState<Tab>("Mail"), [opened, setOpened] = useState(false), [partOpen, setPartOpen] = useState(false), [failOpen, setFailOpen] = useState(false);

  useEffect(() => {
    const onErr = (e: ErrorEvent | PromiseRejectionEvent) => setErr("Error: " + String("message" in e ? e.message : e.reason));
    addEventListener("error", onErr); addEventListener("unhandledrejection", onErr);
    const onKey = (e: KeyboardEvent) => {
      if (phaseRef.current !== "bench") return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.code === "KeyH" && !e.repeat && tag !== "TEXTAREA" && tag !== "INPUT") setControls(p => !p);
      if (e.code === "Tab") { e.preventDefault(); if (!e.repeat) setLaptop(o => { if (!o) setOpened(true); return !o; }); }
      if (e.code === "Escape") setLaptop(false);
    };
    addEventListener("keydown", onKey);
    const sim = new WorkerBackend();
    const bench: Bench = new Bench(ref.current!, {
      onHint: setHint, onError: setErr, onPart: () => setPartOpen(true),
      onDial: () => ctl.current?.onDial(), onProbe: (w, id) => ctl.current?.onProbe(w, id),
    });
    benchRef.current = bench;
    ctl.current = new MissionController(bench, sim, { changed: bump, failed: () => setFailOpen(true), partClosed: () => setPartOpen(false), closeLaptop: () => setLaptop(false), openReview: () => { setFailOpen(false); setTab("Report"); setLaptop(true); } });
    const dev = new URLSearchParams(location.search).get("phase");
    if (dev === "bench") { setProfile({ name: "Test Engineer", schoolId: "northgate", projectId: "motor" }); bench.setMode("walk"); setPhase("bench"); } else bench.setOrbit(true);
    (window as unknown as Record<string, unknown>).__bench = bench; (window as unknown as Record<string, unknown>).__ctl = ctl.current;
    const t = setInterval(() => { setFps(Math.round(bench.engine.getFps())); setLow(bench.lowQuality); setState([bench.holding ? `holding ${bench.holding} probe` : "", bench.meterHeld ? "multimeter in hand" : ""].filter(Boolean).join(" · ") || "hands free"); }, 300);
    return () => { clearInterval(t); removeEventListener("keydown", onKey); removeEventListener("error", onErr); bench.engine.dispose(); };
  }, [bump]);
  useEffect(() => { if (benchRef.current) benchRef.current.paused = laptop || partOpen || failOpen; }, [laptop, partOpen, failOpen]);

  // ---- phase transitions ----
  const begin = (p: PlayerProfile) => { saveProfile(p); saved.current = p; setProfile(p); setPhase("cards"); };
  const startPrelude = () => {
    const p = profile!, school = SCHOOLS.find(s => s.id === p.schoolId)?.label ?? "";
    setPrelude(new Dialogue(PRELUDE_INK, { player_name: p.name, school, project: p.projectId }));
    benchRef.current!.setOrbit(false); benchRef.current!.setCinematic(true); benchRef.current!.showPeople(true); setPhase("prelude");
  };
  const toBench = () => { const b = benchRef.current!; b.showPeople(false); b.setOrbit(false); b.setCinematic(false); b.setMode("walk"); setPhase("bench"); };
  const playShot = useCallback((s: Parameters<Bench["playShot"]>[0]) => benchRef.current!.playShot(s), []);
  const continueSaved = () => { setProfile(saved.current); toBench(); };

  const c = ctl.current, g = c?.game, L = g?.log ?? [];
  const steps = g ? [
    { done: opened, text: "Press Tab: read the brief on your laptop" },
    { done: L.some(e => e.red === "TP1" && !e.afterFit), text: "Set the meter to 20 V. Measure TP1 against TP4" },
    { done: L.some(e => e.red === "TP2" && !e.afterFit) && L.some(e => e.red === "TP3" && !e.afterFit), text: "Find where the power stops (TP2, TP3)" },
    { done: !!g.fitted && g.stage !== "failed", text: "Click D1 and replace the faulty part" },
    { done: L.some(e => e.afterFit && e.red === "TP3" && Math.abs(e.v - 5) < 0.1), text: "Verify 5 V at TP3 and LED1 lit" },
    { done: g.stage === "reported", text: "File your report (Tab, then Report)" },
  ] : [];

  return (
    <div style={{ position: "relative", height: "100%" }}>
      <canvas ref={ref} style={{ width: "100%", height: "100%", display: "block", outline: "none" }} />
      {phase === "title" && <TitleScreen savedName={saved.current?.name ?? null} onNew={() => setPhase("creation")} onContinue={continueSaved} />}
      {phase === "creation" && <CharacterCreation onBegin={begin} onBack={() => setPhase("title")} />}
      {phase === "cards" && profile && <TitleCards cards={introCards(SCHOOLS.find(s => s.id === profile.schoolId)?.label ?? "")} onDone={startPrelude} />}
      {phase === "prelude" && prelude && <Prelude dialogue={prelude} shots={SHOTS} playShot={playShot} onDone={toBench} />}
      {phase === "bench" && c && g && (
        <>
          <Hud fps={fps} low={low} state={state} reputation={g.reputation} hint={hint} err={err} steps={steps} title="WO-0001 · Dead 5 V board" showControls={controls} hidden={laptop} />
          {laptop && <Laptop tab={tab} setTab={setTab} onClose={() => setLaptop(false)} game={g} chat={c.chat} choices={c.choices} onChoice={i => c.choose(i)} onAsk={() => c.ask()} playerName={profile?.name ?? ""} review={c.review} onSubmit={d => c.submit(d)} onRetry={() => c.retry()} />}
          {partOpen && <PartModal onFit={p => void c.fit(p)} onCancel={() => setPartOpen(false)} />}
          {failOpen && <FailModal reason={g.failure} onReview={() => c.showFailReview()} />}
        </>
      )}
    </div>
  );
}
