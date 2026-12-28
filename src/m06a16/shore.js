import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { cottage } from "../../shared/math/material/cottage.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=463;
const FAR=196,ROPE=262;
export const spot=i=>845-i*89;
const night=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,FAR),"#0a1230","#1c2f58","#3d5078");g.fillRect(0,0,W,FAR+2);
  const r=random(27);
  for(let i=0;i<150;i++)dot(g,r()*W,r()**1.3*150,.5+r()*1.2,i%5?"#fff6d8a6":"#ffffff");
  const ridge=(base,high,seed,color)=>{const q=random(seed),p=[[-5,FAR+2]];for(let x=-5;x<=W+10;x+=15)p.push([x,base-high*(.5+.5*Math.sin(x*.011+seed))-q()*5]);p.push([W+10,FAR+2]);polygon(g,p,color);};
  ridge(162,46,3,"#26385c");ridge(182,28,8,"#1b2b49");
  for(const [x,s,c] of [[150,.52,"#8c4a35"],[196,.6,"#6d5a3a"],[262,.5,"#7a3f3a"],[322,.58,"#8c4a35"],[602,.56,"#6d5a3a"],[660,.5,"#8c4a35"]])cottage(g,[x,FAR-6],{size:s,roof:c,light:1});
  g.fillStyle=gradient(g.createLinearGradient(0,FAR,0,H),"#2a4168","#142746","#0a1730");g.fillRect(0,FAR,W,H-FAR);
  for(const x of [150,196,262,322,602,660])for(let k=0;k<9;k++)line(g,[[x-9+r()*6,FAR+5+k*6],[x+3+r()*8,FAR+5+k*6]],"#ffd87a"+["66","59","4d","40","36","2b","21","17","0d"][k],2);
  for(let i=0;i<120;i++){const v=r(),y=FAR+4+v**1.3*200,x=r()*W;line(g,[[x,y],[x+12+40*v,y]],"#a9c4e01c",1+v);}
  grain(g,8,5);
},1.5);
export function shore(ctx){ctx.drawImage(night,0,0,W,H);}
export function rope(ctx,states,{t=0,calm=false,values=0,digits=0}={}){
  // The near bank carries the line of lanterns.
  polygon(ctx,[[-5,H],[-5,424],[220,414],[520,420],[W+5,410],[W+5,H]],gradient(ctx.createLinearGradient(0,410,0,H),"#1d3a35","#0b1d20"));
  for(const x of [3,W-3])line(ctx,[[x,ROPE-26],[x,424]],"#6d4a30",9);
  line(ctx,Array.from({length:45},(_,i)=>[i*20,ROPE-20+7*Math.sin(Math.PI*i/44)]),"#c9a26c",3);
  for(let i=0;i<10;i++){
    const x=spot(i),y=ROPE+24+(calm?0:1.5*Math.sin(t*1.2+i)),on=states[i]??0;
    line(ctx,[[x,ROPE-14],[x,y-24]],"#c9a26c",2);
    if(on>0)group(ctx,{opacity:on},()=>{dot(ctx,x,y,62,gradient(ctx.createRadialGradient(x,y,6,x,y,62),"#ffc65c99","#ffc65c00"));dot(ctx,x,y+118,40,gradient(ctx.createRadialGradient(x,y+118,2,x,y+118,40),"#ffc65c40","#ffc65c00"));});
    polygon(ctx,[[x-15,y-18],[x,y-31],[x+15,y-18]],"#5b3f2a");
    box(ctx,x-14,y-18,28,40,on>.5?"#ffe08c":"#23304a",5,"#5b3f2a");
    if(on>0)group(ctx,{opacity:on},()=>{box(ctx,x-14,y-18,28,40,gradient(ctx.createLinearGradient(0,y-18,0,y+22),"#fff4c4","#ffb648"),5,"#5b3f2a");dot(ctx,x,y+3,7,"#ffffff");});
    line(ctx,[[x,y-18],[x,y+22]],"#5b3f2a",2);
    if(values>0)group(ctx,{opacity:Math.min(1,Math.max(0,values*10-i))},()=>label(ctx,String(2**i),x,y+62,{size:33,color:on>.5?"#ffd878":"#b9c8de",weight:700}));
  }
}
export function bits(n){return Array.from({length:10},(_,i)=>n>>i&1);}
// A small machine whose lamps count along.
export function computer(ctx,n){
  box(ctx,236,250,408,24,"#1a2436",8,"#66789a");
  box(ctx,262,50,356,204,gradient(ctx.createLinearGradient(0,50,0,254),"#3a4a66","#1b263b"),16,"#8ea2c2");
  box(ctx,280,68,320,168,"#081424",8,"#2c3d5a");
  for(let j=0;j<6;j++)for(let i=0;i<12;i++){const on=(n*(j+3)+i*i*7+j*13)>>(i%5)&1;dot(ctx,303+i*25,90+j*25,7.5,on?"#ffd36b":"#1d3150");}
}
