import { tau } from "./rotation.js";

// Nonconstant sine in the form a sin(b (x − h)) + d. A negative a
// or b reverses the orientation of the first midline crossing.
export function wave(a=1,b=1,h=0,d=0){
  if(![a,b,h,d].every(Number.isFinite)||!a||!b)throw RangeError("Nichtkonstante Welle erwartet");
  const period=tau/Math.abs(b),amplitude=Math.abs(a),direction=Math.sign(a*b);
  const phase=x=>b*(x-h);
  const value=x=>d+a*Math.sin(phase(x));
  const high=h+direction*period/4,low=h-direction*period/4;
  const up=h+(direction<0?period/2:0),down=h+(direction>0?period/2:0);
  function points(start,end,at=h,step=period){
    if(![start,end,at,step].every(Number.isFinite)||start>end||step<=0||(end-start)/step>2048)
      throw RangeError("Intervall der Welle prüfen");
    const i=Math.ceil((start-at)/step-1e-10),j=Math.floor((end-at)/step+1e-10);
    return Array.from({length:Math.max(0,j-i+1)},(_,k)=>at+(k+i)*step);
  }
  return {a,b,h,d,period,amplitude,phase,value,direction,points,up,down,high,low,max:d+amplitude,min:d-amplitude};
}
export function piLabel(x){
  if(!Number.isFinite(x))throw RangeError("Winkel prüfen");
  const f=Math.abs(x)/Math.PI;
  for(let n=1;n<=96;n++){
    const m=Math.round(n*f);
    if(Math.abs(m-f*n)<1e-8)return m===0?"0":(x<0?"−":"")+(m===1?"":m)+"π"+(n===1?"":"/"+n);
  }
  return "≈ "+String(Number(x.toFixed(3))).replace(".",",").replace("-","−");
}
