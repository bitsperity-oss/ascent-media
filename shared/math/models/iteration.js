import { Fraction as Q } from "../core/numbers.js";
import { geometric } from "./series.js";

const fraction=x=>x instanceof Q?x:Q.decimal(x);
function count(n){
  if(!Number.isSafeInteger(n)||n<0||n>5000)throw RangeError("Schrittzahl prüfen");
  return n;
}

// Array of measured states. Never silently clamp a solution to a capacity.
export function orbitOfRule(f,initial,n){
  const values=[initial];
  for(let i=0;i<count(n);i++)values.push(f(values[i]));
  if(!values.every(Number.isFinite))throw RangeError("Folge liegt außerhalb des Zahlenbereichs.");
  return values;
}
export function stairs(f,initial,n){
  const values=orbitOfRule(f,initial,n);
  const corners=[[initial,0]];
  for(let i=1;i<values.length;i++)corners.push([values[i-1],values[i]],[values[i],values[i]]);
  return {values,corners};
}
export function affineStep(q,c){
  const a=fraction(q),b=fraction(c);
  const fixed=a.equals(1)?null:b.div(new Q(1).sub(a));
  const exact=x=>fraction(x).mul(a).add(b);
  const factor=a.number(),shift=b.number();
  const next=x=>factor*x+shift;
  function start(value){
    const first=fraction(value);
    const delta=fixed?geometric(first.sub(fixed),a):null;
    const term=i=>delta?fixed.add(delta.term(count(i))):first.add(b.mul(count(i)));
    return {first,delta,term};
  }
  return {a,b,next,exact,fixed,start,everyFixed:!fixed&&b.equals(0)};
}

// A proportional share of vacant space, or additionally weighted by
// current coverage. 0 < rate <= 1 keeps the closed interval invariant.
export function filling(capacity,rate,{logistic=false}={}){
  const limit=fraction(capacity),alpha=fraction(rate);
  if(limit.n<=0n||alpha.n<=0n||alpha.n>alpha.d)throw RangeError("Kapazität positiv und Anteil zwischen 0 und 1 wählen.");
  const K=limit.number(),r=alpha.number();
  const gain=x=>r*(K-x)*(logistic?x/K:1);
  const next=x=>x+gain(x);
  function exact(value){
    const B=fraction(value);
    return B.add(alpha.mul(limit.sub(B)).mul(logistic?B.div(limit):1));
  }
  const law=logistic?null:affineStep(new Q(1).sub(alpha),alpha.mul(limit));
  return {limit,alpha,K,r,gain,next,exact,law};
}
