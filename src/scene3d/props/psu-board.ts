/** The PSU-5V circuit board for mission 1: PCB art, parts, test points, the replaceable diode D1, LED and smoke. */
import { Scene, MeshBuilder, Mesh, PBRMaterial, StandardMaterial, Color3, Color4, ParticleSystem, TransformNode, Vector3, ShadowGenerator } from "@babylonjs/core";
import { TOP, Meta, pbr, rbox, ctxTex, texMat, label } from "../kit";
import { TP, TP_LABEL, D1State } from "../../content/chapter1/mission1.circuit";

export const BOARD = { x: 0.2, z: 0.5, w: 0.3, d: 0.16 };
export const TP_OFF: Record<TP, number> = { TP1: -0.105, TP2: -0.035, TP3: 0.035, TP4: 0.105 };
export interface Board { tpTip: Map<TP, Vector3>; setD1(st: D1State, burnt: boolean): void; setLed(on: boolean): void; smoke(on: boolean): void }
export function buildBoard(s: Scene, sg: ShadowGenerator): Board {
  const { x: bx, z: bz, w: bw, d: bd } = BOARD, th = 0.0016, y0 = TOP + th, cu = pbr(s, "cu", "#cfd3d8", 1, 0.3);
  const pcb = MeshBuilder.CreateBox("pcb", { width: bw, height: th, depth: bd }, s); pcb.position.set(bx, TOP + th / 2, bz); pcb.material = pbr(s, "pcbM", "#0b4f2f", 0, 0.45); pcb.isPickable = false; pcb.receiveShadows = true; sg.addShadowCaster(pcb);
  const PX = 4000, X = (x: number, w: number) => w / 2 + x * PX, Z = (z: number, h: number) => h / 2 - z * PX;
  const art = ctxTex(s, "pcbArt", 1200, 640, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#0d6a3a"); g.addColorStop(1, "#094f2c"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const trace = (pts: [number, number][], wd = 0.0022) => { c.strokeStyle = "#c9a14a"; c.lineWidth = wd * PX; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); pts.forEach(([x, z], i) => (i ? c.lineTo(X(x, w), Z(z, h)) : c.moveTo(X(x, w), Z(z, h)))); c.stroke(); };
    trace([[-0.14, 0.02], [-0.105, 0.02], [-0.105, 0], [-0.105, 0.04], [-0.095, 0.04]]);                     // VIN -> D1
    trace([[-0.045, 0.04], [-0.035, 0.04], [-0.035, 0], [-0.035, -0.02], [-0.04, -0.025]]);                  // D1 -> TP2, C1
    trace([[-0.035, 0.04], [-0.035, 0.032], [-0.01, 0.032]]);                                                 // TP2 -> U1 in
    trace([[0.01, 0.032], [0.035, 0.032], [0.035, 0], [0.035, -0.02], [0.04, -0.025]]);                       // U1 out -> TP3, C2
    trace([[0.035, 0.04], [0.05, 0.04]]); trace([[0.035, 0.025], [0.12, 0.025]]);                             // TP3 -> R3, LED
    trace([[0.09, 0.04], [0.09, -0.045]], 0.003); trace([[0.12, 0], [0.12, -0.045]], 0.003);                  // loads -> GND
    trace([[-0.14, -0.02], [-0.14, -0.045], [0.105, -0.045], [0.105, 0]], 0.0034); trace([[0, 0.032], [0, 0.02], [0.0, -0.045]], 0.0034); // GND bus, U1 gnd
    trace([[-0.03, -0.025], [-0.03, -0.045]], 0.003); trace([[0.03, -0.025], [0.03, -0.045]], 0.003);
    const pad = (x: number, z: number, r = 0.0032) => { c.fillStyle = "#d6d9de"; c.beginPath(); c.arc(X(x, w), Z(z, h), r * PX, 0, 7); c.fill(); c.fillStyle = "#222"; c.beginPath(); c.arc(X(x, w), Z(z, h), r * PX * 0.38, 0, 7); c.fill(); };
    [[-0.095, 0.04], [-0.045, 0.04], [-0.01, 0.032], [0, 0.032], [0.01, 0.032], [0.05, 0.04], [0.09, 0.04], [0.12, 0.025], [0.12, 0], [-0.14, 0.02], [-0.14, -0.02], [-0.04, -0.025], [-0.03, -0.025], [0.03, -0.025], [0.04, -0.025]].forEach(([x, z]) => pad(x, z));
    c.fillStyle = "#f3f3ea"; c.strokeStyle = "#f3f3ea"; c.lineWidth = 3; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "bold 26px system-ui";
    const T = (t: string, x: number, z: number) => c.fillText(t, X(x, w), Z(z, h));
    T("D1", -0.07, 0.054); T("U1  REG-5", 0.0, 0.066); T("R3  20R", 0.07, 0.054); T("LED1", 0.138, 0.012); T("C1", -0.052, -0.037); T("C2", 0.052, -0.037); T("J1  12V IN", -0.138, 0.043);
    T("+", -0.15 + 0.004, 0.02); T("\u2212", -0.15 + 0.004, -0.02);
    c.font = "bold 24px system-ui"; c.fillStyle = "#e9e9de"; T("PSU-5V  REV C", -0.02, -0.066); c.font = "bold 28px system-ui"; c.fillStyle = "#f3f3ea";
    (Object.keys(TP_OFF) as TP[]).forEach(id => T(id, TP_OFF[id], -0.0125));
    c.strokeRect(X(-0.1, w), Z(0.0455, h), 0.062 * PX, 0.011 * PX); c.strokeRect(X(0.0 - 0.027, w), Z(0.0555, h), 0.054 * PX, 0.026 * PX);
  });
  const plate = MeshBuilder.CreatePlane("pcbArtP", { width: bw, height: bd }, s); plate.rotation.x = Math.PI / 2; plate.position.set(bx, y0 + 0.0002, bz); plate.material = texMat(s, "pcbArtM", art, 0, 0.35); plate.isPickable = false;
  const at = (x: number, z: number, y = 0) => new Vector3(bx + x, y0 + y, bz + z);
  const add = (m: Mesh, p: Vector3, mat: PBRMaterial | StandardMaterial, cast = true) => { m.position.copyFrom(p); m.material = mat; m.isPickable = false; if (cast) sg.addShadowCaster(m); return m; };
  const lead = (x1: number, z1: number, x2: number, z2: number, y: number) => { const l = MeshBuilder.CreateCylinder("ld", { diameter: 0.0007, height: Math.hypot(x2 - x1, z2 - z1), tessellation: 8 }, s); l.rotation.z = Math.PI / 2; l.rotation.y = -Math.atan2(z2 - z1, x2 - x1); add(l, at((x1 + x2) / 2, (z1 + z2) / 2, y), cu, false); };
  // J1 terminal block
  const tb = rbox(s, "J1", 0.018, 0.012, 0.05, 0.002); add(tb, at(-0.14, 0, 0.006), pbr(s, "tbM", "#2f6b4f", 0, 0.5));
  for (const dz of [-0.02, 0.02]) add(MeshBuilder.CreateCylinder("scr", { diameter: 0.007, height: 0.002, tessellation: 20 }, s), at(-0.14, dz, 0.0125), pbr(s, "scM", "#c8ccd2", 1, 0.3), false);
  // U1: TO-220 regulator on a heatsink
  const u1 = rbox(s, "U1", 0.0105, 0.0045, 0.0095, 0.0008); add(u1, at(0, 0.0415, 0.0035), pbr(s, "u1M", "#18191c", 0, 0.5));
  add(MeshBuilder.CreateBox("tab", { width: 0.0105, height: 0.0012, depth: 0.0085 }, s), at(0, 0.0505, 0.0033), cu);
  const hs = pbr(s, "hsM", "#2a2d33", 0.6, 0.4); add(MeshBuilder.CreateBox("hsb", { width: 0.024, height: 0.0018, depth: 0.02 }, s), at(0, 0.054, 0.0058), hs);
  for (let i = 0; i < 7; i++) add(MeshBuilder.CreateBox("fin", { width: 0.0012, height: 0.009, depth: 0.018 }, s), at(-0.0105 + i * 0.0035, 0.054, 0.0113), hs);
  for (const dx of [-0.01, 0, 0.01]) lead(bx + dx - bx, 0.0365, dx, 0.032, 0.0025);
  // R3 load resistor (ceramic power resistor)
  add(rbox(s, "R3", 0.018, 0.0075, 0.0075, 0.0015), at(0.07, 0.04, 0.0045), pbr(s, "r3M", "#e8e4d8", 0, 0.7)); lead(0.05, 0.04, 0.061, 0.04, 0.0045); lead(0.079, 0.04, 0.09, 0.04, 0.0045);
  // electrolytic caps C1 / C2
  [-0.035, 0.035].forEach(x => { add(MeshBuilder.CreateCylinder("cap", { diameter: 0.0095, height: 0.012, tessellation: 24 }, s), at(x, -0.025, 0.007), pbr(s, "capM", "#1c3f73", 0, 0.5)); add(MeshBuilder.CreateCylinder("capt", { diameter: 0.0085, height: 0.0006, tessellation: 24 }, s), at(x, -0.025, 0.0131), pbr(s, "captM", "#b9bcc2", 0.8, 0.35), false); });
  // LED1 with halo
  add(MeshBuilder.CreateCylinder("ledb", { diameter: 0.0058, height: 0.0015, tessellation: 20 }, s), at(0.12, 0.0125, 0.001), pbr(s, "ledbM", "#7a1a1a", 0, 0.5), false);
  const ledM = pbr(s, "ledM", "#a01818", 0, 0.25); ledM.emissiveColor = Color3.Black(); const dome = MeshBuilder.CreateSphere("led", { diameter: 0.005, segments: 14 }, s); add(dome, at(0.12, 0.0125, 0.003), ledM, false);
  const halo = label(s, "", 0.04, 0.04, null, true); halo.isVisible = false; halo.position.copyFrom(at(0.12, 0.0125, 0.006));
  const hm = new StandardMaterial("haloM", s); hm.diffuseTexture = ctxTex(s, "haloT", 128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,70,50,0.9)"); g.addColorStop(1, "rgba(255,70,50,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  hm.diffuseTexture.hasAlpha = true; hm.useAlphaFromDiffuseTexture = true; hm.emissiveColor = Color3.White(); hm.diffuseColor = Color3.Black(); hm.disableLighting = true; hm.backFaceCulling = false; halo.material = hm;
  // D1 (replaceable)
  const d1Root = new TransformNode("D1root", s); d1Root.position.copyFrom(at(-0.07, 0.04, 0.0045)); let d1Parts: Mesh[] = [], scorch: Mesh | null = null;
  const sp = new ParticleSystem("smoke", 80, s); sp.particleTexture = ctxTex(s, "smokeT", 64, 64, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,0.8)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  sp.emitter = d1Root.position.clone(); sp.minEmitBox = new Vector3(-0.002, 0, -0.002); sp.maxEmitBox = new Vector3(0.002, 0, 0.002); sp.color1 = new Color4(0.45, 0.45, 0.45, 0.55); sp.color2 = new Color4(0.25, 0.25, 0.25, 0.45); sp.colorDead = new Color4(0.2, 0.2, 0.2, 0);
  sp.minSize = 0.012; sp.maxSize = 0.035; sp.minLifeTime = 0.8; sp.maxLifeTime = 1.9; sp.emitRate = 28; sp.direction1 = new Vector3(-0.01, 0.06, -0.01); sp.direction2 = new Vector3(0.01, 0.1, 0.01); sp.gravity = new Vector3(0, 0.02, 0);
  const setD1 = (st: D1State, burnt: boolean) => {
    d1Parts.forEach(m => m.dispose()); d1Parts = []; scorch?.dispose(); scorch = null;
    const mk = (m: Mesh, mat: PBRMaterial) => { m.parent = d1Root; m.material = mat; m.isPickable = false; d1Parts.push(m); return m; };
    const wire = (len: number, x = 0) => { const l = MeshBuilder.CreateCylinder("dl", { diameter: 0.0008, height: len, tessellation: 8 }, s); l.rotation.z = Math.PI / 2; l.position.x = x; mk(l, cu); };
    if (st === "link") { wire(0.052); }
    else if (st !== "open" || true) {
      const k = st === "1N4148" ? { d: 0.0026, l: 0.0052, c: "#d9902a", m: 0.1 } : st === "1N5819" ? { d: 0.0052, l: 0.0095, c: "#1a1a1d", m: 0 } : st === "1N5408" ? { d: 0.0062, l: 0.009, c: "#1a1a1d", m: 0 } : { d: 0.0045, l: 0.0085, c: "#1a1a1d", m: 0 };
      wire(0.05); const body = MeshBuilder.CreateCylinder("dbody", { diameter: k.d, height: k.l, tessellation: 24 }, s); body.rotation.z = Math.PI / 2; mk(body, pbr(s, "dbM", burnt ? "#3a2416" : k.c, k.m, burnt ? 0.9 : 0.4)); sg.addShadowCaster(body);
      const band = MeshBuilder.CreateCylinder("dband", { diameter: k.d * 1.02, height: k.l * 0.16, tessellation: 24 }, s); band.rotation.z = Math.PI / 2; band.position.x = k.l * 0.36; mk(band, pbr(s, "dbandM", "#d8d8d0", 0, 0.5));
    }
    const hit = MeshBuilder.CreateSphere("D1hit", { diameter: 0.022, segments: 6 }, s); hit.parent = d1Root; hit.isVisible = false; hit.isPickable = true; hit.metadata = { kind: "part", id: "D1" } satisfies Meta; d1Parts.push(hit);
    if (burnt) { scorch = MeshBuilder.CreateDisc("scorch", { radius: 0.011, tessellation: 24 }, s); scorch.rotation.x = Math.PI / 2; scorch.position.set(bx - 0.07, y0 + 0.0006, bz + 0.04); scorch.material = (() => { const m = new StandardMaterial("scM2", s); m.diffuseColor = new Color3(0.03, 0.02, 0.015); m.alpha = 0.75; m.specularColor = Color3.Black(); return m; })(); scorch.isPickable = false; }
  };
  setD1("open", false);
  // test points
  const tpTip = new Map<TP, Vector3>(), cols: Record<TP, string> = { TP1: "#d33b3b", TP2: "#e5c13a", TP3: "#e8872b", TP4: "#202225" };
  (Object.keys(TP_OFF) as TP[]).forEach(id => {
    const x = bx + TP_OFF[id], z = bz;
    const base = MeshBuilder.CreateCylinder(id + "b", { diameter: 0.009, height: 0.0012, tessellation: 24 }, s); base.position.set(x, y0 + 0.0006, z); base.material = cu; base.isPickable = false;
    const post = MeshBuilder.CreateCylinder(id + "p", { diameter: 0.0034, height: 0.0095, tessellation: 16 }, s); post.position.set(x, y0 + 0.0059, z); post.material = cu; post.isPickable = false; sg.addShadowCaster(post);
    const fl = MeshBuilder.CreateCylinder(id + "f", { diameter: 0.0075, height: 0.0014, tessellation: 24 }, s); fl.position.set(x, y0 + 0.0097, z); fl.material = pbr(s, id + "fm", cols[id], 0, 0.45); fl.isPickable = false;
    const hit = MeshBuilder.CreateSphere(id, { diameter: 0.02, segments: 6 }, s); hit.position.set(x, y0 + 0.01, z); hit.isVisible = false; hit.metadata = { kind: "tp", id } satisfies Meta;
    tpTip.set(id, new Vector3(x, y0 + 0.0125, z));
    const l = label(s, TP_LABEL[id], 0.06, 0.0145, id === "TP4" ? "#c9ccd2" : id === "TP1" ? "#ff9b8f" : id === "TP3" ? "#f7b36a" : "#f3d56b", true); l.position.set(x, TOP + 0.05, z + 0.018);
  });
  return {
    tpTip, setD1,
    setLed: on => { ledM.emissiveColor = on ? new Color3(1, 0.15, 0.1) : Color3.Black(); halo.isVisible = on; },
    smoke: on => { if (on) sp.start(); else sp.stop(); },
  };
}

