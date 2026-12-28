import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,night,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const board=ground(W,H),sky=night(W,H,{seed:44,stars:150});
export const EDGE=330,TOP=330;
export const cliff=layer(W,H,g=>{
  g.drawImage(sky,0,0,W,H);
  polygon(g,[[EDGE,TOP],[W,H-70],[W,H],[EDGE,H]],gradient(g.createLinearGradient(EDGE,TOP,W,H),"#1c2b5200","#33487c55"));
  const r=random(9),p=[[0,TOP],[EDGE,TOP]];for(let y=TOP+16;y<H+20;y+=18)p.push([EDGE-10-(y-TOP)*.16-r()*16,y]);p.push([0,H+20]);
  polygon(g,p,gradient(g.createLinearGradient(0,TOP,0,H),"#8d7b68","#54493f","#2b2523"));
  line(g,[[0,TOP],[EDGE,TOP]],"#e2cfa9",4);
  g.save();g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(let i=0;i<26;i++){const x=r()*EDGE,y=TOP+14+r()*110;line(g,[[x,y],[x+20+r()*50,y+5+r()*8]],"#2b252366",2.5);}g.restore();
  grain(g,5,3);
},1.5);
const tones=["#e8b26a","#d99a55","#efc583","#cf8b4d"];
export function brick(ctx,x,y,w,h,k,angle=0){
  group(ctx,{x,y,angle},()=>{box(ctx,-w,-h,w,h,tones[k%4],Math.min(5,h/5),h>9?"#6a4322":undefined);if(h>12)line(ctx,[[-w+7,-h+6],[-7,-h+6]],"#fff0cf88",2.5);});
}
// How far the k-th block from the top reaches past the edge when n lie there.
export function reach(k,n){let s=0;for(let i=k;i<=n;i++)s+=.5/i;return s;}
export { group,line,polygon,dot,box,label,glow };
