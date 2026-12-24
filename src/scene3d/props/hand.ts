/** First-person hand and sleeve. Origin is the palm centre; fingers run along +Z. Poses are made by re-parenting to a target node and easing to it. */
import { Scene, MeshBuilder, Mesh, PBRMaterial, TransformNode, Vector3, Quaternion } from "@babylonjs/core";
import { pbr, rbox } from "../kit";

export class Hand {
  root: TransformNode; curl = 0.2; curlTarget = 0.2; private joints: { n: TransformNode; k: number }[] = [];
  constructor(s: Scene, side: 1 | -1, name: string) {
    this.root = new TransformNode(name, s); this.root.rotationQuaternion = Quaternion.Identity();
    const skin = pbr(s, "skin" + name, "#c68e69", 0, 0.55), sleeve = pbr(s, "slv" + name, "#2d425f", 0, 0.85);
    const mesh = (m: Mesh, mat: PBRMaterial) => { m.material = mat; m.isPickable = false; return m; };
    const palm = mesh(rbox(s, name + "palm", 0.086, 0.022, 0.092, 0.009), skin); palm.parent = this.root;
    const wrist = mesh(MeshBuilder.CreateCylinder(name + "wr", { diameter: 0.054, height: 0.08, tessellation: 20 }, s), skin); wrist.parent = this.root; wrist.rotation.x = Math.PI / 2; wrist.position.z = -0.085;
    const arm = mesh(MeshBuilder.CreateCylinder(name + "arm", { diameter: 0.072, height: 0.9, tessellation: 24 }, s), sleeve); arm.parent = this.root; arm.rotation.x = Math.PI / 2; arm.position.z = -0.59;
    const cuff = mesh(MeshBuilder.CreateCylinder(name + "cuff", { diameter: 0.078, height: 0.022, tessellation: 24 }, s), pbr(s, "cuff" + name, "#243650", 0, 0.8)); cuff.parent = this.root; cuff.rotation.x = Math.PI / 2; cuff.position.z = -0.142;
    const seg = (parent: TransformNode, len: number, r: number, k: number) => {
      const n = new TransformNode(name + "j", s); n.parent = parent;
      const c = mesh(MeshBuilder.CreateCapsule(name + "cap", { radius: r, height: len + 2 * r, orientation: new Vector3(0, 0, 1), tessellation: 14, subdivisions: 2 }, s), skin); c.parent = n; c.position.z = len / 2;
      this.joints.push({ n, k }); return n;
    };
    const fingers = [[0.043, 0.025, 0.021, 0.0088], [0.047, 0.028, 0.022, 0.009], [0.043, 0.026, 0.021, 0.0084], [0.034, 0.02, 0.018, 0.0076]];
    fingers.forEach((f, i) => {
      const base = new TransformNode(name + "fb", s); base.parent = this.root; base.position.set(side * (-0.0315 + 0.021 * i), 0.002, 0.043);
      let p: TransformNode = base; const ks = [1.1, 1.35, 0.9];
      [0, 1, 2].forEach(j => { const n = seg(p, f[j], f[3] - j * 0.0004, ks[j]); n.position.z = j === 0 ? 0 : f[j - 1]; p = n; });
    });
    const tb = new TransformNode(name + "tb", s); tb.parent = this.root; tb.position.set(-side * 0.04, -0.002, -0.008); tb.rotation.y = -side * 0.55; tb.rotation.z = side * 0.35;
    let p: TransformNode = tb; [[0.036, 0.0095, 0.45], [0.03, 0.0088, 0.7]].forEach(([l, r, k], j) => { const n = seg(p, l, r, k); n.position.z = j === 0 ? 0 : 0.036; p = n; });
    this.apply();
  }
  private apply() { this.joints.forEach(j => (j.n.rotation.x = this.curl * j.k)); }
  attach(t: TransformNode) { if (this.root.parent !== t) this.root.setParent(t); }
  get dist() { return this.root.position.length(); }
  update(dt: number, speed: number) {
    const k = 1 - Math.exp(-speed * dt);
    this.root.position = Vector3.Lerp(this.root.position, Vector3.Zero(), k);
    this.root.rotationQuaternion = Quaternion.Slerp(this.root.rotationQuaternion!, Quaternion.Identity(), k);
    this.curl += (this.curlTarget - this.curl) * (1 - Math.exp(-12 * dt)); this.apply();
  }
}
