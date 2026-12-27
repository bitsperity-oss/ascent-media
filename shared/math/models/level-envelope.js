import { rational } from "./triple.js";

// Exact bounds for all trajectories with a global speed limit and closed
// error intervals. Both envelopes are themselves admissible when compatible.
// No differentiability or interpolation rule is imposed.
const min=(a,b)=>a.sub(b).n<=0n?a:b;
const max=(a,b)=>a.sub(b).n>=0n?a:b;
const abs=x=>x.n<0n?x.mul(-1):x;
export function levelEnvelope(samples,speed){
  const rate=rational(speed);
  if(rate.n<0n||samples.length<2)throw RangeError("Mindestens zwei Messungen und nichtnegative Schranke angeben");
  const readings=samples.map(({t,value,error=0})=>{
    const v=rational(value),e=rational(error);
    if(e.n<0n)throw RangeError("Die Messabweichung muss nichtnegativ sein");
    return {t:rational(t),value:v,error:e,lo:v.sub(e),hi:v.add(e)};
  });
  const n=readings.length,start=readings[0].t,end=readings[n-1].t;
  for(let i=1;i<n;i++)if(readings[i].t.sub(readings[i-1].t).n<=0n)
    throw RangeError("Zeiten streng aufsteigend angeben");
  function check(t){
    if(t.sub(start).n<0n||t.sub(end).n>0n)throw RangeError("Zeit außerhalb der Messreihe");
  }
  function cone(index,time){
    const t=rational(time),r=readings[index];
    check(t);
    if(!r)throw RangeError("Unbekannte Messung");
    const spread=rate.mul(abs(t.sub(r.t)));
    return {t,lo:r.lo.sub(spread),hi:r.hi.add(spread)};
  }
  // In each gap every upper line coming from the left has slope +rate,
  // so only its smallest intercept can matter. Mirror for the lower bound.
  function scan(direction){
    const result=[];
    let best;
    for(let j=0;j<n;j++){
      const i=direction===1?j:n-1-j;
      const r=readings[i],offset=rate.mul(r.t).mul(direction);
      const lo=r.lo.add(offset),hi=r.hi.sub(offset);
      best=best?{lo:max(best.lo,lo),hi:min(best.hi,hi)}:{lo,hi};
      result[i]=best;
    }
    return result;
  }
  const left=scan(1),right=scan(-1);
  function within(i,t){
    const a=left[i],b=right[i+1],d=rate.mul(t);
    return {t,lo:max(a.lo.sub(d),b.lo.add(d)),hi:min(a.hi.add(d),b.hi.sub(d))};
  }
  function at(time){
    const t=rational(time);
    check(t);
    let i=0,j=n-1;
    while(j-i>1){
      const k=Math.floor((i+j)/2);
      if(t.sub(readings[k].t).n<0n)j=k;else i=k;
    }
    return within(i,t);
  }
  const vertices=[];
  for(let i=0;i<n-1;i++){
    const a=readings[i].t,b=readings[i+1].t;
    vertices.push(within(i,a));
    if(!rate.n)continue;
    const den=rate.mul(2);
    const top=right[i+1].hi.sub(left[i].hi).div(den);
    const bottom=left[i].lo.sub(right[i+1].lo).div(den);
    const interior=top.equals(bottom)?[top]:[min(top,bottom),max(top,bottom)];
    for(const t of interior)if(t.sub(a).n>0n&&t.sub(b).n<0n)vertices.push(within(i,t));
  }
  vertices.push(within(n-2,end));
  const conflict=vertices.find(q=>q.hi.sub(q.lo).n<0n);
  const peak=conflict?null:vertices.reduce((a,b)=>b.hi.sub(a.hi).n>0n?b:a);
  const trough=conflict?null:vertices.reduce((a,b)=>b.lo.sub(a.lo).n<0n?b:a);
  return {readings,rate,start,end,cone,at,vertices,valid:!conflict,conflict,peak,trough};
}
