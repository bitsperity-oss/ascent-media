import { Fraction as Q } from "../core/numbers.js";
import { choose } from "./counting.js";
import { distribution } from "./distribution.js";
import { integerPower } from "./powers.js";

const one=new Q(1),zero=new Q(0);
const repeat=(x,k)=>k===0?one:integerPower(x,k);
function chance(x){
  const p=x instanceof Q?x:Q.decimal(x);
  if(p.n<0n||p.n>p.d)throw RangeError("Wahrscheinlichkeit außerhalb von [0, 1]");
  return p;
}

// Use the empty product for absent factors, including at the boundary
// probabilities. This avoids assigning a value to the expression 0^0.
export function successGroup(n,p,k){
  if(!Number.isSafeInteger(n)||n<0||n>1024||!Number.isSafeInteger(k)||k<0||k>n)
    throw RangeError("Ganze Anzahlen mit 0 ≤ k ≤ n ≤ 1024 erwartet");
  p=chance(p);
  const hits=repeat(p,k),misses=repeat(one.sub(p),n-k);
  const path=hits.mul(misses),count=choose(n,k);
  return {n,k,p,hits,misses,path,count,mass:path.mul(count)};
}

// Exact school-size laws. Use chance.binomial for large sampled plots.
export function binomialLaw(n,p){
  if(n>256)throw RangeError("Für große Verteilungen die numerische Rekursion verwenden");
  p=chance(p);
  successGroup(n,p,0);
  const groups=Array.from({length:n+1},(_,k)=>successGroup(n,p,k));
  const law=distribution(groups.map(g=>g.k),groups.map(g=>g.mass));
  const cumulative=[zero];
  for(const g of groups)cumulative.push(cumulative.at(-1).add(g.mass));
  function through(k){
    if(!Number.isSafeInteger(k))throw RangeError("Ganze Grenze erwartet");
    return cumulative[Math.max(0,Math.min(n+1,k+1))];
  }
  const max=groups.reduce((a,b)=>a.mass.sub(b.mass).n<0n?b:a).mass;
  const modes=groups.filter(g=>g.mass.equals(max)).map(g=>g.k);
  return {n,p,...law,groups,modes,through,from:k=>one.sub(through(k-1))};
}

// Enumerate only the small trees that can actually be illustrated.
// Each row has an immutable positional identity, independent of sorting.
export function patterns(n){
  if(!Number.isInteger(n)||n<0||n>12)throw RangeError("Höchstens zwölf Plätze zeichnen");
  const totals=new Array(n+1).fill(0);
  return Array.from({length:2**n},(_,index)=>{
    const bits=Array.from({length:n},(_,i)=>(index>>(n-i-1))&1);
    const k=bits.reduce((a,b)=>a+b,0);
    return Object.freeze({index,bits:Object.freeze(bits),k,rank:totals[k]++});
  });
}
