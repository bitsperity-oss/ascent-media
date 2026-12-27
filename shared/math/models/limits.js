import { Fraction as Q } from "../core/numbers.js";

const exact=x=>x instanceof Q?x:Q.decimal(x);
export function band(center,width){
  const a=exact(center),r=exact(width);
  if(r.n<=0n)throw RangeError("Ein offenes Band braucht einen positiven Radius.");
  return {a,r,low:a.sub(r),high:a.add(r),side(x){
    const t=exact(x).sub(a).div(r);
    return t.n<=-t.d?-1:t.n>=t.d?1:0;
  }};
}
// First positive integer n with |c|/n < epsilon. Preserve strictness
// even when the quotient is integral or within a machine ulp of one.
export function inverseTail(c,epsilon){
  const {r}=band(0,epsilon);
  const a=exact(c),k=(a.n<0n?a.mul(-1):a).div(r);
  return k.n/k.d+1n;
}
