// Vertical gap between exp and its tangent at a. Factor out exp(a).
// For tiny h the subtraction of h can erase the whole second-order term.
// Start at h²/2 and sum the remaining series in that small neighbourhood.
export function expGap(h,a=0){
  if(![h,a].every(Number.isFinite))throw RangeError("Endliche Stellen erwartet");
  const base=Math.exp(a);
  let gap;
  if(Math.abs(h)<=.25){
    let u=h*h/2;
    gap=u;
    for(let n=3;n<=30;n++){
      u*=h/n;
      if(gap+u===gap)break;
      gap+=u;
    }
  }else gap=Math.expm1(h)-h;
  const x=a+h,f=Math.exp(x),t=base*(1+h),error=base*gap;
  if(!(base>0&&f>0&&[base,x,t,f,error].every(Number.isFinite))||h!==0&&error===0)
    throw RangeError("Abstand außerhalb der Auflösung");
  return {a,h,x,base,f,t,error};
}
