import { decimal } from "./plot.js";

// Six places, rounded from an exact rational. Avoid conversion of the
// numerator and denominator to doubles. A tiny tail is not impossible.
export function percentage(q){
  if(q.n<0n||q.n>q.d)throw RangeError("Wahrscheinlichkeit prüfen");
  const unit=100000000n,rounded=(2n*unit*q.n+q.d)/(2n*q.d);
  if(q.n&&rounded===0n)return "< 0,000001 %";
  if(q.n<q.d&&rounded===unit)return "> 99,999999 %";
  return (rounded*q.d===unit*q.n?"= ":"≈ ")+decimal(Number(rounded)/1e6,6)+" %";
}
