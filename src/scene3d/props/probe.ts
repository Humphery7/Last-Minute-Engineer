/** A test probe. Origin is the metal tip, +Y runs up the handle. */
import { Scene, MeshBuilder, Mesh, PBRMaterial, TransformNode, Vector3, Quaternion, ShadowGenerator } from "@babylonjs/core";
import { Meta, Which, pbr } from "../kit";

export interface ProbeRig { node: TransformNode; grip: TransformNode; top: Vector3 }
export function buildProbe(s: Scene, sg: ShadowGenerator, which: Which): ProbeRig {
  const node = new TransformNode("probe-" + which, s), meta: Meta = { kind: "probe", which };
  const col = which === "red" ? "#b3202a" : "#1b1c1f", dark = which === "red" ? "#7d1219" : "#0c0c0e";
  const steel = pbr(s, "steel", "#c4c7cc", 1, 0.25), add = (m: Mesh, y: number, mat: PBRMaterial, pick = true) => { m.parent = node; m.position.y = y; m.material = mat; m.isPickable = pick; if (pick) m.metadata = meta; return m; };
  add(MeshBuilder.CreateCylinder("tip", { diameterTop: 0.0042, diameterBottom: 0.0007, height: 0.017, tessellation: 16 }, s), 0.0085, steel);
  add(MeshBuilder.CreateCylinder("collar", { diameter: 0.0075, height: 0.014, tessellation: 20 }, s), 0.024, steel);
  const h = add(MeshBuilder.CreateCylinder("handle", { diameterTop: 0.0165, diameterBottom: 0.0125, height: 0.087, tessellation: 28 }, s), 0.0735, pbr(s, "hm" + which, col, 0, 0.42)); sg.addShadowCaster(h);
  add(MeshBuilder.CreateCylinder("guard", { diameterTop: 0.0175, diameterBottom: 0.028, height: 0.006, tessellation: 28 }, s), 0.0355, pbr(s, "gm" + which, dark, 0, 0.45));
  [0.06, 0.07, 0.08, 0.09].forEach(y => add(MeshBuilder.CreateCylinder("rib", { diameter: 0.0173, height: 0.0015, tessellation: 28 }, s), y, pbr(s, "rm" + which, dark, 0, 0.5)));
  add(MeshBuilder.CreateCylinder("relief", { diameterTop: 0.0065, diameterBottom: 0.0115, height: 0.022, tessellation: 20 }, s), 0.128, pbr(s, "sm" + which, dark, 0, 0.55));
  const grip = new TransformNode("probeGrip", s); grip.parent = node; grip.position.set(0.024, 0.12, 0);
  grip.rotationQuaternion = Quaternion.RotationQuaternionFromAxis(new Vector3(0, 0, -1), new Vector3(1, 0, 0), new Vector3(0, -1, 0));
  return { node, grip, top: new Vector3(0, 0.139, 0) };
}

