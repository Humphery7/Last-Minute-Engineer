import { ArcRotateCamera, Color3, Color4, DirectionalLight, DynamicTexture, Engine, HemisphericLight, ImportMeshAsync, MeshBuilder, Scene, StandardMaterial, Vector3 } from "@babylonjs/core";
import "@babylonjs/loaders/glTF";
import stops from "./stops.json";
import { WorkerBackend } from "../../src/simulation/client";
import { measureJig, contacts, type Contact, type DcRange } from "../../src/game/md20";
import { makeLead } from "./leads";

const canvas = document.querySelector("canvas")!;
const engine = new Engine(canvas, true, { preserveDrawingBuffer: true }, true);
const scene = new Scene(engine);
scene.useRightHandedSystem = true;
scene.clearColor = new Color4(0, 0, 0, 0);
const camera = new ArcRotateCamera("inspection", Math.PI / 2, Math.PI / 2, .38, Vector3.Zero(), scene);
camera.minZ = .001;
camera.maxZ = 5;
camera.lowerRadiusLimit = .085;
camera.upperRadiusLimit = .8;
camera.wheelDeltaPercentage = .08;
camera.attachControl(canvas, true);
new HemisphericLight("fill", new Vector3(0,1,0), scene).intensity = 1.1;
new DirectionalLight("key",new Vector3(.45,-.5,-1),scene).intensity = 2.4;
new DirectionalLight("rim",new Vector3(-1,.1,1),scene).intensity = 2;
engine.runRenderLoop(()=>scene.render());

const status = document.querySelector("#status")!;
const select = (name:string)=>document.querySelector<HTMLSelectElement>("#"+name)!;
const red=select("red"), black=select("black"), source=select("source"), mode=select("selector");
const sim=new WorkerBackend();

// Seven-segment print, from top clockwise with the centre bar last.
const segments = ["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];
function drawDigits(c:CanvasRenderingContext2D, text:string) {
  function bar(x:number,y:number,vertical=false) {
    c.save();
    c.translate(x,y);
    if(vertical)c.rotate(Math.PI/2);
    c.beginPath();
    c.moveTo(-53,0); c.lineTo(-40,-13); c.lineTo(40,-13);
    c.lineTo(53,0); c.lineTo(40,13); c.lineTo(-40,13);
    c.closePath(); c.fill();
    c.restore();
  }
  const positions=[[0,-116],[58,-58],[58,58],[0,116],[-58,58],[-58,-58],[0,0]];
  let x=824;
  for(const digit of [...text].reverse()) {
    if(digit===".") {
      c.beginPath(); c.arc(x+60,369,15,0,Math.PI*2); c.fill();
      x-=34;
    } else if(digit==="-") bar(x+16,254);
    else {
      for(const segment of segments[Number(digit)]) {
        const [dx,dy]=positions[segment.charCodeAt(0)-97];
        bar(x+dx,254+dy,dx!==0);
      }
      x-=150;
    }
  }
}

function createDisplay() {
  const screen=MeshBuilder.CreatePlane("live LCD",{width:.068,height:.033},scene);
  screen.position.set(0,.052,.02068);
  screen.rotation.y=Math.PI;
  const material=new StandardMaterial("LCD print",scene);
  const texture=new DynamicTexture("LCD",{width:1024,height:496},scene,true);
  // Babylon's plane faces -Z. Correct the horizontal UV after turning it toward +Z.
  texture.uScale=-1;
  texture.uOffset=1;
  material.disableLighting=true;
  material.emissiveTexture=texture;
  material.emissiveColor=Color3.Black();
  material.diffuseColor=Color3.Black();
  material.specularColor=Color3.Black();
  screen.material=material;
  const c=texture.getContext() as CanvasRenderingContext2D;
  return (text:string,range?:number)=>{
    c.fillStyle="#b4c4ad";c.fillRect(0,0,1024,496);
    c.fillStyle="#131f1c";c.textAlign="center";
    if(range){
      c.font="bold 53px sans-serif";
      c.fillText("DC",87,83);
      c.fillText(range+" V",870,83);
      c.font="bold 82px sans-serif";
      c.fillText("V",950,330);
    }
    if (/^-?\d+\.\d+$/.test(text)) {
      drawDigits(c,text);
    } else {
      c.font="bold 185px monospace";
      c.fillText(text,range?460:512,345,850);
    }
    texture.update();
  };
}

async function start() {
  const asset = await ImportMeshAsync("/models/md20/MD20.glb",scene);
  const part = (name:string) => asset.transformNodes.find(node=>node.name===name)!;
  const selector = part("Selector"), stand = part("Stand");
  selector.rotationQuaternion = stand.rotationQuaternion = null;
  const moveBlack=makeLead(scene,part("BlackProbe"),false);
  const moveRed=makeLead(scene,part("RedProbe"),true);
  const display=createDisplay();
  function view(alpha:number, radius:number, y=0) {
    camera.setTarget(new Vector3(0,y,0));
    camera.alpha=alpha;
    camera.beta=Math.PI/2;
    camera.radius=radius;
  }
  const front=()=>view(Math.PI/2,Math.max(.38,.37/engine.getAspectRatio(camera)),-.006);
  front();
  window.addEventListener("resize",()=>{ engine.resize();front(); });
  const bind=(id:string,action:()=>void)=>document.getElementById(id)!.onclick=action;
  bind("front",front);
  bind("dial",()=>view(Math.PI/2,.167,-.017));
  bind("rear",()=>view(-Math.PI/2,.39));
  bind("stand",()=>{
    stand.rotation.x=stand.rotation.x ? 0 : 1.05;
    view(-.69,.395);
  });

  for(const input of [red,black]) {
    contacts.forEach((node,i)=>input.add(new Option(["0 V","MID","+V"][i],node)));
    input.add(new Option("Lift",""));
  }
  red.value="supply";
  const contact=(input:HTMLSelectElement):Contact=>contacts.find(n=>n===input.value)??null;
  const functions=["OFF","2 V DC","20 V DC","200 V DC","20 V AC","200 V AC","Diode","Continuity"];
  stops.forEach(([,label],i)=>{
    mode.add(new Option(functions[i]??label+(i<=12?" A":" Ω"), String(i)));
  });
  mode.selectedIndex=2;
  let sequence=0;
  async function refresh() {
    const id=++sequence;
    const i=mode.selectedIndex;
    selector.rotation.y=-Number(stops[i][0])*Math.PI/180;
    const a=contact(red), b=contact(black);
    moveRed(a); moveBlack(b);
    if(i===0 || i>3) {
      display(i ? "N/A" : "");
      status.textContent=i ? "Unsupported function · select DC voltage" : "Power off";
      return;
    }
    const range=Number(stops[i][1]) as DcRange;
    display("----");
    status.textContent="Measuring…";
    const result=await measureJig(sim,source.selectedIndex===0?5:12,range,a,b);
    if(id!==sequence)return;
    display(result.text,range);
    status.textContent=result.volts!==null ? result.text+" V DC" :
      result.text==="LEAD" ? "Probe lifted" : result.text==="OL" ? "Overrange · select a higher range" : "Simulation error";
  }
  function turn() {
    mode.selectedIndex=(mode.selectedIndex+1)%stops.length;
    void refresh();
  }
  bind("range",turn);
  bind("swap",()=>{
    [red.value,black.value]=[black.value,red.value];
    void refresh();
  });
  for(const input of [red,black,source,mode])input.onchange=refresh;
  // Treat each release independently, including fast successive pad changes.
  let press: PointerEvent | null = null;
  canvas.addEventListener("pointerdown",e=>{ press=e.isPrimary && e.button===0 ? e : null; });
  canvas.addEventListener("pointercancel",()=>{ press=null; });
  canvas.addEventListener("pointerup",e=>{
    const start=press;
    press=null;
    if(!start || start.pointerId!==e.pointerId || Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>5) return;
    const rect=canvas.getBoundingClientRect();
    const mesh=scene.pick(e.clientX-rect.left,e.clientY-rect.top)?.pickedMesh;
    if(mesh?.isDescendantOf(selector)) turn();
    else if(mesh?.metadata?.lead) {
      select(mesh.metadata.lead).value=mesh.metadata.node;
      void refresh();
    }
  });
  await refresh();
}
start().catch(error=>{status.textContent=String(error); console.error(error)});
