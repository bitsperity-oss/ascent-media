import { fieldGlass } from "./field-glass.js";
import { line,box,label } from "./draw.js";
import { decimal } from "./plot.js";
import { gradient } from "./surface.js";

// Two neighbouring manufacturable heights at one physical magnification.
// The dashed level is free (no rim). It is deliberately allowed to cross
// the edge. The distance remains visible even below a tenth of a millimetre.
export function rimGlass(ctx,p,x,limit,rim,{unit=10800,r=141,y=214,show=1}={}){
  const offset=(rim-limit)*unit;
  if(![limit,rim,unit].every(Number.isFinite)||Math.abs(offset)>r*.8)throw RangeError("Abstand außerhalb der Lupe");
  label(ctx,"Rand   "+decimal(rim,2)+" cm",x,28,{size:27,color:p.ink});
  fieldGlass(ctx,[0,limit],unit,g=>{
    const a=g.y(limit),b=g.y(rim);
    const depth=g.y(g.y0)-a;
    const wash=gradient(ctx.createLinearGradient(0,a,0,y+r),"#72c6c6","#297f8f");
    box(ctx,x-r,a,2*r,depth,wash);
    line(ctx,[[x-r,b],[x+r,b]],"#522e19",5.5);
    line(ctx,[[x-r,b-1],[x+r,b-1]],"#de9446",2.4);
    line(ctx,[[x-r,a],[x+r,a]],"#153d40",3.9,[8,6]);
    label(ctx,"Bedarf",x-40,a+(offset<0?-22:22),{size:22,color:"#103b36"});
    if(show>0){
      const delta=Math.abs(offset);
      const ink=offset<0?"#153d40":"#772d19";
      line(ctx,[[x+57,a],[x+57,a-offset*show]],ink,3.8);
      for(const d of [0,offset*show])line(ctx,[[x+47,a-d],[x+67,a-d]],ink,2.4);
      if(show>=1&&delta>14)label(ctx,offset<0?"fehlt":"Reserve",x-32,(a+b)/2,{size:21,color:ink});
    }
  },{x,y,r,measure:false,cross:false});
}
