import {
  Engine, Scene, UniversalCamera, Vector3, Color3, Color4, HemisphericLight, SpotLight, ShadowGenerator, MeshBuilder, TransformNode,
  Mesh, Quaternion, Matrix, ImageProcessingConfiguration, ReflectionProbe, RenderTargetTexture, StandardMaterial,
} from "@babylonjs/core";
import type { TP, D1State } from "../content/chapter1/mission1.circuit";
import { TOP, Meta, Which, pbr } from "./kit";
import { buildWorkshop } from "./room";
import { buildBoard, Board } from "./props/psu-board";
import { buildMeter, MeterRig } from "./props/multimeter";
import { buildProbe, ProbeRig } from "./props/probe";
import { Hand } from "./props/hand";
import { loadPerson, Person } from "./props/person";
import { CAST } from "../content/world";
import type { Shot } from "../content/schema";

export interface BenchEvents { onProbe(which: Which, id: TP | null): void; onPart(id: "D1"): void; onDial(): void; onHint(t: string): void; onError(t: string): void }
type Phase = "idle" | "reach" | "hold" | "place" | "putdown" | "release" | "retract";
type MPhase = "bench" | "reach" | "lift" | "held" | "lower" | "release" | "retract";
interface Rig extends ProbeRig { which: Which; lead: Mesh; tp: TP | null; tilt: number }
const HOLD_TILT = -0.7, LIE_TILT = -1.42, X = Vector3.Right();
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);

export class Bench {
  engine: Engine; scene: Scene; camera: UniversalCamera; shadows!: ShadowGenerator;
  mode: "bench" | "walk" = "walk";
  holding: Which | null = null; paused = false; cinematic = false; orbit = false;
  people: Record<string, Person> = {}; private peopleVisible = false;
  private shot: { s: Shot; t: number; done: () => void } | null = null; private clock = 0; private attached = true;
  private phase: Phase = "idle"; private mphase: MPhase = "bench"; private meterT = 0; private wait = 0;
  private keys = new Set<string>(); private lowQ = false; private baseScale = 1;
  private board!: Board; private meter!: MeterRig; private rigs = {} as Record<Which, Rig>;
  private handR!: Hand; private handL!: Hand; private restR!: TransformNode; private restL!: TransformNode; private heldNode!: TransformNode;
  private target = new Vector3(); private placeId: TP | null = null; private ring!: Mesh;
  private benchPos = new Vector3(-0.2, TOP + 0.046, 0.42); private benchQuat = Quaternion.RotationAxis(X, -0.28);
  private envMeshes: Mesh[] = [];
  get meterHeld() { return this.mphase === "held" || this.mphase === "lift" || this.mphase === "reach"; }
  get lowQuality() { return this.lowQ; }

  constructor(private canvas: HTMLCanvasElement, private ev: BenchEvents) {
    const engine = (this.engine = new Engine(canvas, true, { stencil: true }));
    this.baseScale = 1 / Math.min(window.devicePixelRatio || 1, 1.5); engine.setHardwareScalingLevel(this.baseScale);
    canvas.addEventListener("webglcontextlost", () => ev.onError("GPU context lost. Try pressing L (low quality) or reload."));
    const scene = (this.scene = new Scene(engine));
    scene.clearColor = new Color4(0.05, 0.055, 0.065, 1);
    scene.imageProcessingConfiguration.toneMappingEnabled = true; scene.imageProcessingConfiguration.toneMappingType = ImageProcessingConfiguration.TONEMAPPING_ACES;
    scene.imageProcessingConfiguration.contrast = 1.15;
    const cam = (this.camera = new UniversalCamera("cam", new Vector3(0, 1.6, -1.1), scene));
    cam.minZ = 0.02; cam.fov = 1.0; cam.angularSensibility = 2500; cam.inertia = 0.6; cam.keysUp = []; cam.keysDown = []; cam.keysLeft = []; cam.keysRight = [];
    cam.attachControl(canvas, true);

    const room = buildWorkshop(scene); this.shadows = room.shadows; this.envMeshes = room.envMeshes;
    this.board = buildBoard(scene, this.shadows);
    this.meter = buildMeter(scene, this.shadows); this.meter.root.position.copyFrom(this.benchPos); this.meter.root.rotationQuaternion = this.benchQuat.clone(); this.meter.setDisplay("", "", 0);
    (["red", "black"] as Which[]).forEach((w, i) => {
      const p = buildProbe(scene, this.shadows, w), lead = MeshBuilder.CreateTube("lead-" + w, { path: Array.from({ length: 28 }, (_, j) => new Vector3(j * 0.01, 0, 0)), radius: 0.0023, updatable: true }, scene);
      lead.material = pbr(scene, "ld" + w, w === "red" ? "#a01c22" : "#101012", 0, 0.55); lead.isPickable = false; lead.alwaysSelectAsActiveMesh = true; this.shadows.addShadowCaster(lead);
      p.node.rotationQuaternion = Quaternion.RotationAxis(X, LIE_TILT); p.node.position.set(-0.13 + i * 0.045, TOP + 0.004, 0.27);
      this.rigs[w] = { ...p, which: w, lead, tp: null, tilt: LIE_TILT };
    });
    this.restR = new TransformNode("restR", scene); this.restR.parent = cam; this.restR.position.set(0.22, -0.27, 0.5);
    this.restL = new TransformNode("restL", scene); this.restL.parent = cam; this.restL.position.set(-0.22, -0.27, 0.5);
    this.heldNode = new TransformNode("held", scene); this.heldNode.parent = cam; this.heldNode.position.set(0, -0.07, 0.42);
    this.heldNode.rotationQuaternion = Quaternion.RotationQuaternionFromAxis(Vector3.Right(), new Vector3(0, 0.19, -0.98).normalize(), new Vector3(0, 0.98, 0.19).normalize());
    this.handR = new Hand(scene, 1, "handR"); this.handL = new Hand(scene, -1, "handL"); this.handR.attach(this.restR); this.handL.attach(this.restL);
    for (const h of [this.handR, this.handL]) h.root.getChildMeshes().forEach(m => this.shadows.addShadowCaster(m));
    this.ring = MeshBuilder.CreateTorus("ring", { diameter: 0.018, thickness: 0.0014, tessellation: 32 }, scene); this.ring.isVisible = false; this.ring.isPickable = false;
    const rm = new StandardMaterial("ringM", scene); rm.emissiveColor = new Color3(1, 0.85, 0.25); rm.disableLighting = true; this.ring.material = rm;

    scene.executeWhenReady(() => { // reflections of the room, so metal and glossy plastic look right
      const probe = new ReflectionProbe("env", 128, scene); probe.position.set(0, 1.3, 0.4);
      this.envMeshes.forEach(m => probe.renderList!.push(m)); probe.refreshRate = RenderTargetTexture.REFRESHRATE_RENDER_ONCE;
      // start sampling the probe only after its one-off render has finished, otherwise it reads the texture it is writing (feedback loop)
      const rtt = probe.cubeTexture as unknown as { _currentRefreshId: number };
      const o = scene.onAfterRenderObservable.add(() => { if (rtt._currentRefreshId !== -1) { scene.environmentTexture = probe.cubeTexture; scene.environmentIntensity = 0.9; scene.onAfterRenderObservable.remove(o); } });
    });
    void this.loadPeople();
    scene.onBeforeRenderObservable.add(() => this.frame());
    scene.onPointerDown = e => { if (e.button === 0) this.click(); };
    canvas.addEventListener("contextmenu", e => { e.preventDefault(); this.putDown(); });
    addEventListener("keydown", this.onKey); addEventListener("keyup", this.onKey); addEventListener("resize", () => engine.resize());
    this.setMode("walk");
    engine.runRenderLoop(() => { try { scene.render(); } catch (e) { ev.onError("Render error: " + String(e)); engine.stopRenderLoop(); } });
  }

  // ---------- scene ----------
  // ---------- input ----------
  private onKey = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (this.paused || this.cinematic || this.orbit || tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") { this.keys.clear(); return; }
    if (e.type === "keyup") this.keys.delete(e.code); else this.keys.add(e.code);
    if (e.code === "KeyZ") this.camera.fov = e.type === "keydown" ? 0.5 : 1.0;
    if (e.type !== "keydown" || e.repeat) return;
    if (e.code === "KeyL") this.setLowQuality(!this.lowQ);
    if (e.code === "KeyF") this.setMode(this.mode === "bench" ? "walk" : "bench");
    if (e.code === "Escape") this.putDown();
  };
  private walkView?: { position: Vector3; rotation: Vector3 };

  setMode(m: "bench" | "walk") {
    const c = this.camera;
    if (m === "bench" && this.mode === "walk") {
      this.walkView = { position: c.position.clone(), rotation: c.rotation.clone() };
    }
    this.mode = m;
    c.cameraRotation.setAll(0);
    c.fov = 1.0;
    if (m === "bench") {
      c.position.set(0, 1.30, -0.025);
      c.setTarget(new Vector3(0.035, 0.9, 0.435));
    } else if (this.walkView) {
      c.position.copyFrom(this.walkView.position);
      c.rotation.copyFrom(this.walkView.rotation);
      this.walkView = undefined;
    } else {
      c.position.set(0, 1.6, -1.1);
      c.setTarget(new Vector3(0, 1.288, 0.35));
    }
  }
  setLowQuality(on: boolean) {
    this.lowQ = on; this.engine.setHardwareScalingLevel(on ? Math.max(1.5, this.baseScale * 1.5) : this.baseScale); this.shadows.getShadowMap()!.refreshRate = on ? 0 : 1;
  }
  private async loadPeople() {
    for (const c of Object.values(CAST)) {
      if (!c.model || !c.stand) continue;
      try { const p = await loadPerson(this.scene, this.shadows, c.model, c.stand); p.root.setEnabled(this.peopleVisible); this.people[c.id] = p; }
      catch (e) { this.ev.onError(`Could not load ${c.name}: ${String(e)}`); }
    }
  }
  showPeople(on: boolean) { this.peopleVisible = on; Object.values(this.people).forEach(p => p.root.setEnabled(on)); }
  /** Play one camera move. Resolves when it ends. Hands are hidden and input is off while a cinematic is running. */
  playShot(s: Shot): Promise<void> { this.setCinematic(true); return new Promise(done => { this.shot = { s, t: 0, done }; }); }
  setCinematic(on: boolean) { this.cinematic = on; if (!on) { this.shot = null; this.camera.fov = 1.0; } this.syncCamera(); }
  /** Slow idle orbit around the workshop, used behind the title and character screens. */
  setOrbit(on: boolean) { this.orbit = on; this.syncCamera(); }
  private syncCamera() {
    const free = !this.cinematic && !this.orbit;
    if (free && !this.attached) this.camera.attachControl(this.canvas, true); else if (!free && this.attached) this.camera.detachControl();
    this.attached = free; this.handR.root.setEnabled(free); this.handL.root.setEnabled(free);
  }
  setD1(st: D1State, burnt = false) { this.board.setD1(st, burnt); }
  setLed(on: boolean) { this.board.setLed(on); }
  smoke(on: boolean) { this.board.smoke(on); }
  setDial(i: number) { this.meter.setDial(i); }
  setDisplay(text: string, unit: string, mode: number) { this.meter.setDisplay(text, unit, mode); }
  private pickAt() { const s = this.scene; return s.pick(s.pointerX, s.pointerY, m => m.isPickable && !(this.holding && (m.metadata as Meta | undefined)?.kind === "probe")); }

  private click() {
    if (this.paused || this.cinematic || this.orbit) return;
    const hit = this.pickAt(), meta = hit?.pickedMesh?.metadata as Meta | undefined;
    if (!meta) return;
    if (meta.kind === "part") { if (this.phase === "idle" || this.phase === "retract") this.ev.onPart(meta.id); return; }
    if (meta.kind === "dial") { this.ev.onDial(); return; }
    if (this.phase === "hold" && this.holding) {
      if (meta.kind === "tp") { this.placeId = meta.id; this.target.copyFrom(this.board.tpTip.get(meta.id)!); this.phase = "place"; }
      else if (meta.kind === "bench" && hit?.pickedPoint) { this.target.copyFrom(this.probeArea(hit.pickedPoint.x, TOP + 0.004, hit.pickedPoint.z)); this.phase = "putdown"; }
      return;
    }
    if ((this.phase === "idle" || this.phase === "retract") && meta.kind === "probe") { this.holding = meta.which; this.phase = "reach"; return; }
    if (meta.kind === "meter") { if (this.mphase === "bench") this.mphase = "reach"; else if (this.mphase === "held") this.mphase = "lower"; }
  }
  /** Esc / right-click: put the probe in your hand down, otherwise put the multimeter down. */
  putDown() {
    if (this.phase === "hold" && this.holding) { const t = this.rigs[this.holding].node.position; this.target.copyFrom(this.probeArea(t.x, TOP + 0.004, t.z)); this.phase = "putdown"; }
    else if (this.mphase === "held") this.mphase = "lower";
  }

  // ---------- per frame ----------
  private frame() {
    const dt = Math.min(this.engine.getDeltaTime() / 1000, 0.05), cam = this.camera, k = this.keys;
    this.clock += dt; if (this.peopleVisible) for (const p of Object.values(this.people)) p.update(this.clock); const free = !this.cinematic && !this.orbit; if (this.paused || !free) k.clear();
    const sp = (k.has("ShiftLeft") ? 2.6 : 1.5) * dt, f = cam.getDirection(Vector3.Forward()); f.y = 0; f.normalize(); const r = new Vector3(f.z, 0, -f.x);
    if (k.has("KeyW") || k.has("ArrowUp")) cam.position.addInPlace(f.scale(sp)); if (k.has("KeyS") || k.has("ArrowDown")) cam.position.subtractInPlace(f.scale(sp));
    if (k.has("KeyD")) cam.position.addInPlace(r.scale(sp)); if (k.has("KeyA")) cam.position.subtractInPlace(r.scale(sp));
    if (k.has("KeyE")) cam.position.y += 0.6 * dt; if (k.has("KeyQ")) cam.position.y -= 0.6 * dt;
    if (k.has("ArrowLeft")) cam.rotation.y -= 1.6 * dt; if (k.has("ArrowRight")) cam.rotation.y += 1.6 * dt;
    if (free) { cam.position.x = clamp(cam.position.x, -2.4, 2.4); cam.position.y = clamp(cam.position.y, 0.98, 1.8); cam.position.z = clamp(cam.position.z, -2.8, 0.1); }
    if (this.orbit) { cam.position.set(Math.sin(this.clock * 0.12) * 1.7, 1.62, -1.9 + Math.cos(this.clock * 0.12) * 0.35); cam.setTarget(new Vector3(0, 1.0, 0.45)); }
    if (this.shot) {
      const sh = this.shot, u = Math.min(1, (sh.t += dt) / sh.s.seconds), e = u * u * (3 - 2 * u), L = (a: number[], b: number[]) => new Vector3(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e);
      cam.position = L(sh.s.from, sh.s.to); cam.setTarget(L(sh.s.lookFrom, sh.s.lookTo)); if (sh.s.fov) cam.fov = sh.s.fov;
      if (u >= 1) { this.shot = null; sh.done(); }
    }
    cam.computeWorldMatrix(); this.restR.computeWorldMatrix(true); this.restL.computeWorldMatrix(true); this.heldNode.computeWorldMatrix(true);
    this.stepMeter(dt); this.stepProbe(dt);
    this.handL.update(dt, 8); this.handR.update(dt, 8);
    (["red", "black"] as Which[]).forEach(w => this.stepLead(this.rigs[w]));
    this.hover();
  }
  private stepMeter(dt: number) {
    const h = this.handL, m = this.meter;
    switch (this.mphase) {
      case "reach": h.attach(m.grip); h.curlTarget = 0.1; if (h.dist < 0.012) { this.mphase = "lift"; h.curlTarget = 0.75; } break;
      case "lift": this.meterT = Math.min(1, this.meterT + dt * 1.6); if (this.meterT >= 1) this.mphase = "held"; break;
      case "lower": this.meterT = Math.max(0, this.meterT - dt * 1.6); if (this.meterT <= 0) { this.mphase = "release"; this.wait = 0.3; h.curlTarget = 0.1; } break;
      case "release": this.wait -= dt; if (this.wait <= 0) { h.attach(this.restL); this.mphase = "retract"; } break;
      case "retract": if (h.dist < 0.01) this.mphase = "bench"; break;
    }
    const e = ease(this.meterT), hq = new Quaternion(), hp = new Vector3();
    this.heldNode.getWorldMatrix().decompose(new Vector3(), hq, hp);
    m.root.position = Vector3.Lerp(this.benchPos, hp, e); m.root.rotationQuaternion = Quaternion.Slerp(this.benchQuat, hq, e); m.root.computeWorldMatrix(true);
  }
  // Keep the rear instruments and right-hand work order clear of loose probes.
  private probeArea(x: number, y: number, z: number) {
    return new Vector3(clamp(x, -0.55, 0.36), y, clamp(z, 0.16, 0.64));
  }
  private tipFromMouse(): Vector3 {
    const s = this.scene, hit = this.pickAt(), meta = hit?.pickedMesh?.metadata as Meta | undefined;
    if (meta?.kind === "tp") return this.board.tpTip.get(meta.id)!.add(new Vector3(0, 0.022, 0));
    const ray = s.createPickingRay(s.pointerX, s.pointerY, Matrix.Identity(), this.camera), y = TOP + 0.055;
    if (ray.direction.y > -1e-3) return this.target.clone();
    const t = (y - ray.origin.y) / ray.direction.y, p = ray.origin.add(ray.direction.scale(t));
    return this.probeArea(p.x, y, p.z);
  }
  private moveProbe(rig: Rig, to: Vector3, speed: number, dt: number, tilt: number) {
    const k = 1 - Math.exp(-speed * dt); rig.node.position = Vector3.Lerp(rig.node.position, to, k);
    rig.tilt += (tilt - rig.tilt) * k; rig.node.rotationQuaternion = Quaternion.RotationAxis(X, rig.tilt); rig.node.computeWorldMatrix(true);
    return Vector3.Distance(rig.node.position, to);
  }
  private stepProbe(dt: number) {
    const rig = this.holding ? this.rigs[this.holding] : null, h = this.handR;
    switch (this.phase) {
      case "reach": if (!rig) break; h.attach(rig.grip); h.curlTarget = 0.1;
        if (h.dist < 0.012) { this.phase = "hold"; h.curlTarget = 0.8; this.target.copyFrom(rig.node.position).y = TOP + 0.055; if (rig.tp) { rig.tp = null; this.ev.onProbe(rig.which, null); } } break;
      case "hold": if (rig) this.moveProbe(rig, this.tipFromMouse(), 12, dt, HOLD_TILT); break;
      case "place": if (rig && this.moveProbe(rig, this.target, 9, dt, -0.9) < 0.0018) { rig.tp = this.placeId; this.ev.onProbe(rig.which, this.placeId); this.phase = "release"; this.wait = 0.45; h.curlTarget = 0.25; } break;
      case "putdown": if (rig && this.moveProbe(rig, this.target, 8, dt, LIE_TILT) < 0.003) { this.phase = "release"; this.wait = 0.35; h.curlTarget = 0.25; } break;
      case "release": if (rig) this.moveProbe(rig, rig.node.position, 9, dt, LIE_TILT); this.wait -= dt; if (this.wait <= 0) { h.attach(this.restR); this.holding = null; this.phase = "retract"; } break;
      case "retract": if (h.dist < 0.01) this.phase = "idle"; break;
    }
  }
  private stepLead(rig: Rig) {
    const a = Vector3.TransformCoordinates(this.meter.jackTop[rig.which], this.meter.root.getWorldMatrix()), b = Vector3.TransformCoordinates(rig.top, rig.node.getWorldMatrix());
    const sag = clamp(0.03 + Vector3.Distance(a, b) * 0.22, 0.03, 0.2), path: Vector3[] = [];
    for (let i = 0; i < 28; i++) { const t = i / 27, q = Vector3.Lerp(a, b, t); q.y += Math.sin(Math.PI * Math.min(t * 3, 1) * 0.5) * 0.015 * (1 - t) - Math.sin(Math.PI * t) * sag; q.y = Math.max(q.y, TOP + 0.0035); path.push(q); }
    rig.lead = MeshBuilder.CreateTube("lead-" + rig.which, { path, radius: 0.0023, instance: rig.lead });
  }
  private hover() {
    if (this.cinematic || this.orbit) { this.ev.onHint(""); return; }
    const meta = this.pickAt()?.pickedMesh?.metadata as Meta | undefined; let t = "";
    this.canvas.style.cursor = meta ? "pointer" : "default"; this.ring.isVisible = false;
    if (this.phase === "hold" && this.holding) {
      if (meta?.kind === "tp") { t = `Click: touch ${this.holding} probe to ${meta.id}`; this.ring.isVisible = true; this.ring.position.copyFrom(this.board.tpTip.get(meta.id)!).y -= 0.002; }
      else t = meta?.kind === "bench" ? "Click: put the probe down here  ·  Esc: put it down" : "Move over a test point and click";
    } else if (this.phase === "idle") {
      t = meta?.kind === "probe" ? `Click: pick up the ${meta.which} probe` : meta?.kind === "dial" ? "Click: turn the dial" : meta?.kind === "part" ? "Click: replace D1" : meta?.kind === "meter" ? (this.mphase === "held" ? "Click: put the multimeter down" : this.mphase === "bench" ? "Click: pick up the multimeter" : "") : "";
    } else if (meta?.kind === "dial") t = "Click: turn the dial";
    this.ev.onHint(t);
  }
}
