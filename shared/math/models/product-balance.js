// Equalise positive factors without changing their sum. Each move
// fixes one more factor at the original arithmetic mean, increasing
// the product by (mean-small)(large-mean) times the untouched factors.
import { Fraction as Q } from "../core/numbers.js";
const q=v=>v instanceof Q?v:Q.decimal(v);
const product=xs=>xs.reduce((a,b)=>a.mul(b),new Q(1));
export function equalProduct(values){
  if(!values.length||values.length>128)throw RangeError("Anzahl der Faktoren prüfen");
  const factors=values.map(q);
  if(factors.some(x=>x.n<=0n))throw RangeError("Nur positive Faktoren");
  const mean=factors.reduce((a,b)=>a.add(b)).div(factors.length);
  const steps=[];
  let current=factors;
  for(;;){
    const small=current.findIndex(x=>x.sub(mean).n<0n);
    if(small===-1)break;
    const large=current.findIndex(x=>x.sub(mean).n>0n);
    const a=current[small],b=current[large];
    const after=current.slice();
    after[large]=mean;
    after[small]=a.add(b).sub(mean);
    const change=mean.sub(a).mul(b.sub(mean));
    steps.push({before:current,after,small,large,change});
    current=after;
  }
  return {factors,mean,steps,initial:product(factors),final:product(current)};
}
