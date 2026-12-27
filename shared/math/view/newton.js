import { slopeLine } from "./rates.js";
import { arrow,dot,line } from "./draw.js";
import { clipped } from "./plot.js";
import { interpolate } from "../models/plane.js";

// First find the zero of the tangent. Only the vertical return is an
// evaluation of the original function at the predicted position.
export function newtonTrace(ctx,p,g,f,s,{tangent=1,walk=1,back=1,ink=p.other,guides=true}={}){
  const x=s.x.number(),y=s.y.number(),slope=s.slope.number();
  const a=g.point(x,y),b=g.point(x,0);
  const next=s.next?.number();
  const c=s.kind==="step"?g.point(next,0):null;
  const d=c?g.point(next,f.value(next)):null;
  if(tangent)slopeLine(ctx,p,g,[x,y],slope,{progress:tangent,ink,width:3,dash:[8,6]});
  clipped(ctx,g,()=>{
    if(guides)line(ctx,[a,b],p.ink+"95",2,[5,6]);
    if(c){
      if(walk)arrow(ctx,a,interpolate(a,c,walk),ink,4.7,14);
      if(back)arrow(ctx,c,interpolate(c,d,back),p.mark,4,12);
      if(walk===1)dot(ctx,...c,7,p.glow,p.ink,2.4);
      if(back===1)dot(ctx,...d,6,p.mark,p.paper,2);
    }
    dot(ctx,...a,8,ink,p.paper,2);
  });
  return {a,b,c,d};
}
