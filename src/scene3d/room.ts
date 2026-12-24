import { workshopDetails } from "./workshopDetails";
/** The workshop room: floor, walls, door, pegboard, shelves, bench, work mat, lighting. Returns the shadow generator and the meshes the reflection probe should capture. */
import { Scene, Vector3, Color3, SpotLight, HemisphericLight, ShadowGenerator, MeshBuilder, Mesh, DirectionalLight } from "@babylonjs/core";
import { Meta, TOP, pbr, rbox, texMat, label } from "./kit";
import { woodTex, concreteTex, pegTex, matTex } from "./textures";

export function buildWorkshop(s: Scene): { shadows: ShadowGenerator; envMeshes: Mesh[] } {
  const envMeshes: Mesh[] = [];
    const add = (m: Mesh) => { envMeshes.push(m); return m; };
    const lamp = new SpotLight("lamp", new Vector3(-0.32, 2.18, 0.23), new Vector3(0.22, -1, 0.21), 2.1, 2, s); lamp.intensity = 9; lamp.diffuse = new Color3(1, 0.96, 0.88);
    new HemisphericLight("amb", new Vector3(0, 1, 0), s).intensity = 0.74;
    const daylight = new DirectionalLight("window", new Vector3(.86,-.56,.46), s);
    daylight.diffuse = new Color3(.72,.86,1); daylight.intensity = .78;
    const shadows = new ShadowGenerator(1024, lamp); shadows.usePercentageCloserFiltering = true; shadows.bias = 0.0004;
    const floorT = concreteTex(s); floorT.uScale = floorT.vScale = 4;
    const floor = add(MeshBuilder.CreateGround("floor", { width: 6.4, height: 4.6 }, s)); floor.position.set(0, 0, -0.9); floor.material = texMat(s, "floorM", floorT, 0, 0.8); floor.receiveShadows = true; floor.isPickable = false;
    const wallM = pbr(s, "wallM", "#536777", 0, 0.9), box = (n: string, w: number, h: number, d: number, x: number, y: number, z: number, m = wallM) => { const b = add(MeshBuilder.CreateBox(n, { width: w, height: h, depth: d }, s)); b.position.set(x, y, z); b.material = m; b.isPickable = false; return b; };
    box("wallF", 6.4, 2.8, 0.1, 0, 1.4, 1.15); box("wallB", 6.4, 2.8, 0.1, 0, 1.4, -3.2); box("wallL", 0.1, 2.8, 4.4, -3.2, 1.4, -1); box("wallR", 0.1, 2.8, 4.4, 3.2, 1.4, -1); box("ceil", 6.4, 0.1, 4.5, 0, 2.8, -1, pbr(s, "ceilM", "#b9bec3", 0, 0.9));
    const peg = add(MeshBuilder.CreatePlane("peg", { width: 2.18, height: 1.2 }, s)); peg.position.set(0, 1.57, 1.095); peg.material = texMat(s, "pegM", pegTex(s), 0, 0.8); peg.isPickable = false;
    const shaft = pbr(s, "chrome", "#deebed", .38, .31);
    const handle = pbr(s, "toolGrip", "#182332", .06);
    const stripe = pbr(s, "toolStripe", "#fbbb54");
    box("toolRail",.49,.046,.04,-.719,1.524,1.054,shaft);
    for(let i=0;i<6;i++) {
      const x=-.91+i*.076;
      const grip = add(rbox(s,"driver",.033,.125,.033,.012));
      grip.position.set(x,1.61,1.019); grip.material=handle;
      box("band",.033,.018,.033,x,1.65,1.019,stripe);
      box("clip",.043,.017,.052,x,1.528,1.031,handle);
      box("shaft",.006,.159+i*.01,.006,x,1.473-i*.005,1.019,shaft);
    }
    const shelf = add(rbox(s, "shelf", 2.2, 0.04, 0.3, 0.01)); shelf.position.set(0, 2.15, 1.0); shelf.material = pbr(s, "shelfM", "#8c8f94", 0.6, 0.45);
    ["#2f6fb3", "#d9d6cc", "#2f6fb3", "#d9d6cc", "#c9a227", "#2f6fb3", "#d9d6cc"].forEach((c, i) => { const b = add(rbox(s, "bin", 0.26, 0.17, 0.24, 0.012)); b.position.set(-0.9 + i * 0.3, 2.255, 1.0); b.material = pbr(s, "binM" + i, c, 0, 0.6); });
    const topM = texMat(s, "topM", woodTex(s), 0, 0.5), top = add(MeshBuilder.CreateBox("benchTop", { width: 2.2, height: 0.05, depth: 0.9 }, s)); top.position.set(0, 0.876, 0.45); top.material = topM; top.receiveShadows = true; top.isPickable = true; top.metadata = { kind: "bench" } satisfies Meta;
    const steel = pbr(s, "steelM", "#3a3e44", 0.7, 0.4);
    for (const [x, z] of [[-1.05, 0.04], [1.05, 0.04], [-1.05, 0.86], [1.05, 0.86]]) box("leg", 0.06, 0.85, 0.06, x, 0.425, z, steel);
    box("rail", 2.1, 0.05, 0.04, 0, 0.3, 0.86, steel); box("backPanel", 1.2, .47, .026, 0, .59, .795, steel);
    const mat = add(MeshBuilder.CreateGround("mat", {width: 1.25, height: .72}, s));
    mat.position.set(0, TOP, .42); mat.material = texMat(s, "matM", matTex(s), 0, .82);
    mat.receiveShadows = true; mat.metadata = { kind: "bench" } satisfies Meta;
    workshopDetails(s, shadows, envMeshes);
    const door = add(rbox(s, "door", 1.0, 2.1, 0.05, 0.01)); door.position.set(1.6, 1.05, -3.14); door.material = pbr(s, "doorM", "#59636d", 0.2, 0.6);
  const knob = add(MeshBuilder.CreateSphere("doorKnob", { diameter: 0.06, segments: 12 }, s)); knob.position.set(1.2, 1.0, -3.1); knob.material = pbr(s, "doorKnobM", "#c4c7cc", 1, 0.3);
  const co = label(s, "MERIDIAN INSTRUMENTS  ·  TEST & REPAIR", 2.4, 0.16, null); co.rotation.x = 0; co.position.set(0, 2.62, 1.09);
  return { shadows, envMeshes };
}
