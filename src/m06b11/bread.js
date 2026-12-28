import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { wood } from "../../shared/math/material/wood.js";
import { loaf } from "../../shared/math/material/loaf.js";
import { grain } from "../../shared/math/material/fibre.js";

export const W=880,H=463;
export const bread=loaf();
export const table=layer(W,H,g=>{
  wood(g,W,H,208);g.fillStyle=gradient(g.createRadialGradient(440,200,60,440,231,580),"#2c1a1026","#140b08cc");g.fillRect(0,0,W,H);
  g.save();g.shadowColor="#00000080";g.shadowBlur=18;g.shadowOffsetY=8;box(g,46,64,788,230,"#d9a566",26);g.restore();
  g.save();g.beginPath();g.roundRect(46,64,788,230,26);g.clip();g.translate(46,64);wood(g,788,230,555);
  g.fillStyle="#ffe3ad52";g.fillRect(0,0,788,230);g.restore();box(g,46,64,788,230,null,26,"#7b4a22");grain(g,9,3);
},1.5);
export const cloth=layer(W,H,g=>{
  g.fillStyle=gradient(g.createRadialGradient(330,210,40,440,231,600),"#26505a","#143440","#0a1c26");g.fillRect(0,0,W,H);grain(g,8,31);
},1.4);
export function moon(ctx,x,y,r){dot(ctx,x,y,r*2.4,gradient(ctx.createRadialGradient(x,y,r*.6,x,y,r*2.4),"#ffeeb84d","#ffeeb800"));dot(ctx,x,y,r,"#ffefc2");dot(ctx,x+r*.42,y-r*.12,r*.86,"#3a2718");}
// Halves, quarters, eighths fill the square. Every next piece takes half of the free place.
export function pieces(x,y,size,n){
  const out=[];let a=x,b=y,w=size,h=size;
  for(let i=0;i<n;i++){
    if(i%2===0){out.push([a,b,w/2,h]);a+=w/2;w/=2;}else{out.push([a,b,w,h/2]);b+=h/2;h/=2;}
  }
  return {out,rest:[a,b,w,h]};
}
const crusts=["#e9a24a","#d98b3a","#f0b863","#cf7a34","#eaa95a"];
export function crumb(ctx,[x,y,w,h],i){
  box(ctx,x,y,w,h,gradient(ctx.createLinearGradient(x,y,x+w,y+h),"#f8d79a",crusts[i%5]),Math.min(4,w/6),"#7b431c");
}
export { group,line,polygon,dot,box,label };
