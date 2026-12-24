/** The handheld multimeter: body, printed face, LCD, rotary dial, jacks. Exposes a grip point for the hand and jack positions for the leads. */
import { Scene, MeshBuilder, PBRMaterial, StandardMaterial, Color3, TransformNode, Vector3, Quaternion, ShadowGenerator } from "@babylonjs/core";
import { Meta, Which, pbr, rbox, ctxTex, texMat } from "../kit";
import { DIAL } from "../../content/equipment";

export interface MeterRig { root: TransformNode; dial: TransformNode; grip: TransformNode; jackTop: Record<Which, Vector3>; setDisplay(text: string, unit: string, mode: number): void; setDial(i: number): void }
export const dialAngle = (i: number) => (i - 1) * 0.75;
export function buildMeter(s: Scene, sg: ShadowGenerator): MeterRig {
  const root = new TransformNode("meter", s), meta: Meta = { kind: "meter" };
  const hol = rbox(s, "holster", 0.098, 0.03, 0.188, 0.011); hol.parent = root; hol.position.y = -0.003; hol.material = pbr(s, "holM", "#f5a524", 0, 0.5); hol.metadata = meta; hol.isPickable = true; sg.addShadowCaster(hol);
  const body = rbox(s, "mbody", 0.088, 0.032, 0.175, 0.006); body.parent = root; body.material = pbr(s, "mbM", "#152235", 0, 0.4); body.metadata = meta; body.isPickable = true;
  const gripMat = pbr(s, "sideGrip", "#293240", 0, .72);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const rib = MeshBuilder.CreateBox("gripRib", {width:.006,height:.016,depth:.003}, s);
      rib.parent = root; rib.position.set(side*.0465, .002, -.039 + i*.009);
      rib.material = gripMat; rib.isPickable = false;
    }
  }
  // printed face
  const W = 600, H = 1248, S = W / 0.074, U = (x: number) => W / 2 + x * S, V = (z: number) => H / 2 - z * S;
  const face = ctxTex(s, "face", W, H, c => {
    c.fillStyle = "#152235"; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#f2efe4"; c.font = "bold 32px system-ui"; c.fillText("VM 7   /   MERIDIAN", U(0), V(0.041)); c.fillStyle = "#aab0b9"; c.font = "20px system-ui"; c.fillText("DC VOLTAGE    •    10 MΩ INPUT", U(0), V(0.035));
    const cx = U(0), cy = V(-0.012);
    c.strokeStyle = "#8d939c"; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, 0.0225 * S, dialAngle(0) - Math.PI / 2 - 0.15, dialAngle(2) - Math.PI / 2 + 0.15); c.stroke();
    DIAL.forEach((d, i) => { const a = dialAngle(i); c.fillStyle = i ? "#f2efe4" : "#ff7d6d"; c.font = "bold 30px system-ui"; c.fillText(d.label, U(Math.sin(a) * 0.0285), V(-0.012 + Math.cos(a) * 0.0285)); });
    c.fillStyle = "#aab0b9"; c.font = "bold 24px system-ui"; ["HOLD", "RANGE", "REL"].forEach((t, i) => c.fillText(t, U((i - 1) * 0.022), V(0.0215)));
    ["COM", "V\u03A9", "10A"].forEach((t, i) => { c.fillStyle = i === 2 ? "#f5a524" : "#f2efe4"; c.fillText(t, U((i - 1) * 0.024), V(-0.0605)); });
    c.fillStyle = "#8d939c"; c.font = "18px system-ui"; c.fillText("CAT III 600V   FUSED", U(0), V(-0.0835));
  });
  const plate = MeshBuilder.CreatePlane("plate", { width: 0.074, height: 0.154 }, s); plate.parent = root; plate.rotation.x = Math.PI / 2; plate.position.y = 0.0161; plate.material = texMat(s, "plateM", face, 0, 0.5); plate.isPickable = false;
  // LCD: bezel, display, glass
  const bez = rbox(s, "bez", 0.078, 0.004, 0.034, 0.0015); bez.parent = root; bez.position.set(0, 0.0158, 0.0625); bez.material = pbr(s, "bezM", "#0d0e10", 0, 0.25);
  const screen = ctxTex(s, "lcd", 512, 230, () => {});
  const disp = MeshBuilder.CreatePlane("disp", { width: 0.071, height: 0.029 }, s); disp.parent = root; disp.rotation.x = Math.PI / 2; disp.position.set(0, 0.0182, 0.0625); disp.isPickable = false;
  const dm = new StandardMaterial("dispM", s); dm.diffuseTexture = screen; dm.emissiveTexture = screen; dm.disableLighting = true; disp.material = dm;
  const glass = MeshBuilder.CreatePlane("glass", { width: 0.074, height: 0.031 }, s); glass.parent = root; glass.rotation.x = Math.PI / 2; glass.position.set(0, 0.0186, 0.0625); glass.isPickable = false;
  const gm = new PBRMaterial("glassM", s); gm.albedoColor = new Color3(0.9, 0.95, 1); gm.alpha = 0.1; gm.metallic = 0; gm.roughness = 0.04; glass.material = gm;
  // buttons
  [-0.022, 0, 0.022].forEach(x => { const b = rbox(s, "btn", 0.016, 0.005, 0.008, 0.0018); b.parent = root; b.position.set(x, 0.0178, 0.0285); b.material = pbr(s, "btnM", "#008c89", 0, 0.5); b.isPickable = true; b.metadata = meta; });
  // dial
  const dial = new TransformNode("dial", s); dial.parent = root; dial.position.set(0, 0.0165, -0.012);
  const dm2 = pbr(s, "knobM", "#2b2d32", 0.3, 0.38), knob = MeshBuilder.CreateCylinder("knob", { diameter: 0.031, height: 0.011, tessellation: 48 }, s);
  knob.parent = dial; knob.position.y = 0.0055; knob.material = dm2; knob.metadata = { kind: "dial" } satisfies Meta; sg.addShadowCaster(knob);
  const ridge = MeshBuilder.CreateBox("ridge", { width: 0.0016, height: 0.0105, depth: 0.0018 }, s); ridge.material = dm2; ridge.isPickable = false; ridge.parent = dial; ridge.position.y = -5;
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, r = ridge.createInstance("rg" + i); r.parent = dial; r.position.set(Math.sin(a) * 0.0157, 0.0055, Math.cos(a) * 0.0157); r.rotation.y = a; r.isPickable = false; }
  const cap = MeshBuilder.CreateCylinder("cap", { diameter: 0.023, height: 0.0025, tessellation: 40 }, s); cap.parent = dial; cap.position.y = 0.0122; cap.material = pbr(s, "capM", "#3b3e45", 0.5, 0.3); cap.metadata = { kind: "dial" } satisfies Meta;
  const ptr = MeshBuilder.CreateBox("ptr", { width: 0.0026, height: 0.001, depth: 0.012 }, s); ptr.parent = dial; ptr.position.set(0, 0.0141, 0.0055); ptr.material = pbr(s, "ptrM", "#f4f1e6", 0, 0.4); ptr.isPickable = false;
  // jacks + plugs
  const jackTop = { black: new Vector3(-0.024, 0.049, -0.072), red: new Vector3(0, 0.049, -0.072) };
  [-0.024, 0, 0.024].forEach((x, i) => {
    const ring = MeshBuilder.CreateCylinder("jr", { diameter: 0.0135, height: 0.0045, tessellation: 28 }, s); ring.parent = root; ring.position.set(x, 0.0182, -0.072); ring.material = pbr(s, "jrM", i === 2 ? "#f5a524" : "#17181b", 0.2, 0.45); ring.isPickable = false;
    if (i < 2) {
      const col = i === 0 ? "#17181b" : "#b3202a", pl = MeshBuilder.CreateCylinder("plug", { diameter: 0.0125, height: 0.028, tessellation: 24 }, s);
      pl.parent = root; pl.position.set(x, 0.0335, -0.072); pl.material = pbr(s, "plM", col, 0, 0.4); pl.isPickable = false; sg.addShadowCaster(pl);
      const ms = MeshBuilder.CreateCylinder("pls", { diameter: 0.0085, height: 0.008, tessellation: 20 }, s); ms.parent = root; ms.position.set(x, 0.0475, -0.072); ms.material = pbr(s, "plsM", "#b9bcc2", 1, 0.3); ms.isPickable = false;
    } else { const hole = MeshBuilder.CreateDisc("jh", { radius: 0.0032, tessellation: 16 }, s); hole.parent = root; hole.rotation.x = Math.PI / 2; hole.position.set(x, 0.0206, -0.072); hole.material = pbr(s, "jhM", "#050505", 0, 0.9); hole.isPickable = false; }
  });
  const grip = new TransformNode("meterGrip", s); grip.parent = root; grip.position.set(-0.01, -0.034, -0.03);
  grip.rotationQuaternion = Quaternion.RotationQuaternionFromAxis(new Vector3(0, 0, 1), new Vector3(0, -1, 0), new Vector3(1, 0, 0));
  return {
    root, dial, grip, jackTop,
    setDial: i => { dial.rotation.y = dialAngle(i); },
    setDisplay: (text, unit, mode) => {
      const c = screen.getContext() as unknown as CanvasRenderingContext2D;
      c.fillStyle = mode ? "#c4e6d3" : "#637777"; c.fillRect(0, 0, 512, 230);
      if (mode) {
        c.fillStyle = "#0b2024"; c.textBaseline = "middle"; c.textAlign = "right"; c.font = "bold 130px 'Courier New', monospace"; c.fillText(text, 390, 112, 368);
        c.textAlign = "left"; c.font = "bold 54px system-ui"; c.fillText(unit, 404, 140); c.font = "bold 30px system-ui"; c.fillText("DC", 22, 38); c.fillText(DIAL[mode].label, 22, 198);
      }
      screen.update();
    },
  };
}

