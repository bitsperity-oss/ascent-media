import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { FISH,MARKED } from "./catch.js";

export const W=880,H=463;
const shore=k=>Array.from({length:73},(_,i)=>{const a=i*Math.PI/36,r=1+.05*Math.sin(3*a+1)+.035*Math.sin(5*a);return [440+410*k*r*Math.cos(a),231+205*k*r*Math.sin(a)];});
const pond=layer(W,H,g=>{
  g.fillStyle=gradient(g.createRadialGradient(440,231,150,440,231,560),"#4d7a4b","#2f5a3c","#1b3a2b");g.fillRect(0,0,W,H);
  const r=random(5);for(let i=0;i<900;i++){const x=r()*W,y=r()*H;line(g,[[x,y],[x+r()*5-2,y-3-r()*6]],i%3?"#9fbf6a40":"#12291f59",1.5);}
  polygon(g,shore(1.03),"#d9bf8a");polygon(g,shore(1),gradient(g.createRadialGradient(440,231,30,440,231,420),"#1a5a72","#1f6d80","#3d9a98"));
  for(let i=0;i<40;i++){const x=150+r()*580,y=70+r()*320;line(g,[[x,y],[x+18+r()*34,y]],"#d8fff51f",2);}
  grain(g,8,2);
},1.5);
export const board=layer(W,H,g=>{g.fillStyle=gradient(g.createRadialGradient(440,190,60,440,231,620),"#1f5160","#123644","#091f2a");g.fillRect(0,0,W,H);grain(g,8,40);},1.4);
export function water(ctx){ctx.drawImage(pond,0,0,W,H);}
// A fish seen from above. The mark is a bright spot on its back.
export function fish(ctx,x,y,angle,{size=1,mark=0,swing=0,color="#bfe0dd"}={}){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size);
  ctx.beginPath();ctx.moveTo(9,0);ctx.quadraticCurveTo(3,-4.6,-6,-.8);ctx.lineTo(-11,-3.6+swing);ctx.lineTo(-10,swing);ctx.lineTo(-11,3.6+swing);ctx.lineTo(-6,.8);ctx.quadraticCurveTo(3,4.6,9,0);
  ctx.fillStyle=color;ctx.fill();
  if(mark>0){ctx.globalAlpha*=mark;ctx.beginPath();ctx.arc(1,0,4.6,0,7);ctx.fillStyle="#ff8a3c";ctx.fill();ctx.lineWidth=1.3;ctx.strokeStyle="#fff1cf";ctx.stroke();}
  ctx.restore();
}
const r=random(33),school=Array.from({length:FISH},(_,i)=>{const q=Math.sqrt(r())*.86,a=r()*6.283;return {x:440+392*q*Math.cos(a),y:231+190*q*Math.sin(a),o:r()*6.283,v:.12+r()*.16,w:6+r()*12,s:.8+r()*.45};});
export function shoal(ctx,t,mark,{still=false}={}){
  for(let i=FISH-1;i>=0;i--){const f=school[i],a=still?f.o:f.o+t*f.v*(i%2?1:-1),dir=i%2?1:-1;
    fish(ctx,f.x+f.w*Math.cos(a),f.y+f.w*Math.sin(a),a+dir*Math.PI/2,{size:f.s,mark:i<MARKED?mark(i):0,swing:still?0:1.6*Math.sin(t*7+i),color:i%4?"#a9d3d0":"#d3ebe2"});}
}
export { group,line,box,label,dot,ellipse };
