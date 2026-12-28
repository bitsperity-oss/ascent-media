import { Fraction as Q } from "../core/numbers.js";
import { convert } from "../core/units.js";

// Open at the top. All lengths are internal centimetres. The bottom and
// the four vertical walls have the same thickness in this simple model.
export function aquarium(width,depth,height,wall=0){
  if(![width,depth,height,wall].every(Number.isFinite)||
    Math.min(width,depth,height)<=0||wall<0)throw RangeError("Innenmaße und Wandstärke prüfen");
  const [w,d,h,t]=[width,depth,height,wall].map(n=>Q.decimal(n));
  const floor=w.mul(d),volume=floor.mul(h),litres=convert(volume,"cm³","l");
  const outside=[w.add(t.mul(2)),d.add(t.mul(2)),h.add(t)];
  const material=outside.reduce((a,b)=>a.mul(b)).sub(volume);
  function level(l){
    const value=convert(l,"l","cm³");
    if(value.n<0n||value.sub(volume).n>0n)throw RangeError("Füllung außerhalb des Behälters");
    return value.div(floor);
  }
  return {width,depth,height,wall,floor,volume,litres,level,outside,material};
}
