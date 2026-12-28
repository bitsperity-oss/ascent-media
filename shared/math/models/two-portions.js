import { equalParts } from "./equal-parts.js";

// The second base is explicit. Never infer it from the operation or
// from the part currently visible on screen. Pieces are indivisible.
export function twoPortions(total,a,b,{fromRest}={}){
  if(!Number.isSafeInteger(total)||total<=0||typeof fromRest!=="boolean")throw RangeError("Anfangsmenge und Bezug prüfen");
  const amount=([n,d],base)=>{
    if(base<=0||n>d)throw RangeError("Anteil ist zu groß");
    const q=equalParts(n,d,base);
    if(q.total.d!==1n)throw RangeError("Ganze Stücke erforderlich");
    return q.total.number();
  };
  const first=amount(a,total),base=fromRest?total-first:total;
  const next=amount(b,base),rest=total-first-next;
  if(rest<0)throw RangeError("Der Vorrat reicht nicht");
  const used=total-rest;
  return {total,first,base,next,used,rest,fromRest,share:equalParts(used,total).ratio};
}
