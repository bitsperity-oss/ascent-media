import { corner,polar,unit,minus,plus,times } from "../models/geometry.js";
import { group,label,line,polygon } from "./draw.js";
import { arc } from "./geometry.js";

// Endpoints determine a signed sweep, including for a corner straddling ±π.
// Equal angle marks can use different radii but always repeat the arc count.
export function wedge(ctx,p,a,o,b,{r=41,ink=p.mark,arcs=1,t=1,text,offset=23,size=26,fill=.22,
    distance=r+offset,weight=3,opacity=1,halo}={}){
  const c=corner(a,o,b);
  if(!c.size||t<=0)return c;
  const end=c.start+c.sweep*t;
  group(ctx,{opacity},()=>{
    if(fill)group(ctx,{opacity:fill},()=>{
      const count=Math.ceil(Math.abs(c.sweep)*18);
      polygon(ctx,[o,...Array.from({length:count+1},(_,i)=>polar(o,r,c.start+t*c.sweep*i/count))],ink);
    });
    for(let i=0;i<arcs;i++)arc(ctx,o,r-i*6,c.start,end,ink,weight);
    if(text&&t===1)label(ctx,text,...polar(o,distance,c.mid),{color:ink,size,halo});
  });
  return c;
}
export function rightMark(ctx,p,a,o,b,{size=19,ink=p.ink,weight=2}={}){
  const u=times(unit(minus(a,o)),size),v=times(unit(minus(b,o)),size);
  line(ctx,[plus(o,u),plus(plus(o,u),v),plus(o,v)],ink,weight);
}
export function parallelMark(ctx,a,b,color,{count=1,size=12,t=.5}={}){
  const d=minus(b,a),center=plus(a,times(d,t));
  group(ctx,{x:center[0],y:center[1],angle:Math.atan2(d[1],d[0])},()=>{
    for(let i=0;i<count;i++){
      const x=(i-(count-1)*.5)*size*.75;
      line(ctx,[[x-size,-size],[x,0],[x-size,size]],color,2.7);
    }
  });
}
