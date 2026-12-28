import { random } from "../core/numbers.js";

// One repeat represents one independent group of n Bernoulli trials.
// Keep the original order as well as a stack rank for each observation.
// Prefixes (and thus the film's dot identities) do not depend on frame rate.
export function sampleShares(n,p,count,{seed=521,keep=false}={}){
  if(![n,count,seed].every(Number.isSafeInteger)||n<1||n>10000||count<1||count>100000||
    n*count>(keep?250000:10000000)||!Number.isFinite(p)||p<0||p>1)
    throw RangeError("Stichprobenumfang, Wiederholungen und Chance prüfen");
  const rng=random(seed),rows=[],bins=Array(n+1).fill(0);
  let total=0,squares=0,mean=0,spread=0;
  for(let i=0;i<count;i++){
    let k=0;
    const bits=keep?[]:null;
    for(let j=0;j<n;j++){
      const b=Number(rng()<p);
      k+=b;
      if(keep)bits.push(b);
    }
    const value=k/n,change=value-mean;
    mean+=change/(i+1);
    spread+=change*(value-mean);
    total+=k;squares+=k*k;
    rows.push({i,k,bits,value,rank:bins[k]++});
  }
  // Descriptive variance of the displayed population of proportions,
  // denominator count. The unbiased variance estimator uses count−1.
  return {n,p,count,rows,bins,mean:total/(count*n),sd:Math.sqrt(Math.max(0,spread/count)),
    modelSD:Math.sqrt(p*(1-p)/n),total,squares};
}

// Random access to the first m observed outcomes. Index the positions
// once so even a backward seek is independent of every preceding frame.
export function sharePrefixes({n,p,rows}){
  const indices=Array.from({length:n+1},()=>[]);
  for(let i=0;i<rows.length;i++){
    const k=rows[i].k;
    if(!Number.isSafeInteger(k)||k<0||k>n)throw RangeError("Ungültige Trefferzahl");
    indices[k].push(i);
  }
  return count=>{
    if(!Number.isSafeInteger(count)||count<1||count>rows.length)
      throw RangeError("Ganze Anzahl beobachteter Gruppen wählen");
    const bins=indices.map(list=>{
      let lo=0,hi=list.length;
      while(lo<hi){
        const mid=Math.floor((lo+hi)/2);
        if(list[mid]<count)lo=mid+1;else hi=mid;
      }
      return lo;
    });
    return {n,p,count,bins};
  };
}
