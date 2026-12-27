import { normal } from "./normal.js";
import { normalSample } from "./normal-sample.js";
import { rational } from "./triple.js";

const standard=normal();
export function criticalValue(level){
  if(!(Number.isFinite(level)&&level>0&&level<1))throw RangeError("Niveau zwischen null und eins angeben");
  return -standard.quantile((1-level)/2);
}
const positive=x=>Number.isFinite(x)&&x>0;
const sampleSize=n=>Number.isSafeInteger(n)&&n>=1;
function symmetric(value,half){
  if(!Number.isFinite(value)||!Number.isFinite(value-half)||!Number.isFinite(value+half))throw RangeError("Endliche Lage benötigt");
  const lo=value-half,hi=value+half;
  return {value,lo,hi,contains:x=>lo<=x&&x<=hi};
}

// Distinguish the random object from a fixed but unknown parameter.
// The same pair of endpoints can answer two different questions.
export function meanProcedure(n,sigma,{z=criticalValue(.95)}={}){
  if(!sampleSize(n)||!positive(sigma)||!positive(z))throw RangeError("Stichprobenumfang, Streuung und Faktor prüfen");
  const se=sigma/Math.sqrt(n),half=z*se;
  if(!positive(half))throw RangeError("Intervallbreite außerhalb des Zahlenbereichs");
  return {n,sigma,z,se,half,width:2*half,coverage:standard.between(-z,z),
    predict:mu=>({...symmetric(mu,half),kind:"prediction"}),
    estimate:mean=>({...symmetric(mean,half),kind:"confidence"})};
}

// For planning with an explicitly given rational multiplier (e.g. 1.96).
// Compare squared widths exactly so an integer boundary never gains a row.
export function planMeans(sigma,maxHalf,z="1.96"){
  const s=rational(sigma),h=rational(maxHalf),k=rational(z);
  if([s,h,k].some(q=>q.n<=0n))throw RangeError("Positive Eingaben erwartet");
  const ratio=k.mul(s).div(h),lower=ratio.mul(ratio);
  const count=Number((lower.n+lower.d-1n)/lower.d);
  if(!sampleSize(count))throw RangeError("Stichprobenumfang zu groß");
  const widthAt=n=>{
    if(!sampleSize(n))throw RangeError("Positive ganze Anzahl benötigt");
    return {half:k.mul(s).number()/Math.sqrt(n),enough:lower.sub(n).n<=0n};
  };
  return {lower,count,widthAt,at:widthAt(count),before:count>1?widthAt(count-1):null};
}

// Generate the individual measurements, not a prescribed sequence of hits.
// A prefix shown slowly and the full batch always share the very same data.
export function meanTrials(mu,procedure,count,{seed=421,keep=false}={}){
  const {n,sigma}=procedure;
  if(!sampleSize(count)||count*n>100000)throw RangeError("Anzahl der Messreihen prüfen");
  const data=normalSample(normal(mu,sigma),n*count,seed);
  let hits=0;
  const rows=Array.from({length:count},(_,i)=>{
    const sample=data.slice(i*n,(i+1)*n);
    const mean=sample.reduce((s,x)=>s+x,0)/n;
    const {lo,hi,value,contains}=procedure.estimate(mean),hit=contains(mu);
    hits+=Number(hit);
    return {i,lo,hi,value,hit,hits,sample:keep?sample:undefined};
  });
  return {rows,mu,procedure,count,hits,misses:count-hits};
}
