import { Color3, Curve3, DynamicTexture, Mesh, MeshBuilder, Scene, StandardMaterial, TransformNode, Vector3 } from "@babylonjs/core";
import { contacts, type Contact } from "../../src/game/md20";

export function makeLead(scene: Scene, probe: TransformNode, red: boolean) {
  const side = red ? 1 : -1;
  const x = red ? .027 : .009;
  const id = red ? "red" : "black";
  const v = (x:number,y:number,z:number)=>new Vector3(x,y,z);
  const plastic = new StandardMaterial(id,scene);
  plastic.diffuseColor = Color3.FromHexString(red ? "#aa1710" : "#15151b");
  plastic.specularColor = new Color3(.09,.09,.09);
  const mount = new TransformNode(id+" lead",scene);
  function cylinder(name:string,pos:Vector3,r:number,h:number,face=false) {
    const m=MeshBuilder.CreateCylinder(name,{height:h,diameter:2*r,tessellation:24},scene);
    m.parent=mount;
    m.position.copyFrom(pos);
    if(face) m.rotation.x=Math.PI/2;
    m.material=plastic;
    m.isPickable=false;
    return m;
  }
  cylinder("plug",v(x,-.072,.027),.0058,.014,true);
  cylinder("elbow",v(x,-.075,.034),.0057,.016);
  for(let i=0;i<5;i++) cylinder("relief",v(x,-.083-i*.003,.034),.0048-i*.00045,.0023);
  cylinder("sleeve",v(x,-.09,.034),.0026,.017);

  const padX=(i:number)=>side*.078+(i-1)*.016;
  const base=MeshBuilder.CreateBox("terminal strip",{width:.049,height:.009,depth:.019},scene);
  base.parent=mount;
  base.position.set(side*.078,-.077,0);
  base.material=plastic;
  const labels=MeshBuilder.CreatePlane("pad labels",{width:.047,height:.008},scene);
  labels.parent=mount;
  labels.position.set(side*.078,-.077,.0096);
  labels.rotation.y=Math.PI;
  const panel=new StandardMaterial("pad panel",scene);
  const legend=new DynamicTexture("legend",{width:564,height:96},scene,true);
  legend.uScale=-1; legend.uOffset=1;
  const c=legend.getContext() as CanvasRenderingContext2D;
  c.fillStyle="#172337";c.fillRect(0,0,564,96);
  c.textAlign="center";c.font="bold 54px sans-serif";c.fillStyle="white";
  ["0 V","MID","+V"].forEach((name,i)=>c.fillText(name,90+i*192,66));
  legend.update();
  panel.disableLighting=true;
  panel.emissiveTexture=legend;
  labels.material=panel;
  labels.isPickable=false;
  base.isPickable=false;
  const brass=new StandardMaterial("pad",scene);
  brass.diffuseColor=Color3.FromHexString("#ac8142");
  contacts.forEach((node,i)=>{
    const pad=cylinder(node,v(padX(i),-.072,0),.005,.002);
    pad.material=brass;
    pad.metadata={lead:id,node};
    pad.isPickable=true;
    // Enlarge the target to include the visible front of each post.
    const target=MeshBuilder.CreateBox("pad target",{width:.015,height:.014,depth:.02},scene);
    target.parent=mount;
    target.position.set(padX(i),-.076,0);
    target.visibility=0;
    target.metadata={lead:id,node};
  });

  let cable: Mesh | undefined;
  return (node:Contact)=>{
    const px=node===null ? side*.078 : padX(contacts.indexOf(node));
    const y=node===null ? -.049 : -.071;
    probe.position.set(px,0,-y);
    const end=y+.145;
    const path=Curve3.CreateCatmullRomSpline([
      v(x,-.096,.034),v(x+side*.005,-.112,.034),v(side*.052,red?-.123:-.133,.022),
      v(side*.115,-.098,.003),v(side*.128,-.01,-.008),
      v(side*.12,.079,-.004),v(side*.103,end+.03,.001),
      v(px,end+.018,0),v(px,end,0)
    ],12).getPoints();
    cable=MeshBuilder.CreateTube(id+" cable",{path,radius:.0018,tessellation:10,updatable:true,instance:cable},scene);
    cable.parent=mount;
    cable.material=plastic;
    cable.isPickable=false;
  };
}
