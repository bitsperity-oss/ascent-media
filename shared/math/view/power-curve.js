import { plane } from "../models/plane.js";
import { chart } from "./chart.js";
import { line,trace,dot,group,label } from "./draw.js";
import { decimal } from "./plot.js";
import { percent } from "./rejection.js";

// Sample only for the stroke. Evaluate selected probabilities at the
// cursor itself, using the fixed count rule rather than interpolating.
export function powerCurve(rule,{view=[85,61,622,231],parts=350}={}){
  if(!Number.isSafeInteger(parts)||parts<2||parts>2500)throw RangeError("Auflösung prüfen");
  const g=plane([0,1],[0,1],view);
  const pts=Array.from({length:parts+1},(_,i)=>g.point(i/parts,rule.at(i/parts).reject));
  function paint(ctx,p,{progress=1,ink=p.other,dash,axes=true,at,mark=.5,
    caption=true,complement=false,title="Güte G(p)",showPoint=1}={}){
    if(axes){
      chart(ctx,p,g,{dx:.1,dy:.2,xTitle:"p",yTitle:title,size:21});
      if(mark!==undefined)line(ctx,[g.point(mark,0),g.point(mark,1)],p.ink,2.4,[6,6]);
    }
    line(ctx,trace(pts,progress),ink,4.7,dash);
    if(at===undefined)return;
    const {reject,keep}=rule.at(at);
    group(ctx,{opacity:showPoint},()=>{
      const point=g.point(at,reject);
      line(ctx,[g.point(0,reject),point],ink,2.7,[5,6]);
      line(ctx,[g.point(at,0),point],ink,5.2);
      if(complement)line(ctx,[point,g.point(at,1)],p.mark,5.2,[8,5]);
      dot(ctx,...point,8.4,p.glow,p.ink,2.6);
      if(caption){
        const tail=complement?"     1 − G(p) ≈ "+percent(keep,2):"";
        label(ctx,"p = "+decimal(at,3)+"     G(p) ≈ "+percent(reject,2)+tail,373,367,{size:25,color:p.ink,max:692});
      }
    });
    return {reject,keep};
  }
  return {g,paint,rule};
}
