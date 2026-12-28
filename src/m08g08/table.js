import { group,line,polygon,dot,box } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { wood } from "../../shared/math/material/wood.js";
import { grain } from "../../shared/math/material/fibre.js";
import { mountainAir } from "../../shared/math/material/valley.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=463;
export const table=layer(W,H,g=>{
  wood(g,W,H,377);
  g.fillStyle=gradient(g.createRadialGradient(440,210,80,440,231,560),"#3b241433","#140c0bd1");g.fillRect(0,0,W,H);
  grain(g,9,71);
},1.5);
export function nail(ctx,[x,y]){
  ellipse(ctx,x+5,y+7,12,10);ctx.fillStyle="#1206038c";ctx.fill();
  dot(ctx,x,y,10,gradient(ctx.createRadialGradient(x-4,y-5,1,x,y,11),"#fffbe0","#e0a94c","#7a4a1a"),"#3f230e",1.4);
}
// The sheet is a rectangle. Its corner sits at p, two edges run through a and b.
export function sheet(ctx,p,a,b,{opacity=1,long=560,wide=420}={}){
  const unit=([x,y])=>{const l=Math.hypot(x-p[0],y-p[1]);return [(x-p[0])/l,(y-p[1])/l];};
  const [u,v]=[unit(a),unit(b)],at=(s,t)=>[p[0]+s*u[0]+t*v[0],p[1]+s*u[1]+t*v[1]];
  const pts=[p,at(long,0),at(long,wide),at(0,wide)];
  group(ctx,{opacity},()=>{
    group(ctx,{x:6,y:9},()=>polygon(ctx,pts,"#1206036b"));
    polygon(ctx,pts,gradient(ctx.createLinearGradient(...p,...at(260,260)),"#fffdf4","#fbf1d4","#efe0b8"),"#fffef8",1.4);
    for(let i=1;i<9;i++)line(ctx,[at(0,i*44),at(long,i*44)],"#5d8f9f2b",1.3);
    line(ctx,[at(26,0),at(26,26),at(0,26)],"#b8432e",3);
  });
}
export function pencil(ctx,[x,y],opacity=1){
  group(ctx,{x,y,angle:.7,opacity},()=>{
    polygon(ctx,[[4,6],[12,-20],[26,-14],[26,-120],[14,-124]],"#12060340");
    polygon(ctx,[[0,0],[-8,-22],[8,-22]],"#f0cf9a");polygon(ctx,[[0,0],[-2.6,-8],[2.6,-8]],"#22313a");
    polygon(ctx,[[-8,-22],[8,-22],[8,-116],[-8,-116]],gradient(ctx.createLinearGradient(-8,0,8,0),"#ffcf70","#e0962c","#a8641b"));
    polygon(ctx,[[-8,-116],[8,-116],[8,-130],[-8,-130]],"#b8432e");
  });
}
export const mark=(ctx,p,o=1,r=7,color="#fff3cf")=>{if(o>0)group(ctx,{opacity:o},()=>dot(ctx,...p,r,color,"#2b170b",2));};

const glaze=layer(420,420,g=>{
  g.translate(210,210);
  dot(g,0,0,200,gradient(g.createRadialGradient(-50,-60,20,0,0,205),"#fffdf2","#f4ead0","#d3c199"));
  dot(g,0,0,190,null,"#2f6f86",7);dot(g,0,0,180,null,"#2f6f8680",1.6);dot(g,0,0,128,null,"#b9a57a8c",2.4);dot(g,0,0,125,null,"#ffffff99",2);
  for(let i=0;i<18;i++)group(g,{angle:i*Math.PI/9},()=>{
    g.beginPath();g.moveTo(134,0);g.quadraticCurveTo(152,-15,173,0);g.quadraticCurveTo(152,15,134,0);g.fillStyle=i%3?"#3f8297":"#d3683f";g.fill();
    line(g,[[138,0],[168,0]],"#fff6dc99",1.4);dot(g,154*Math.cos(.175),154*Math.sin(.175),3.4,"#e0a23c");
  });
  const r=random(4);for(let i=0;i<120;i++){const a=r()*7,d=Math.sqrt(r())*198;dot(g,d*Math.cos(a),d*Math.sin(a),.5+r(),"#8a744a26");}
},2);
export function plate(ctx,[x,y],r,{angle=0,squash=1,shade=true}={}){
  if(shade){ellipse(ctx,x+8,y+13*squash,r*1.02,r*1.02*squash);ctx.fillStyle="#12060366";ctx.fill();}
  group(ctx,{x,y,sx:r/200,sy:r/200*squash},()=>group(ctx,{angle},()=>ctx.drawImage(glaze,-210,-210,420,420)));
}
const outside=layer(W,H,g=>{g.save();g.beginPath();g.rect(0,0,W,H);g.clip();mountainAir(g,W,H,"dawn",23);g.restore();},1.5);
export function balance(ctx,{t=0,calm=false}={}){
  ctx.drawImage(outside,0,0,W,H);
  const lean=calm?0:.018*Math.sin(t*2.2),y=190;
  polygon(ctx,[[434,y+4],[446,y+4],[453,H],[427,H]],gradient(ctx.createLinearGradient(427,0,453,0),"#f1c584","#b0713a","#5f3517"));
  group(ctx,{x:440,y,angle:lean},()=>{
    group(ctx,{},()=>{ellipse(ctx,0,9,236,46);ctx.fillStyle="#8d7a52";ctx.fill();ellipse(ctx,0,14,120,26);ctx.fillStyle="#6d5c3c";ctx.fill();});
    plate(ctx,[0,0],240,{angle:calm?.4:t*4.4,squash:.19,shade:false});
    dot(ctx,0,0,5,"#e0962c","#2b170b",1.5);
  });
  box(ctx,435,y+44,10,12,"#5f3517",3);
}
