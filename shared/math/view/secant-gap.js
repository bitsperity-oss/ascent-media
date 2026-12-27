import { secant } from "../models/rates.js";
import { group,dot,line } from "./draw.js";
import { curve,shade } from "./plot.js";
import { slopeLine } from "./rates.js";

// Remove a fraction of the affine interpolant, NOT a rotation.
// At every frame the vertical error is unchanged and the two slopes
// decrease by the same amount. The author supplies the contact point.
export function secantGap(ctx,p,g,f,a,b,{amount=1,contact,ink=p.mark,tangent=1,fill=.18,
  chord=p.other,span=.43,project=false}={}){
  if(!(b>a&&amount>=0&&amount<=1))throw RangeError("Intervall und Anteil prüfen");
  const s=secant(f,a,b);
  const residual=x=>f(x)-amount*s.at(x);
  const baseline=x=>(1-amount)*s.at(x);
  const slope=(1-amount)*s.slope;
  group(ctx,{opacity:fill},()=>shade(ctx,g,residual,a,b,ink,baseline));
  curve(ctx,g,residual,ink,{width:4.7,start:a,end:b});
  line(ctx,[g.point(a,baseline(a)),g.point(b,baseline(b))],chord,3.8,[11,6]);
  for(const x of [a,b])dot(ctx,...g.point(x,residual(x)),7,chord,p.paper,2.4);
  if(contact!==undefined&&tangent){
    if(!(a<contact&&contact<b))throw RangeError("Berührstelle muss innen liegen");
    group(ctx,{opacity:tangent},()=>{
      const y=residual(contact),at=g.point(contact,y);
      if(project)line(ctx,[at,g.point(contact,baseline(contact))],p.ink,2,[5,6]);
      slopeLine(ctx,p,g,[contact,y],slope,{progress:tangent*span,ink:p.ink,width:3.3});
      dot(ctx,...at,8,p.glow,p.ink,2.4);
    });
  }
  return {residual,baseline,slope};
}
