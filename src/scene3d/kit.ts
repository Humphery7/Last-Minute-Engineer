/** Shared building blocks for every 3D prop: materials, textures, rounded boxes, labels, and the Meta tags that make a mesh clickable. */
import { Scene, MeshBuilder, Mesh, VertexBuffer, VertexData, PBRMaterial, StandardMaterial, Color3, DynamicTexture } from "@babylonjs/core";
import type { TP } from "../content/chapter1/mission1.circuit";
export const TOP = 0.903; // height of the bench mat surface
export type Which = "red" | "black";
export type Meta =
  | { kind: "tp"; id: TP } | { kind: "dial" } | { kind: "probe"; which: Which } | { kind: "meter" } | { kind: "bench" } | { kind: "part"; id: "D1" };

export function pbr(s: Scene, name: string, c: string, metal = 0, rough = 0.5) {
  const m = new PBRMaterial(name, s); m.albedoColor = Color3.FromHexString(c); m.metallic = metal; m.roughness = rough; return m;
}
export function ctxTex(s: Scene, name: string, w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const t = new DynamicTexture(name, { width: w, height: h }, s, true);
  draw(t.getContext() as unknown as CanvasRenderingContext2D, w, h); t.update(); return t;
}
export function texMat(s: Scene, name: string, t: DynamicTexture, metal = 0, rough = 0.6) {
  const m = new PBRMaterial(name, s); m.albedoTexture = t; m.metallic = metal; m.roughness = rough; return m;
}
export const lcg = (seed: number) => { let a = seed >>> 0; return () => ((a = (Math.imul(a, 1664525) + 1013904223) >>> 0) / 4294967296); };

/** Rounded box: a sphere pushed out to box dimensions. Gives real bevelled edges for hero objects. */
export function rbox(s: Scene, name: string, w: number, h: number, d: number, r: number): Mesh {
  const m = MeshBuilder.CreateSphere(name, { diameter: 2 * r, segments: 24 }, s);
  const p = m.getVerticesData(VertexBuffer.PositionKind)!.slice();
  const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r, e = -1e-6 * r;
  for (let i = 0; i < p.length; i += 3) {
    p[i] += (p[i] > e ? 1 : -1) * hx; p[i + 1] += (p[i + 1] > e ? 1 : -1) * hy; p[i + 2] += (p[i + 2] > e ? 1 : -1) * hz;
  }
  m.setVerticesData(VertexBuffer.PositionKind, p);
  const n: number[] = []; VertexData.ComputeNormals(p, m.getIndices()!, n);
  m.setVerticesData(VertexBuffer.NormalKind, n); m.refreshBoundingInfo(); m.isPickable = false;
  return m;
}

export function label(s: Scene, text: string, w: number, h: number, bg: string | null, billboard = false) {
  const p = MeshBuilder.CreatePlane("lbl", { width: w, height: h }, s);
  const px = 512, py = Math.round((512 * h) / w);
  const t = ctxTex(s, "lblt", px, py, c => {
    if (bg) { const r = py / 2; c.fillStyle = bg; c.beginPath(); c.moveTo(r, 0); c.lineTo(px - r, 0); c.arc(px - r, r, r, -Math.PI / 2, Math.PI / 2); c.lineTo(r, py); c.arc(r, r, r, Math.PI / 2, Math.PI * 1.5); c.fill(); }
    c.font = `bold ${Math.round(py * 0.55)}px system-ui`; c.fillStyle = bg ? "#10141a" : "#f2efe4"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, px / 2, py / 2 + 2);
  });
  t.hasAlpha = true;
  const m = new StandardMaterial("lblm", s); m.diffuseTexture = t; m.emissiveTexture = t; m.useAlphaFromDiffuseTexture = true; m.diffuseColor = Color3.Black(); m.emissiveColor = Color3.White(); m.disableLighting = true; m.backFaceCulling = false;
  p.material = m; p.isPickable = false;
  if (billboard) p.billboardMode = Mesh.BILLBOARDMODE_ALL; else p.rotation.x = Math.PI / 2;
  return p;
}

