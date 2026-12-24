import { Color3, Mesh, MeshBuilder, Vector3, Scene, StandardMaterial, ShadowGenerator } from "@babylonjs/core";
import { ctxTex, pbr, rbox, texMat, TOP } from "./kit";
import { peaks } from "./textures";

export function workshopDetails(s: Scene, shadows: ShadowGenerator, env: Mesh[]) {
  const dark = pbr(s,"graphite","#16202c",.18), alloy = pbr(s,"alloy","#acb6bd",.5);
  const white = pbr(s,"enamel","#c5cacf"), teal = pbr(s,"trim","#008783");
  const orange = pbr(s,"amber","#f09f33"), rubber = pbr(s,"rubber","#090e15");
  const light = new StandardMaterial("diffuser",s);
  light.disableLighting = true; light.emissiveColor = new Color3(1,.96,.84);
  function place(m: Mesh,x:number,y:number,z:number,material: Mesh["material"]) {
    m.position.set(x,y,z); m.isPickable=false; m.material=material; m.receiveShadows=true;
    env.push(m); return m;
  }
  function block(w:number,h:number,d:number,x:number,y:number,z:number,material:Mesh["material"],radius=0) {
    const mesh = radius ? rbox(s,"case",w,h,d,radius) : MeshBuilder.CreateBox("trim",{width:w,height:h,depth:d},s);
    return place(mesh,x,y,z,material);
  }
  function print(w:number,h:number,x:number,y:number,z:number,draw:(c:CanvasRenderingContext2D)=>void) {
    const texture=ctxTex(s,"screenPrint",1024,Math.round(1024*h/w),draw);
    return place(MeshBuilder.CreatePlane("print",{width:w,height:h},s),x,y,z,texMat(s,"ink",texture));
  }
  // Steel uprights, task rail and frosted sidelights.
  for(const side of [-1,1]) {
    block(.048,1.41,.06,side*1.055,1.59,.965,dark);
    block(1.48,1.95,.035,side*2.15,1.57,1.064,dark);
    for(let j=0;j<3;j++)block(.45,1.86,.025,side*2.15+(j-1)*.48,1.57,1.035,light);
    for(let j=0;j<12;j++)block(1.45,.019,.044,side*2.15,.76+j*.15,1,alloy);
    block(.043,.45,.055,side*.74,2.09,.78,dark);
    block(.043,.045,.33,side*.74,2.16,.9,dark);
  }
  block(1.65,.065,.15,0,1.88,.755,dark,.009);
  block(1.56,.014,.12,0,1.846,.746,light);
  block(2.1,.06,.055,0,1.2,1.036,alloy);
  block(2.1,.03,.06,0,1.2,1.032,dark);
  print(.76,.168,0,1.586,1.044,c=>{
    c.fillStyle="#151e30"; c.fillRect(0,0,1024,230);
    peaks(c,44,66,1.19); c.fillStyle="#edf4f5"; c.font="bold 70px system-ui"; c.fillText("MERIDIAN",275,113);
    c.font="bold 26px monospace"; c.fillText("I N S T R U M E N T S",279,157);
    c.fillStyle="#00c5be"; c.fillRect(729,38,4,150); c.font="bold 106px monospace"; c.fillText("03",809,151);
    c.font="bold 20px monospace"; c.fillText("TEST  BENCH",809,181);
  });
  // Coiled test leads on hooks and pull-out component stock.
  const crimson = pbr(s,"insulator","#d7422e");
  for(let i=0;i<3;i++) {
    const x=.55+i*.163;
    block(.024,.025,.108,x,1.744,1.036,alloy);
    const path=Array.from({length:65}, (_,j)=>{
      const angle=j*Math.PI/16;
      return new Vector3(x+.065*Math.sin(angle),1.55+.209*Math.cos(angle),1.011-.017*j/64);
    });
    place(MeshBuilder.CreateTube("patchCord",{path,radius:.005,tessellation:8},s),0,0,0,[teal,crimson,orange][i]);
  }
  for (const side of [-1,1]) {
    const x=.797*side;
    shadows.addShadowCaster(block(.41,.245,.19,x,1.027,.779,dark,.009));
    print(.389,.229,x,1.027,.682,c=>{
      c.fillStyle="#0a1824"; c.fillRect(0,0,1024,610);
      const parts=["FUSES","DIODES","LED","M3","CLIPS","M4","FASTON","LINKS","JST"];
      for(let i=0;i<9;i++){
        const u=7+(i%3)*340,v=5+Math.floor(i/3)*200;
        const gradient=c.createLinearGradient(0,v,0,v+185);
        gradient.addColorStop(0,"#536471");gradient.addColorStop(1,"#273845");
        c.fillStyle=gradient; c.fillRect(u,v,330,188);
        c.fillStyle="#dbdfd9"; c.fillRect(u+30,v+26,266,62);
        c.fillStyle="#182437";c.font="bold 37px monospace";c.fillText(parts[(i+(side>0?4:0))%9],u+58,v+71);
      }
    });
    for(let i=0;i<9;i++)block(.069,.009,.022,x+(i%3-1)*.129,1.008+(Math.floor(i/3)-1)*.076,.674,alloy);
  }
  // Drawer pedestals and recessed pulls.
  for(const side of [-1,1]) {
    const x=side*.807;
    block(.42,.76,.69,x,.45,.405,dark);
    for(let i=0;i<5;i++){
      block(.405,.14,.026,x,.16+.148*i,.053,i===4?teal:dark);
      block(.315,.013,.028,x,.204+.148*i,.033,alloy);
    }
  }
  block(2.18,.028,.018,0,.857,.002,dark);
  // Inactive equipment. No synthetic traces, readings or clickable controls.
  for(const scope of [true,false]){
    const x=scope?-.293:.28, w=scope ? .375 : .32, h=.18, y=TOP+.012+h/2, z=.678;
    for(const dx of [-1,1])block(.042,.014,.13,x+dx*w*.35,TOP+.006,z+.084,rubber);
    shadows.addShadowCaster(block(w,h,.205,x,y,z+.103,scope?white:dark,.012));
    print(w-.014,h-.014,x,y,z,c=>{
      c.fillStyle=scope?"#d6dcd9":"#253140"; c.fillRect(0,0,1024,600);
      c.fillStyle=scope?"#182634":"#edf2ed"; c.font="bold 24px monospace";
      c.fillText(scope?"MSO 204    /    DIGITAL OSCILLOSCOPE":"DP 302    /    DC POWER SUPPLY",29,38);
      c.fillStyle="#0a131b"; c.fillRect(24,61,570,291);
      const g=c.createLinearGradient(45,80,340,380);
      g.addColorStop(0,"#293d49");g.addColorStop(.58,"#101922");g.addColorStop(1,"#192832");
      c.fillStyle=g;c.fillRect(39,76,540,261);
      for(let i=0;i<5;i++){c.fillStyle="#55616a";c.fillRect(42+i*111,370,83,27);}
      c.fillStyle=scope?"#1b3746":"#c5d5db";c.font="bold 19px monospace";
      c.fillText(scope?"HORIZONTAL       TRIGGER":"VOLTAGE         CURRENT",655,48);
      for(let j=0;j<3;j++)for(let i=0;i<4;i++)c.fillRect(655+i*87,208+j*42,62,25);
      if(!scope)for(let i=0;i<25;i++)c.fillRect(40+i*21,445,7,47);
    });
    function control(dx:number,dy:number,r:number,material:Mesh["material"],depth:number) {
      const knob=MeshBuilder.CreateCylinder("control",{diameter:r*2,height:depth,tessellation:24},s);
      knob.rotation.x=Math.PI/2;
      place(knob,x+dx,y+dy,z-depth/2,material);
    }
    for(const dx of [.197,.376]){
      control(dx*w,.037,.019,scope?dark:alloy,.022);
      block(.002,.011,.002,x+dx*w,y+.047,z-.023,orange);
    }
    for(let i=0;i<3;i++){
      const dx=(.129+i*.123)*w;
      control(dx,-.052,.013,scope?[orange,teal,alloy][i]:[rubber,teal,orange][i],.012);
      control(dx,-.052,.007,scope?alloy:rubber,.014);
    }
  }
  // A physical job folder beside the active measurement area.
  block(.203,.008,.274,.485,TOP+.004,.373,dark,.003);
  const sheet=print(.187,.252,.485,TOP+.0084,.373,c=>{
    c.fillStyle="#e8e4d6";c.fillRect(0,0,1024,1400);
    peaks(c,69,100,1); c.fillStyle="#172638"; c.font="bold 57px system-ui";c.fillText("TEST & REPAIR",263,157);
    c.font="bold 78px monospace";c.fillText("WO-0001",70,324);
    c.font="38px monospace";c.fillText("PSU-5V    /    INSPECTION",70,401);
    for(let i=0;i<9;i++){c.fillRect(68,500+i*90,885,2);if(i<4)c.fillText("TP"+(i+1),84,560+i*90);}
    c.fillRect(260,500,2,360); c.fillRect(700,500,2,360);
  });
  sheet.rotation.x=Math.PI/2;
  block(.075,.006,.018,.485,TOP+.012,.495,alloy,.002);
}
