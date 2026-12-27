// Six small scenes for the instrument bench. They deliberately exercise different coordinate systems.
import { landscape, pond } from "../material/valley.js";
import { vessel } from "../models/water.js";
import { glass } from "../view/vessel.js";
import { line, dot, label, box, group, brace } from "../view/draw.js";
import { arc, triangle, polyhedron } from "../view/geometry.js";
import { plane, camera } from "../models/plane.js";
import { axes, curve, shade, decimal } from "../view/plot.js";
import { density } from "../models/chance.js";
import { pebble } from "../material/stone.js";
import { arrange, morph, fractionBar } from "../view/algebra.js";
import { track, toss } from "../core/motion.js";

const air=landscape(), night=landscape();
const cone=vessel("cone",3,6), cylinder=vessel("cylinder",3,6);
const rise=track([0,0],[4,0.5],[8,0.5],[12,1],[13,1],[16,0]);
export function filling({ctx,w,h,p,m}) {
  air(ctx,w,h,"lake");
  pond(ctx,w,h,313,m.t,p);
  const fraction=m.at(rise);
  for(const [model,x] of [[cylinder,219],[cone,540]]) {
    const volume=model.volume(fraction*6);
    glass(ctx,{model,x,y:312,height:218,volume,tick:3,edge:"#123a42",color:"#00859e"});
    const text=decimal(100*volume/model.capacity,1)+" %";
    box(ctx,x-69,340,138,46,"#fff8e9eb",24);
    label(ctx,text,x,364,{color:p.ink,size:26,weight:600});
  }
  label(ctx,"Höhe  "+decimal(100*fraction,1)+" %",36,40,{color:p.ink,align:"left",size:26});
}
export function starlight({ctx,w,h,p,m}){
  night(ctx,w,h,"night",781);
  const phase=m.t*0.52;
  const x=153, y=181, r=106;
  const here=[x+r*Math.cos(phase),y-r*Math.sin(phase)];
  const xs=312, wave=plane([0,2*Math.PI],[-1,1],[xs,y-r,400,r*2]);
  line(ctx,[[x-r-12,y],[w-25,y]],"#fff2d196",1.3);
  line(ctx,[[x,y-r-15],[x,y+r+15]],p.ink,1.3);
  arc(ctx,[x,y],r,0,Math.PI*2,p.other,2.1);
  line(ctx,[[x,y],here],p.ink,3);
  line(ctx,[here,[xs,here[1]]],p.mark,2.4,[4,6]);
  line(ctx,[[xs,y-r-12],[xs,y+r+12]],p.ink,1.2);
  curve(ctx,wave,t=>Math.sin(phase-t),p.other,{width:3.6});
  dot(ctx,...here,7,p.mark);dot(ctx,xs,here[1],7,p.mark);
  label(ctx,"sin φ",xs+14,here[1]-22,{align:"left",color:p.mark,size:24});
  label(ctx,"Ein Umlauf",x,h-39,{size:25,color:p.ink,face:"Fraunces"});
  label(ctx,"Eine Periode",xs+200,h-39,{size:25,color:p.ink,face:"Fraunces"});
}
export function greenhouse({ctx,w,h,p,m}) {
  const box=plane([-4,4],[0,0.5],[65,68,w-125,h-126]);
  const z=1+0.96*m.range(2,7)-1.46*m.range(10,15);
  shade(ctx,box,density,-z,z,p.other+"61");
  axes(ctx,box,p,{dx:1,dy:0.1,xTitle:"z",yTitle:"Dichte",size:18});
  curve(ctx,box,density,p.ink,{width:4});
  for(const x of [-z,z]){
    line(ctx,[box.point(x,0),box.point(x,density(x))],p.mark,3,[4,4]);
    dot(ctx,...box.point(x,density(x)),5,p.mark);
  }
  label(ctx,"−"+decimal(z,2)+" ≤ z ≤ "+decimal(z,2),w/2,27,{size:25,color:p.mark});
}

const shed=[[-2,-1.3,0],[2,-1.3,0],[2,1.3,0],[-2,1.3,0],[-2,-1.3,1.5],[2,-1.3,1.5],[2,1.3,1.5],[-2,1.3,1.5],[-2,0,2.6],[2,0,2.6]];
export function cabin({ctx,w,h,p,m}){
  const cam=camera({center:[w/2,h*0.68],pitch:0.36,scale:69,yaw:-0.68+m.t*0.16});
  for(let i=-5;i<=5;i++) for(const a of [-1,1]) {
    const axis=j=>cam.project(a===1?[j,i,0]:[i,j,0]);
    line(ctx,[axis(-6),axis(6)],p.grid,1.4);
  }
  polyhedron(ctx,cam,shed,[[0,3,2,1],[0,1,5,4],[1,2,6,9,5],[2,3,7,6],[3,0,4,8,7],[4,5,9,8],[6,7,8,9]],
    p,{colors:[p.soft,p.paper,p.soft,p.paper,p.soft,"#c97945","#984829"]});
  const u=cam.project([-2,0,0]),v=cam.project([-2,0,2.6]);
  line(ctx,[u,v],p.other,3,[6,4]);
  dot(ctx,...v,6,p.other);
  label(ctx,"h",v[0]+14,(u[1]+v[1])/2,{size:28,color:p.other,face:"Fraunces"});
  label(ctx,"Ein Körper, viele Ansichten",30,34,{align:"left",size:24,color:p.ink,face:"Fraunces"});
}
export function rearrange({ctx,w,h,p,m}){
  const s=m.range(1,4)-m.range(12,15);
  const pos=(i,j)=>[216+j*69,78+i*67];
  let id=0;
  for(let i=0;i<3;i++) for(let j=0;j<4+i;j++){
    if(i===2 && j===5) continue;
    pebble(ctx,id++,...pos(i,j),32);
  }
  arc(ctx,pos(0,4),29,0,Math.PI*2,p.mark,2,[4,6]);
  pebble(ctx,14,...toss(pos(2,5),pos(0,4),30,s),32);
  const triple=terms=>arrange(ctx,terms.map((text,i)=>({text,id:i,color:i===1||i===3?p.mark:p.ink})),w/2,330,{size:41,gap:16});
  const a=triple(["4","+","5","+","6"]), b=triple(["5","+","5","+","5"]);
  const c=triple(["n − 1","+","n","+","n + 1"]);
  if(m.t<6 || m.t>11) morph(ctx,a,b,s,p);
  else morph(ctx,b,c,m.range(6,7)-m.range(10,11),p);
  brace(ctx,187,571,263,19,p.mark);
}
export function splitting({ctx,w,h,p,m}){
  const a=[155,55], b=[155,295], c=[475,295];
  triangle(ctx,[a,b,c],p,{names:["A","C","B"],size:23,right:1});
  const q=m.range(1,6);
  const foot=[270.2,141.4];
  line(ctx,[b,[b[0]+(foot[0]-b[0])*q,b[1]+(foot[1]-b[1])*q]],p.mark,3,[6,4]);
  group(ctx,{opacity:m.range(6,8)},()=>{
    dot(ctx,...foot,5,p.mark);
    label(ctx,"H",foot[0]+4,foot[1]-23,{size:24,color:p.mark});
    const angle=Math.atan2(c[1]-a[1],c[0]-a[0]);
    group(ctx,{x:foot[0],y:foot[1],angle},()=>line(ctx,[[15,0],[15,15],[0,15]],p.mark,2));
    label(ctx,"3",123,178,{size:28,color:p.ink});
    label(ctx,"4",309,327,{size:28,color:p.ink});
    label(ctx,"5",380,177,{size:28,color:p.ink});
    fractionBar(ctx,485,69,235,16,25,9,p);
    fractionBar(ctx,485,100,235,16,25,16,p,p.mark);
    label(ctx,"9 + 16 = 25",601,160,{color:p.ink,size:29,face:"Fraunces"});
  });
}
export const scenes=[
  ["Die alte Kerbe","tide",filling,5],["Vom Kreis zur Welle","night",starlight,4],
  ["Zwei Dreiecke","meadow",splitting,8],["Sichtbare und verdeckte Kanten","clay",cabin,1],
  ["Fläche als Wahrscheinlichkeit","dusk",greenhouse,7],["Die Mitte bleibt","linen",rearrange,8],
];
