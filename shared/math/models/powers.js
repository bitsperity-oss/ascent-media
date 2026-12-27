import { Fraction as Q } from "../core/numbers.js";

export function integerPower(base,n){
  const q=Q.from(base);
  if(!Number.isSafeInteger(n)||Math.abs(n)>1024)throw RangeError("Ganzzahligen Exponenten prüfen");
  if(!q.n&&n<=0)throw RangeError("Die Basis null verlangt hier einen positiven Exponenten.");
  const k=BigInt(Math.abs(n)),a=q.n**k,b=q.d**k;
  return n<0?new Q(b,a):new Q(a,b);
}

// Represent a single power of a fixed positive base by its exact exponent.
export function exponent(n=1,d=1){
  const q=n instanceof Q?n:new Q(n,d);
  return Object.freeze({value:q,
    times:other=>exponent(q.add(other.value)),
    over:other=>exponent(q.sub(other.value)),
    raised:other=>exponent(q.mul(other.value))});
}
