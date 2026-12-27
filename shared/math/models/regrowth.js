import { Fraction } from "../core/numbers.js";
import { affineStep,filling } from "./iteration.js";

// Same patch and identical first two observations. Only the update rule
// changes. The value in year 4 exposes the finite-range limitation.
export function regrowth(){
  const initial=20,area=80;
  const rules=[affineStep(1,10),affineStep(1.5,0),filling(area,new Fraction(1,6)).law];
  const starts=rules.map(r=>r.start(initial));
  const term=n=>starts.map(s=>s.term(n));
  return {initial,area,rules,term};
}

// The radius of exposed ground is not proportional to its area.
export function openRadius(covered,area,radius){
  if(![area,radius,covered].every(Number.isFinite)||area<=0||radius<=0||covered<0||covered>area)
    throw RangeError("Bewuchs muss zur Lichtung passen");
  return radius*Math.sqrt((area-covered)/area);
}
