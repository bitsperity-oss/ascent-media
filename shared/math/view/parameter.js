import { ticks } from "../models/plane.js";
import { decimal } from "./plot.js";
import { dot,line,label } from "./draw.js";

// Model space and the parameter ruler never share a metric. The same t
// can drive a clock, several paths and an accessible pair of controls.
export function parameterAxis([a,b],{x=78,y=316,w=600}={}){
  if(!(b>a&&w>0))throw RangeError("Leere Skala");
  const at=t=>x+w*(t-a)/(b-a);
  const read=X=>a+(b-a)*(X-x)/w;
  function paint(ctx,p,{step=1,span,now,ink=p.mark,name="t",size=25,number=decimal,handle=8}={}){
    line(ctx,[[x,y],[x+w,y]],p.ink,2.1);
    if(span){
      const X=at(span[0]),Y=at(span[1]);
      line(ctx,[[X,y],[Y,y]],ink,8);
      for(const u of [X,Y])dot(ctx,u,y,handle,ink,p.paper,1.8);
    }
    for(const n of ticks(a,b,step)){
      const u=at(n);
      line(ctx,[[u,y+10],[u,y+14]],p.ink,2.1);
      label(ctx,number(n),u,y+size+7,{size,color:p.ink});
    }
    if(name)label(ctx,name,x+w+39,y,{color:p.ink,size:size+4,face:"Fraunces"});
    if(now!==undefined)dot(ctx,at(now),y,10,p.glow,p.ink,2.6);
  }
  return {at,read,y,paint};
}
