import { unfold } from "./unfold.js";
import { wedge } from "../view/angles.js";
import { dot,line } from "../view/draw.js";
import { polar,rad } from "../models/geometry.js";

// One sweep is given. The remainder is the real sector between the
// moving ray and the other arm, including the obtuse case.
export function splitAngle(degrees,{paper="dusk"}={}){
  if(!Number.isInteger(degrees)||degrees<38||degrees>142)
    throw RangeError("Die zwei Winkelbeschriftungen brauchen Platz");
  const a=degrees+"°",b=(180-degrees)+"°";
  return unfold({paper,body:264,alt:"Eine Halbgerade teilt einen gestreckten Winkel. Rechts sind "+a+" markiert.",
    explain:"Neben "+a+" bleiben "+b+" bis zum gestreckten Winkel von 180°.",
    start:a+" + ? = 180°",finish:a+" + "+b+" = 180°",
    draw({ctx,p,progress,done}){
      const o=[380,222],l=[80,222],r=[680,222],q=polar(o,194,-rad(degrees));
      line(ctx,[l,r],p.ink,4);line(ctx,[o,q],p.ink,4);
      wedge(ctx,p,r,o,q,{ink:p.other,r:98,size:34,offset:46,text:a,halo:p.paper});
      wedge(ctx,p,q,o,l,{ink:p.mark,r:98,arcs:2,size:35,offset:46,text:done?b:"?",fill:0});
      if(progress>0)wedge(ctx,p,q,o,l,{r:93,arcs:0,t:progress,fill:.29});
      dot(ctx,...o,6,p.ink);
    }});
}
