import { path3 } from "./line-window.js";
import { spot3,planeGrid,vector3 } from "./space.js";
import { lineWindow } from "../models/line-window.js";
import { shadow3 } from "../models/space-frame.js";
import { group,line } from "./draw.js";

// Use separate parameters for an intersection. The connector is a gap
// at those parameters, not in general the shortest distance of the lines.
export function pair3(ctx,p,c,g,h,{ground=true,progress=[1,1],pins=[],directions=[],gap=0,
  shadows=0,inks=[p.mark,p.other],widths=[6.5,4.4],dashes=[[],[12,6]]}={}){
  const paths=[g,h].map(l=>lineWindow(l,c.box));
  if(ground)planeGrid(ctx,p,c,2,{edge:p.grid});
  for(const [i,w] of paths.entries()){
    if(!w||!progress[i])continue;
    const b=w.from+progress[i]*(w.to-w.from);
    if(shadows)group(ctx,{opacity:shadows},()=>{
      const shadow=t=>c.project(shadow3(w.at(t),2));
      line(ctx,[shadow(w.from),shadow(b)],inks[i],2,dashes[i]);
    });
    path3(ctx,c,w,inks[i],{b,width:widths[i],dash:dashes[i]});
    const v=directions[i];
    if(v)vector3(ctx,p,c,w.at(v[0]),w.at(v[1]),{width:7.5,head:23,ink:inks[i]});
  }
  const points=pins.map((t,i)=>t==null?null:paths[i]?.at(Number(t?.number?.()??t)));
  if(gap&&points[0]&&points[1])group(ctx,{opacity:gap},()=>{
    line(ctx,points.map(c.project),p.ink,3.8,[4,5]);
  });
  for(const [i,point] of points.entries())if(point)
    spot3(ctx,p,c,point,{ink:inks[i],r:i?7.5:11.5});
}
