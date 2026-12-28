import { group,line,polygon,dot,label } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { night,glow } from "../../shared/math/view/night.js";
import { mix } from "../../shared/math/core/numbers.js";

export const W=880,H=463;
export const sky=night(W,H,{seed:13,stars:120});
export const hill=x=>1/(1+x*x);
// n summands of 1 − x² + x⁴ − …
export const chain=(x,n)=>{let s=0,p=1;for(let i=0;i<n;i++){s+=p;p*=-x*x;}return s;};
// rise = 0 looks along the ground, 1 looks down on the plane beside the path.
export const view=rise=>({s:mix(200,152,rise),base:mix(350,322,rise),deep:.52*rise,skew:.42*rise,high:mix(205,118,rise)});
export const place=(v,x,y=0,h=0)=>[440+x*v.s+y*v.s*v.skew,v.base-y*v.s*v.deep-h*v.high];
const xs=Array.from({length:121},(_,i)=>-2.4+i*.04);
const rows=Array.from({length:39},(_,i)=>1.9-i*.1);
// |1/(1+z²)| over z = x+iy. soft < 1 keeps the towers low; the path y = 0 is never touched by it.
function height(x,y,soft){
  const a=1+x*x-y*y,b=2*x*y,e=soft*Math.min(1,Math.abs(y)*1.6);
  return Math.min(9,1/Math.sqrt(a*a+b*b+e*e+1e-6));
}
export function land(ctx,rise,towers){
  const v=view(rise),soft=mix(1.5,.03,towers);
  for(const row of rows){
    const y=Math.abs(row)<1e-6?0:row,path=y===0,o=path?1:rise*(1-Math.max(0,Math.abs(y)-1.3)/.75);
    if(o<=0)continue;
    const p=xs.map(x=>place(v,x,y,height(x,y,soft))),b=place(v,0,y)[1];
    group(ctx,{opacity:o},()=>{
      if(rise>.02)polygon(ctx,[...p,[p.at(-1)[0],b+9],[p[0][0],b+9]],"#0d1a38");
      line(ctx,p,path?"#ffd67a":gradient(ctx.createLinearGradient(0,b,0,b-330),"#3a7f98","#74c9cf","#c8f0dd","#ffe6ae","#ffffff"),path?5.5:1.7);
    });
  }
}
export { group,line,polygon,dot,label,glow };
