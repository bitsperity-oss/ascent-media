// Deterministic probabilities live separately from whatever a sample happens to show.
export function binomial(n,p) {
  if(!Number.isInteger(n) || n<0 || n>10000 || !(p>=0&&p<=1)) throw new RangeError("Ungültiges Binomialmodell");
  const weights=Array(n+1).fill(0);
  const mode=Math.min(n,Math.floor((n+1)*p));
  weights[mode]=1;
  if(p===0 || p===1) return weights;
  for(let k=mode;k>0;k--) weights[k-1]=weights[k]*k/(n-k+1)*((1-p)/p);
  for(let k=mode;k<n;k++) weights[k+1]=weights[k]*(n-k)/(k+1)*(p/(1-p));
  const sum=weights.reduce((a,b)=>a+b,0);
  return weights.map(w=>w/sum);
}
export function density(x,mean=0,sd=1) {
  if(!(sd>0)) throw new RangeError("Die Standardabweichung muss positiv sein.");
  return Math.exp(-0.5*((x-mean)/sd)**2)/(sd*Math.sqrt(2*Math.PI));
}
export function statistics(values) {
  if(!values.length || !values.every(Number.isFinite)) throw new RangeError("Endliche Datenreihe erwartet");
  const sorted=values.slice().sort((x,y)=>x-y);
  const n=sorted.length;
  const mean=values.reduce((s,x)=>s+x,0)/n;
  const median=(sorted[Math.floor((n-1)/2)]+sorted[Math.floor(n/2)])/2;
  return {mean,median,range:sorted.at(-1)-sorted[0],sorted,
    variance:values.reduce((s,x)=>s+(x-mean)**2,0)/n};
}
