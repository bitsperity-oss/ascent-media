import { binomialLaw } from "../models/bernoulli.js";
import { massView } from "../view/cumulative.js";
import { unfold } from "./unfold.js";

// The exact same event selects columns and pieces of the unit strip.
// Keep complete column heights even while the strip is appearing.
export function massWindow(n,chance,lo,hi,{max,step=.1,dx=1,alt,explain,start,finish,paper}){
  if(![lo,hi].every(Number.isSafeInteger)||lo<0||lo>hi||hi>n)
    throw RangeError("Ganzzahlige Grenzen innerhalb der Trefferzahlen angeben");
  const law=binomialLaw(n,chance);
  if(!(max>0&&Number.isFinite(max))||law.groups.some(row=>row.mass.number()>max))
    throw RangeError("Alle Wahrscheinlichkeiten müssen auf die Skala passen");
  const bars=massView(law,{max});
  return unfold({body:401,foot:131,paper,develop:3.37,alt,explain,start,finish,
    draw({ctx,p,m,model,progress}){
      const on=model.show&&progress>.06;
      bars.paint(ctx,p,{total:false,step,dx,pick:k=>!on||k>=lo&&k<=hi,
        accent:on?p.mark:p.other,strip:model.show?m.range(1.34,3.04):0,
        active:bin=>on&&(bin.i===lo||bin.i===hi)});
    }});
}
