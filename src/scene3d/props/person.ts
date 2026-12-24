/** A person: loads a rigged glTF character (Mixamo skeleton), stands it in the scene and exposes its bones for posing. */
import "@babylonjs/loaders/glTF";
import { Scene, SceneLoader, TransformNode, ShadowGenerator, Quaternion, Vector3 } from "@babylonjs/core";
import type { Stand } from "../../content/schema";

export interface Person { root: TransformNode; bones: Record<string, TransformNode>; update(t: number): void }

export async function loadPerson(scene: Scene, sg: ShadowGenerator, url: string, stand: Stand): Promise<Person> {
  const cut = url.lastIndexOf("/"), res = await SceneLoader.ImportMeshAsync("", url.slice(0, cut + 1), url.slice(cut + 1), scene);
  res.animationGroups.forEach(g => g.stop()); // the file carries a one-frame T-pose "animation"; we pose the bones ourselves
  const root = new TransformNode("person", scene);
  res.meshes[0].parent = root;
  root.position.set(...stand.pos); root.rotation.y = stand.yaw;
  res.meshes.forEach(m => { m.isPickable = false; sg.addShadowCaster(m); });
  const bones: Record<string, TransformNode> = {};
  res.transformNodes.forEach(n => { const k = n.name.split(":").pop()!; bones[k] = n; });
  // Relaxed standing pose: Mixamo files come in a T-pose. Turning each upper-arm bone about its local X axis lowers the arm.
  const X = new Vector3(1, 0, 0), arms = ["LeftArm", "RightArm"].map(k => bones[k]).filter(Boolean), spine = bones["Spine2"], spine0 = spine?.rotationQuaternion?.clone();
  arms.forEach(a => { if (a.rotationQuaternion) a.rotationQuaternion = a.rotationQuaternion.multiply(Quaternion.RotationAxis(X, 1.3)); });
  return {
    root, bones,
    update: t => { if (spine && spine0) spine.rotationQuaternion = spine0.multiply(Quaternion.RotationAxis(X, Math.sin(t * 1.5) * 0.012)); }, // breathing
  };
}
