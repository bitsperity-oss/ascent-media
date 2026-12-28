import { unfold } from "./unfold.js";
import { slopeTriangle,ramp } from "../view/trig.js";
import { dot,line } from "../view/draw.js";
import { interpolate } from "../models/plane.js";
import { hemp } from "../material/hemp.js";
import { sideOffset } from "../core/side-offset.js";
import { decimal } from "../view/plot.js";

// Both perpendiculars and the taut cord live in the same scale.
// Only the length being established receives a flying marker. Keep
// the two knots fixed on the attachment points in every frame.
export function rightRope(run,rise,{unit="",angle="",unknown="side",cover=true,measure,alt,explain,
  paper="linen",start,finish,top=false}){
  const k=Math.min(448/run,200/rise),x=349-run*k/2,y=153+rise*k/2;
  const shape=ramp(x,y,run,rise,k);
  const {A,B,C,values}=shape;
  const sides={base:[A,C],height:[C,B],side:[A,B]};
  if(!Object.hasOwn(sides,unknown))throw RangeError("Strecke im Dreieck prüfen");
  const [a,b]=sides[unknown];
  const sizes={base:run,height:rise,side:values.distance};
  const text=(key,shown)=>{
    if(cover&&!shown&&key===unknown)return "?";
    if(measure?.[key]!=null)return measure[key];
    const value=sizes[key];
    if(!Number.isInteger(1e4*value))throw Error("Für eine irrationale Länge den exakten Text angeben");
    return decimal(value)+(unit?" "+unit:"");
  };
  return unfold({alt,explain,paper,start,finish,body:316,foot:103,
    draw({ctx,p,progress,done}){
      const size=33,side=text("side",done);
      ctx.save();ctx.font="550 "+size+"px Plex,system-ui,sans-serif";
      const clearance=sideOffset([run,rise],[ctx.measureText(side).width,size],15);
      ctx.restore();
      slopeTriangle(ctx,p,shape,{base:text("base",done),height:text("height",done),side,sideOffset:clearance,
        size,angle,angleSize:31,top,radius:66,offset:34});
      hemp(ctx,t=>interpolate(A,B,t),{width:9,count:69});
      if(progress>0){
        const q=interpolate(a,b,progress);
        line(ctx,[a,q],p.mark,5,[9,8]);
        dot(ctx,...q,9,p.glow,p.ink,2.4);
      }
      for(const point of [A,B])dot(ctx,...point,7,p.ink,p.paper,2.6);
    }});
}
