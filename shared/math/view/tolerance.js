import { group,dot,line,label,box,polygon } from "./draw.js";
import { decimal,numberLine } from "./plot.js";
import { gradient } from "./surface.js";

// Two brass jaws present an open interval. Needles and labels use the
// very same scale. The author supplies the reading as an exact number.
export function tolerance(ctx,p,b,{reading,from,to,step,caption="",footer=""}){
  const lo=b.low.number(),hi=b.high.number(),a=b.a.number();
  const v=reading?.number?.()??reading;
  if(!(from<lo&&hi<to&&from<=v&&v<=to))throw RangeError("Messbereich erweitern.");
  const px=z=>62+636*(z-from)/(to-from);
  const x=px(lo),y=px(hi),z=px(v);
  label(ctx,caption,380,43,{size:31,color:p.ink,max:695,face:"Fraunces"});
  box(ctx,x,121,y-x,127,p.other+"31",0);
  line(ctx,[[px(a),113],[px(a),248]],p.other,2.4,[4,5]);
  const rail=gradient(ctx.createLinearGradient(0,84,0,108),"#5d381f","#fff0a7","#cf9146","#734625");
  box(ctx,29,84,702,24,rail,9,"#63401c");
  for(const [u,sign] of [[x,-1],[y,1]])group(ctx,{x:u,sx:sign,sy:1},()=>{
    box(ctx,-8,75,44,41,rail,5,"#5d3517");
    dot(ctx,15,95,11,rail,"#7d5121",2);
    line(ctx,[[10,89],[20,101]],"#4a321f",3.1);
    const metal=gradient(ctx.createLinearGradient(0,0,24,0),"#49311f","#fce2a5","#d39148","#67432a");
    polygon(ctx,[[0,115],[24,115],[24,171],[0,205]],metal,"#60421f");
    line(ctx,[[0,204],[0,245]],p.ink,1.8,[4,4]);
  });
  numberLine(ctx,from,to,62,248,636,p,{step,size:25});
  for(const u of [x,y])dot(ctx,u,248,7.5,p.paper,p.ink,2.7);
  const ink=b.side(reading)?p.mark:p.other;
  polygon(ctx,[[z-15,211],[z+15,211],[z,237]],ink,p.paper,1.8);
  label(ctx,footer||("Abstand zu "+decimal(a)+" < "+decimal(b.r.number())),380,344,{color:ink,size:30,max:686});
}
