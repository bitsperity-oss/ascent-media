import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { wood } from "../../shared/math/material/wood.js";
import { grain } from "../../shared/math/material/fibre.js";
import { plucks } from "./notes.js";

export const W=880,H=463,X=80,CM=8;
export const at=cm=>X+cm*CM;
export const bench=layer(W,H,g=>{
  g.fillStyle=gradient(g.createRadialGradient(440,190,60,440,231,620),"#2b3650","#182238","#0b1222");g.fillRect(0,0,W,H);grain(g,8,44);
},1.4);
const body=layer(840,150,g=>{
  g.save();g.beginPath();g.roundRect(8,14,824,122,30);g.clip();g.translate(8,14);wood(g,824,122,771);
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,122),"#ffdf9c70","#c77a3a30","#3a1a0c90");g.fillRect(0,0,824,122);g.restore();
  box(g,8,14,824,122,null,30,"#e7b46d");
  dot(g,640,75,33,"#1c0f0a","#e7b46d",3);dot(g,640,75,39,null,"#6d3c1c",2);
},1.6);
export function wooden(ctx,y){ctx.save();ctx.shadowColor="#00000090";ctx.shadowBlur=22;ctx.shadowOffsetY=10;ctx.drawImage(body,20,y-75,840,150);ctx.restore();for(const x of [X,at(90)])box(ctx,x-5,y-38,10,76,"#f3e2bd",4,"#6b4a2a");}
// The string swings after each pluck of its own length and comes to rest.
export function string(ctx,y,cm,time,{calm=false,color="#ffe9b0",dim=.35,size=1}={}){
  const last=plucks.findLast(([t,...parts])=>t<=time&&parts.includes(cm)),dt=last?time-last[0]:9;
  const a=(calm?(dt<2?.6:0):Math.exp(-1.25*dt))*20*size,end=at(cm);
  if(cm<90)line(ctx,[[end,y],[at(90),y]],"#e9d9b4"+Math.round(dim*255).toString(16).padStart(2,"0"),2.4);
  const curve=k=>Array.from({length:49},(_,i)=>[X+(end-X)*i/48,y+k*a*Math.sin(Math.PI*i/48)]);
  if(a>.4){
    polygon(ctx,[...curve(1),...curve(-1).reverse()],color+"33");
    for(const k of [-1,-.55,.55,1])line(ctx,curve(k),color+"66",1.6);
    line(ctx,curve(calm?.8:Math.cos(time*46)),color,3.4);
  }else line(ctx,[[X,y],[end,y]],color,3.4);
}
export function bridge(ctx,cm,y,opacity=1){
  group(ctx,{x:at(cm),y,opacity},()=>{polygon(ctx,[[-13,34],[0,-5],[13,34]],"#f3e2bd","#5b3a20",2);dot(ctx,0,-3,5,"#fffaf0","#5b3a20",2);});
}
export function fraction(ctx,a,b,x,y,color,size=52){
  const s={face:"Fraunces",size,color};
  label(ctx,a,x,y-size*.62,s);line(ctx,[[x-size*.5,y],[x+size*.5,y]],color,3.6);label(ctx,b,x,y+size*.68,s);
}
export { group,line,box,label,dot };
