import { rational } from "./triple.js";
import { binomial } from "./chance.js";

function trials(n){
  if(!Number.isSafeInteger(n)||n<1||n>10000)throw RangeError("Ein bis 10 000 Versuche erwartet");
}
function check(k,n){
  if(!Number.isSafeInteger(k)||k<0||k>n)throw RangeError("Trefferzahl von 0 bis n erwartet");
}
const one=rational(1);
function probability(q){
  const u=rational(q);
  if(u.n<0n||u.n>u.d)throw RangeError("Anteil außerhalb von [0, 1]");
  return u;
}

// The rejection region is a set of *counts*. -1 and n+1 are sentinels
// for empty tails and can never be observed. All endpoints are included.
export function decision(n,{left=-1,right=n+1}={}){
  trials(n);
  if(!Number.isSafeInteger(left)||!Number.isSafeInteger(right)||left< -1||right>n+1||left>=right)
    throw RangeError("Zwei getrennte Randbereiche benötigt");
  const rejects=k=>{
    check(k,n);
    return k<=left||k>=right;
  };
  function exact(law){
    if(n!==law.n)throw RangeError("Stichprobenumfang stimmt nicht");
    const lower=law.through(left),upper=law.from(right),reject=lower.add(upper);
    return {lower,upper,reject,keep:one.sub(reject)};
  }
  // For a moving plot only. Accumulate the two probabilities directly
  // so a small tail does not disappear in subtraction from one.
  function at(p){
    if(!Number.isFinite(p))throw RangeError("Endliche Wahrscheinlichkeit erwartet");
    const masses=binomial(n,p);
    let reject=0,keep=0;
    for(let i=0;i<=n;i++){
      if(rejects(i))reject+=masses[i];
      else keep+=masses[i];
    }
    return {reject,keep,masses};
  }
  return {n,left,right,rejects,exact,at};
}

// Exact integer ceiling for "at least" a given proportion.
export function fromShare(n,share){
  trials(n);
  const x=probability(share).mul(n);
  return decision(n,{right:Number((x.n+x.d-1n)/x.d)});
}

// The two-sided convention is equal tail budgets. At an asymmetric
// null this need not agree with tests based on mass ordering.
export function criticalCounts(law,alpha=.05,side="right"){
  const {n}=law;
  trials(n);
  const level=probability(alpha);
  if(level.n<=0n||level.n>=level.d||!["left","right","both"].includes(side))
    throw RangeError("Testrichtung und Niveau prüfen");
  const budget=side==="both"?level.div(2):level;
  let left=-1,right=n+1;
  if(side!=="right")while(left<n&&law.through(left+1).sub(budget).n<=0n)left++;
  if(side!=="left")while(right>0&&law.from(right-1).sub(budget).n<=0n)right--;
  const rule=decision(n,{left,right}),risks=rule.exact(law);
  const nextLeft=side==="right"?null:law.through(left+1);
  const nextRight=side==="left"?null:law.from(right-1);
  function pValue(k){
    check(k,n);
    const a=law.through(k),b=law.from(k);
    if(side==="right")return b;
    if(side==="left")return a;
    const doubled=(a.sub(b).n<0n?a:b).mul(2);
    return doubled.n>doubled.d?one:doubled;
  }
  return {...rule,side,level,budget,risks,nextLeft,nextRight,pValue};
}
