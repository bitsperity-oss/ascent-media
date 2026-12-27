import { Fraction } from "../core/numbers.js";
import { vessel } from "./water.js";

const check=u=>{
  if(!Number.isFinite(u)||u<0||u>1)throw RangeError("Anteil außerhalb des Gefäßes");
  return u;
};
// Inner dimensions in one unit throughout (dm gives litres).
// Reuse the vessel from class 7. Absolute dimensions, scale ratios
// and exact calibration marks are distinct kinds of measurement.
export function basin(kind,R,H){
  if(![R,H].every(Number.isFinite))throw RangeError("Innenmaße prüfen");
  const shape=vessel(kind,R,H);
  const {capacity}=shape,rim=Math.PI*R*R;
  function level(u){
    check(u);
    const h=H*u,r=shape.section(h),V=shape.volume(h),A=Math.PI*r*r;
    return {u,radius:r/R,area:A/rim,volume:V/capacity,h,r,A,V};
  }
  function fill(v){
    return level(shape.level(check(v)*capacity)/H);
  }
  function share(height,total=1){
    const value=x=>x instanceof Fraction?x:Fraction.decimal(x);
    const t=value(height);
    if(t.n<0n||t.n>t.d||value(total).n<0n)throw RangeError("Höhenanteil und Inhalt prüfen");
    const amount=value(total).mul(t);
    return kind==="cone"?amount.mul(t).mul(t):amount;
  }
  return {shape,kind,R,H,rim,capacity,level,fill,share};
}
