// Parameter s measures distance along the trail. Compute horizontal
// advance from the vertical derivative so the drawn slope is physically
// compatible with that distance. Graph abscissae remain true s values.
export function trailProfile(length,height,slope,samples=2000){
  if(!(length>0&&Number.isFinite(length))||!Number.isSafeInteger(samples)||samples<1||samples>50000)
    throw Error("Weglänge und Abtastung prüfen");
  const step=length/samples;
  const speeds=Array.from({length:samples+1},(_,i)=>{
    const d=slope(i*step);
    if(!(Math.abs(d)<1))throw RangeError("Höhenänderung pro Wegmeter prüfen");
    return Math.sqrt(1-d*d);
  });
  const xs=[0];
  for(let i=1;i<=samples;i++)xs.push(xs[i-1]+(speeds[i-1]+speeds[i])*step/2);
  function point(s){
    if(!(s>=0&&s<=length))throw RangeError("Ort außerhalb des Wegs");
    const i=Math.min(samples-1,Math.floor(s/step));
    return [xs[i]+(xs[i+1]-xs[i])*(s/step-i),height(s)];
  }
  function distance(x){
    if(x<=0)return 0;
    if(x>=xs[samples])return length;
    let left=0,right=samples;
    while(right-left>1){
      const k=(right+left)>>1;
      if(xs[k]>x)right=k;else left=k;
    }
    return (left+(x-xs[left])/(xs[right]-xs[left]))*step;
  }
  return {point,distance,height,length,span:xs[samples]};
}
export const hill=()=>trailProfile(400,s=>s===400?0:80*Math.sin(Math.PI*s/400)**2,
  s=>Math.PI/5*Math.sin(Math.PI*s/200));
