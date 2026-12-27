import { rational } from "./triple.js";

const proportion=x=>{
  if(!Number.isFinite(x)||x<0||x>1)throw RangeError("Anteil außerhalb von [0, 1]");
  return x;
};
function count(n){
  if(!Number.isSafeInteger(n)||n<=0)throw RangeError("Positive ganze Anzahl benötigt");
}

// The variance remains a function of the candidate p throughout the
// inversion. Do not insert the observed proportion in the variance.
export function scoreProcedure(n,z=1.96){
  count(n);
  const c=z*z;
  if(!(z>0&&Number.isFinite(c)&&c>0))throw RangeError("Positiven Faktor prüfen");
  const predict=p=>{
    proportion(p);
    const se=Math.sqrt(p*(1-p)/n),half=z*se;
    return {p,se,lo:p-half,hi:p+half};
  };
  const estimate=h=>{
    proportion(h);
    const k=h*n,a=k+c/2,b=z*Math.sqrt(k*(1-h)+c/4);
    // Rationalize the lower root. This retains precision even for a
    // nearly empty tray. Preserve both attainable endpoints exactly.
    const lo=k*h/(a+b),hi=h===1?1:Math.min(1,(a+b)/(n+c));
    const cost=p=>(h-proportion(p))**2-c*p*(1-p)/n;
    return {h,lo,hi,center:a/(n+c),half:b/(n+c),cost};
  };
  function interval(k){
    if(!Number.isSafeInteger(k)||k<0||k>n)throw RangeError("Trefferzahl von 0 bis n erwartet");
    return {...estimate(k/n),k};
  }
  return {n,z,predict,estimate,interval};
}

// Test the squared inequality exactly at every possible count. Include a
// tied boundary. No reliance on a graph resolution or on rounded roots.
export function scoreCoverage(law,z="1.96"){
  const {n,groups,mean,variance}=law;
  count(n);
  const factor=rational(z);
  if(factor.n<=0n)throw RangeError("Positiven Faktor prüfen");
  const limit=variance.mul(factor).mul(factor);
  const accepts=k=>{
    if(!Number.isSafeInteger(k)||k<0||k>n)return false;
    const d=mean.sub(k);
    return d.mul(d).sub(limit).n<=0n;
  };
  const hits=groups.filter(g=>accepts(g.k)).map(g=>g.k);
  const mass=hits.reduce((s,k)=>s.add(groups[k].mass),rational(0));
  return {hits,lo:hits[0]??null,hi:hits.at(-1)??null,mass,accepts};
}
