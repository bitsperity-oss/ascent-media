import { group } from "../view/draw.js";
import { notation } from "../view/notation.js";
import { readRegion } from "../view/reading.js";

// One locked diagram with a short, reversible explanation. The author
// paints in a fixed strip and reserves one line at the foot for the
// exact relation. Old and new statements never share a frame. A still
// drawing before the check uses the same scene at progress zero.
export function unfold({alt,explain,paper="linen",draw,start,finish,width=760,
  body=248,foot=100,develop=2.4,rest=1.35,size=42,formula=notation}){
  if(![body,foot,develop,rest,width,size].every(n=>Number.isFinite(n)&&n>0)||
    typeof draw!=="function"||typeof formula!=="function"||!alt||!explain||!start||!finish)throw Error("Bild und beide Lesarten angeben");
  const duration=develop+rest;
  return {alt,explain,duration,width,height:body+foot,paper,
    paint(args){
      const {ctx,m,p,model}=args;
      const progress=model.show?m.range(0,develop):0;
      const done=progress===1;
      draw({...args,h:body,progress,done});
      const text=done?finish:start;
      const node=typeof text==="function"?text(p):text;
      const opacity=done?m.range(develop,develop+Math.min(.33,rest)):1-m.range(develop*.92,develop)*Number(model.show);
      group(ctx,{opacity},()=>{
        const x=width/2,y=body+foot/2-5;
        const {width:w,height:h}=formula(ctx,p,node,x,y,{size,width:width-50,height:foot-20});
        readRegion(ctx,x-w/2-4,y-h/2-4,w+8,h+8);
      });
    }};
}
