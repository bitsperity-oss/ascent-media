import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,P=.4;
const oval=(ctx,x,y,rx,ry,color)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=color;ctx.fill();};
export const board=ground(W,H);
export const kitchen=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#2f4a52","#48666a","#6f8580");g.fillRect(0,0,W,H);
  for(let y=0;y<340;y+=56)for(let x=-(y/56%2)*44;x<W;x+=88)box(g,x+3,y+3,82,50,"#ffffff0c",7);
  g.fillStyle=gradient(g.createLinearGradient(0,350,0,H),"#c58f5c","#8a5a36");g.fillRect(0,350,W,H-350);line(g,[[0,350],[W,350]],"#e7bd8b",5);
  glow(g,200,40,330,.5,"255,226,170");grain(g,6,4);
},1.5);
// A pot seen slightly from above, its soup surface at (x,y) with half width r.
export function pot(ctx,x,y,r,t=0){
  const h=r*1.12,e=r*.3;
  group(ctx,{x,y},()=>{
    oval(ctx,0,h+e*.62,r*1.12,e*.8,"#2a1a1055");
    for(const s of [-1,1]){ctx.beginPath();ctx.ellipse(s*r*1.04,h*.3,r*.17,r*.12,0,0,7);ctx.lineWidth=r*.07;ctx.strokeStyle="#5f2f24";ctx.stroke();}
    ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(-r*.94,h);ctx.ellipse(0,h,r*.94,e*.8,0,Math.PI,0,true);ctx.lineTo(r,0);ctx.closePath();ctx.fillStyle=gradient(ctx.createLinearGradient(-r,0,r,0),"#8f4433","#d9745a","#b7563f","#74352a");ctx.fill();
    oval(ctx,0,0,r*1.03,e*1.06,"#efc7b2");oval(ctx,0,0,r*.96,e*.97,"#5a2a20");
    ctx.save();ctx.beginPath();ctx.ellipse(0,e*.1,r*.92,e*.86,0,0,7);ctx.clip();
    ctx.fillStyle=gradient(ctx.createLinearGradient(-r,0,r,0),"#e9a044","#f3c063","#d98a35");ctx.fillRect(-r,-e,2*r,2*e);
    const q=random(8);for(let i=0;i<22;i++){const a=q()*6.283+t*.35,d=Math.sqrt(q())*.84,k=q();oval(ctx,Math.cos(a)*d*r,Math.sin(a)*d*e+e*.1,r*(.05+.03*k),e*(.07+.05*k),["#e8703a","#7fa64a","#fff0bd"][i%3]);}
    ctx.restore();
  });
}
export function spoon(ctx,x,y,s=1,full=1){
  group(ctx,{x,y,sx:s,sy:s},()=>{line(ctx,[[22,-8],[176,-128]],"#8a6a48",15);line(ctx,[[22,-10],[174,-129]],"#d3a673",9);oval(ctx,0,0,36,22,"#b98a58");oval(ctx,0,-3,31,17,"#7a5534");if(full>0)group(ctx,{opacity:full},()=>{oval(ctx,0,-2,28,14,"#efb053");oval(ctx,-9,-4,6,4,"#e8703a");oval(ctx,9,-1,5,4,"#7fa64a");});});
}
export function person(ctx,x,y,s,color){dot(ctx,x,y-s*.62,s*.36,color);polygon(ctx,[[x-s*.46,y+s*.62],[x-s*.4,y-s*.02],[x-s*.18,y-s*.2],[x+s*.18,y-s*.2],[x+s*.4,y-s*.02],[x+s*.46,y+s*.62]],color);}
// Each poll really asks n people one after the other.
// Rounds towards the true share, so that 3,0 points off still counts as within 3.
export const bin=v=>{const d=(v-P)*250;return Math.sign(d)*Math.max(0,Math.ceil(Math.abs(d)-.5-1e-7))||0;};
export function polls(count,n,p,seed){const r=random(seed);return Array.from({length:count},()=>{let k=0;for(let i=0;i<n;i++)if(r()<p)k++;return k/n;});}
export { group,line,polygon,dot,box,label,glow };
