import { Fraction as Q } from "../core/numbers.js";
import { successGroup } from "./bernoulli.js";

// A monotone threshold with a certificate on both sides. Search with exact
// rational comparisons, so equality cannot drift into the next whole trial.
export function atLeastOne(goal){
  const one=new Q(1),target=goal instanceof Q?goal:Q.decimal(goal);
  if(target.n<0n||target.n>target.d)throw RangeError("Ziel muss eine Wahrscheinlichkeit sein");
  const limit=one.sub(target);
  function trial(n,p){
    const miss=successGroup(n,p,0).mass;
    return {n,p,miss,hit:one.sub(miss),enough:miss.sub(limit).n<=0n};
  }
  function first(end,probe){
    let lo=-1,hi=1;
    while(hi<end&&!probe(hi).enough){lo=hi;hi=Math.min(end,hi*2);}
    if(!probe(hi).enough)throw RangeError("Schwelle außerhalb des Suchbereichs");
    while(hi-lo>1){
      const mid=Math.floor((lo+hi)/2);
      if(probe(mid).enough)hi=mid;else lo=mid;
    }
    return {value:hi,at:probe(hi),before:hi?probe(hi-1):null};
  }
  function count(p){
    const q=trial(1,p).miss;
    if(target.n&&(q.equals(1)||(target.equals(1)&&q.n)))return null;
    return first(1024,n=>trial(n,p));
  }
  function grid(n,parts=100){
    if(!Number.isSafeInteger(parts)||parts<1)throw RangeError("Positive Teilung erwartet");
    if(n===0&&target.n)return null;
    return first(parts,i=>trial(n,new Q(i,parts)));
  }
  return {target,limit,trial,count,grid};
}
