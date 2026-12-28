import { line,group,dot,arrow } from "./draw.js";
import { clipped } from "./plot.js";
import { rightMark,wedge } from "./angles.js";

// The local tangent and its quarter-turn share a unit basis. Angles
// must never be shown on a graph whose axes have unequal scales.
export function compassLines(ctx,p,g,basis,{normal=1,tangent=1,angle=false,point=true,
  length=0,ink=p.other,accent=p.mark,dash=[10,6],width=4.5,mark=true}={}){
  if(Math.abs(g.sx/g.sy-1)>1e-8)throw RangeError("Für Winkel beide Achsen gleich skalieren.");
  const center=g.point(basis.x,basis.y);
  const reach=2*Math.hypot(g.x1-g.x0,g.y1-g.y0);
  const at=(d,t)=>g.point(...basis.point(d*Math.cos(Math.PI*t/2),d*Math.sin(Math.PI*t/2)));
  clipped(ctx,g,()=>{
    if(tangent)line(ctx,[at(-reach*tangent,0),at(reach*tangent,0)],ink,width);
    if(normal>0)group(ctx,{opacity:Math.min(1,normal*6)},()=>{
      line(ctx,[at(-reach,normal),at(reach,normal)],accent,width,dash);
      if(normal===1&&mark)rightMark(ctx,p,at(1,0),center,at(1,1),{size:20,weight:2.6});
    });
    if(length){
      if(tangent)arrow(ctx,center,at(length,0),ink,width+1,14);
      if(normal>0)arrow(ctx,center,at(length,normal),accent,width+1,14);
    }
    if(angle&&basis.m){
      const base=at(1,-2*basis.angle/Math.PI);
      line(ctx,[center,at(reach,-2*basis.angle/Math.PI)],p.ink,1.9,[6,6]);
      wedge(ctx,p,base,center,at(1,0),{text:"α",r:49,distance:84,ink:p.ink,halo:p.paper});
    }
    if(point)dot(ctx,...center,7,p.glow,p.ink,2.4);
  });
}
