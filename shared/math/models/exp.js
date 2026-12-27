import { Fraction } from "../core/numbers.js";

function basis(q){
  if(!Number.isFinite(q)||q<=0||q===1)throw RangeError("Die Basis muss positiv und verschieden von 1 sein.");
  return Math.log(q);
}
export function logarithm(q,x){
  if(!Number.isFinite(x)||x<=0)throw RangeError("Das Argument des Logarithmus muss positiv sein.");
  return Math.log(x)/basis(q)||0;
}
// A change of the sampling interval leaves both the initial value and
// the horizontal asymptote intact. A negative a reverses monotonicity.
export function exponential(a,q,b=0,period=1){
  const k=basis(q)/period;
  if(![a,b,period].every(Number.isFinite)||a===0||!(period>0))
    throw RangeError("Startabstand, Verschiebung und Intervall prüfen");
  const multiplier=t=>q**(t/period);
  const value=t=>b+a*multiplier(t);
  const inverse=y=>{
    if(!Number.isFinite(y))throw RangeError("Endwert prüfen");
    const ratio=(y-b)/a;
    return ratio>0?Math.log(ratio)/k||0:null;
  };
  return {a,q,b,k,period,value,multiplier,inverse,up:(a>0)===(q>1)};
}
// Three observations at consecutive indices. Infer q from differences,
// never from raw ratios if the baseline is unknown.
export function fromTriple(x,y,z){
  const [u,v,w]=[x,y,z].map(n=>n instanceof Fraction?n:Fraction.decimal(n));
  const d=v.sub(u);
  if(!d.n)throw RangeError("Die erste Änderung muss von null verschieden sein.");
  const q=w.sub(v).div(d);
  if(q.n<=0n||q.equals(1))throw RangeError("Kein eindeutiges nichtkonstantes Exponentialmodell");
  const a=d.div(q.sub(1)),b=u.sub(a);
  return {a,q,b,next:b.add(w.sub(b).mul(q))};
}
