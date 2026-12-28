import { Fraction as Q } from "../core/numbers.js";
import { rounded } from "./balance.js";
import { interval } from "./interval.js";

// Exact nonnegative measurements, nearest display step, ties up.
// The display window describes ONLY the rounding of an exact input.
// Instrument uncertainty would be a separate modelling assumption.
export function readingWindow(display,unit=1){
  const shown=Q.from(display),step=Q.from(unit);
  if(shown.n<0n||step.n<=0n||shown.div(step).d!==1n)throw RangeError("Anzeigewert und Schrittweite prüfen");
  const half=step.div(2);
  const band=interval(shown.n===0n?0:shown.sub(half),shown.add(half),{right:false});
  const read=value=>{
    const v=Q.from(value);
    if(v.n<0n)throw RangeError("Negative Messung");
    return rounded(v.div(step),1).mul(step);
  };
  return {shown,step,band,read};
}
