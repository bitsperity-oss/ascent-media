import { schoolPolynomial } from "./polynomial.js";
import { rational } from "./triple.js";
import { darboux } from "./darboux.js";

export function primitive(f,c=0){
  return schoolPolynomial([rational(c),...f.coefficients.map((q,i)=>q.div(i+1))]);
}

// A fixed constant selects a primitive. A fixed lower limit selects
// a particular primitive with a zero at that limit. Never reorder limits
// for the integral, even when an illustration uses increasing screen x.
export function accumulation(f,start=0){
  const a=rational(start),zero=primitive(f),shift=zero.exact(a).mul(-1);
  const F=primitive(f,shift);
  const over=(u,v)=>zero.exact(rational(v)).sub(zero.exact(rational(u)));
  return {a,shift,f,F,over};
}

// Exact step and oriented area. For h < 0 BOTH the strip integral and
// the divisor change sign. The average is always inside the same bounds.
export function meanStrip(f,critical,x,h){
  const a=rational(x),step=rational(h),b=a.add(step),value=f.exact(a);
  if(!step.n)return {a,b,value,h:step,lo:a,hi:a,lower:value,upper:value,average:null,change:rational(0)};
  const [lo,hi]=step.n>0n?[a,b]:[b,a];
  const s=darboux(f,critical,[lo,hi]);
  const change=accumulation(f).over(a,b),average=change.div(step);
  return {a,b,value,h:step,lo,hi,lower:s.lower.cells[0].height,upper:s.upper.cells[0].height,average,change};
}
