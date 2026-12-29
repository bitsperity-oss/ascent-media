import {Fraction as Q} from "../core/numbers.js";
import {convert} from "../core/units.js";
import {catchment} from "./catchment.js";

const value=n=>n instanceof Q?n:Q.decimal(n);
// One rectangular horizontal opening, a negligible vertical partition,
// uniform rainfall, no loss, no overflow and the same share used on each
// side. Lengths in cm, depth in mm, volumes returned in ml.
export function rainDivider({left,right,at,depth,width=100,length=100,use=new Q(1,2)}){
  if(![left,right].every(n=>Number.isSafeInteger(n)&&n>0))throw RangeError("Zwei bepflanzte Beete erwartet");
  const w=value(width),l=value(length),x=value(at),rate=value(use);
  if(w.n<=0n||l.n<=0n||x.n<0n||w.sub(x).n<0n)throw RangeError("Maße des Regenkastens prüfen");
  if(rate.n<0n||rate.n>rate.d)throw RangeError("Anteil zum Gießen prüfen");
  function side(cm,plants){
    const area=convert(cm.mul(l),"cm²","m²");
    const rain=convert(catchment({area,depth}).gross,"l","ml");
    const pour=rain.mul(rate);
    return {cm,area,plants,rain,pour,reserve:rain.sub(pour),each:pour.div(plants)};
  }
  const a=side(x,left),b=side(w.sub(x),right);
  const count=new Q(left).add(right),pour=a.pour.add(b.pour);
  return {a,b,rain:a.rain.add(b.rain),pour,each:pour.div(count),equal:a.each.equals(b.each),
    // If neither side has water to give, *every* position works.
    required:pour.n?w.mul(left).div(count):null};
}

// With a positive amount to share, the reduced fraction is the smallest
// possible planting. Every whole copy needs that many more plants.
export function plantUnit(at,width=100){
  const w=value(width),x=value(at);
  if(w.n<=0n||x.n<=0n||w.sub(x).n<=0n)throw RangeError("Beide Seiten brauchen Regen");
  const q=x.div(w);
  return {left:q.n,right:q.d-q.n,total:q.d};
}
