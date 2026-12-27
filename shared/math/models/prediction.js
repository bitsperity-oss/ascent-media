import { Fraction as Q } from "../core/numbers.js";

// Partition the support into three disjoint events. Both endpoints
// are included. Keep tails as fractions for equality decisions.
export function coverage(law,lo,hi){
  if(![lo,hi].every(Number.isSafeInteger)||lo<0||lo>hi||hi>law.n)
    throw RangeError("Grenzen innerhalb der möglichen Trefferzahlen wählen");
  const left=law.through(lo-1),right=law.from(hi+1);
  const mass=law.through(hi).sub(left);
  return {lo,hi,left,mass,right,inside:k=>lo<=k&&k<=hi};
}

// This is one convention for a binomial prediction band, not an
// equal-tailed interval. At either tie take the smaller k first.
// Unimodality makes each added bar a largest remaining probability.
export function prediction(law,goal){
  const target=goal instanceof Q?goal:Q.decimal(goal);
  if(target.n<=0n||target.n>target.d)throw RangeError("Ziel in (0, 1] erforderlich");
  let lo=law.modes[0],hi=lo,k=lo;
  const steps=[];
  while(true){
    const state=coverage(law,lo,hi),enough=state.mass.sub(target).n>=0n;
    steps.push({...state,k,enough});
    if(enough)break;
    const a=law.groups[lo-1]?.mass,b=law.groups[hi+1]?.mass;
    k=!b||a&&a.sub(b).n>=0n?--lo:++hi;
  }
  return {steps,target,last:steps.at(-1),before:steps.at(-2)??null};
}
