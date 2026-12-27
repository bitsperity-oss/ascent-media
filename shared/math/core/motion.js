// An animation is sampled at an absolute time. No frame has to know which frame came before it.
import { clamp, ease, mix } from "./numbers.js";
export const linear = t => t;
export const settle = t => 1-(1-t)**3;

// A track interpolates a scalar or a point. Every key may specify how it arrives.
// A cut changes only at the destination. Essential relations survive reduced motion.
export function track(...keys) {
  const size=Array.isArray(keys[0]?.[1]) ? keys[0][1].length : 0;
  if (!keys.length || keys.some(([at,value,curve],i)=>
    !Number.isFinite(at) || (i>0 && at<=keys[i-1][0]) ||
    (size ? !Array.isArray(value) || value.length!==size || !value.every(Number.isFinite) : !Number.isFinite(value)) ||
    (curve!==undefined && curve!=="cut" && typeof curve!=="function"))) throw new RangeError("Ungültige Schlüsselbilder");
  return (time, reduced=false)=>{
    const i=keys.findLastIndex(([at])=>time>=at);
    if(i===-1) return keys[0][1];
    const [start,a]=keys[i];
    if(i===keys.length-1) return a;
    const [end,b,curve=ease]=keys[i+1];
    if(curve==="cut") return a;
    const u=(time-start)/(end-start);
    if(reduced) return u<0.5 ? a : b;
    const f=curve(u);
    return size ? a.map((v,j)=>mix(v,b[j],f)) : mix(a,b,f);
  };
}

export function motion(t, reduced=false) {
  function range(a,b,curve=ease) {
    if(!(a<b)) throw new RangeError("Zeitfenster ohne Dauer");
    const q=clamp((t-a)/(b-a));
    return reduced ? Number(q>=0.5) : curve(q);
  }
  return {
    t, reduced, range,
    arrive:(start,length=0.7)=>range(start,start+length,settle),
    stagger:(index,delay=0.1,start=0,length=0.5)=>range(start+index*delay,start+index*delay+length),
    // A subscene never tries to recover elapsed time from a wall clock.
    after:start=>motion(t-start,reduced),
    at:keys=>keys(t,reduced),
  };
}

// A stone on a short ballistic arc. The endpoints stay exact regardless of frame time.
export function toss([x,y],[u,v],height,progress) {
  const t=clamp(progress);
  return [mix(x,u,t), mix(y,v,t)-4*height*t*(1-t)];
}
