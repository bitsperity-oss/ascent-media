import { random } from "../core/numbers.js";
import { group,dot,line,polygon } from "../view/draw.js";
import { ellipse } from "../view/surface.js";
import { waterCase } from "./water-case.js";

// Drops and ripples are tracers. Height comes from the accumulated
// rain depth, never from counting the illustration's drops. A circular
// wave is projected into the same plane as the horizontal water.
export function rainPlane(seed=830){
  const rand=random(seed);
  const tracers=Array.from({length:126},()=>[rand(),rand(),rand(),.63+.37*rand()]);
  return function(ctx,model,{time=0,light=0,density=1,...options}={}){
    const {width:w,depth:d,height:h}=model;
    const body=waterCase(ctx,model,{...options,ripple:time});
    if(!(light>0))return body;
    const {c,level}=body,scale=options.unit??20,z=h*(options.fraction??0);
    const list=tracers.slice(0,Math.round(tracers.length*density)).map(([u,v,f,r])=>{
      const phase=(f+time*.87)%1,point=c.project([u*w,v*d,z]);
      return {point,phase,r};
    });
    group(ctx,{opacity:light},()=>{
      group(ctx,{},()=>{
        polygon(ctx,level);ctx.clip();
        for(const {point:[x,y],phase,r} of list){
          if(phase<=.53)continue;
          const t=(phase-.53)/.47,rx=Math.max(2,Math.min(w,d)*scale*.083)*r*t;
          group(ctx,{opacity:(1-t)**1.5},()=>{
            ellipse(ctx,x,y,rx,rx*c.normal[2]);
            ctx.lineWidth=2;ctx.strokeStyle="#fffbd7";ctx.stroke();
            if(t<.35)dot(ctx,x,y,2.4*r,"#fffde3");
          });
        }
      });
      for(const {point:[x,y],phase,r} of list){
        if(phase>.53)continue;
        const v=phase/.53,H=y-(y+35)*(1-v*v);
        line(ctx,[[x,H-(6+11*v)*r],[x,H]],"#e6fff7b5",1.94);
      }
    });
    return body;
  };
}
