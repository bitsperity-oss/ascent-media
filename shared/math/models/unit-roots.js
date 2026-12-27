import { Fraction as Q } from "../core/numbers.js";
import { rational } from "./triple.js";

// Unit-circle target of argument phase (integer degrees), z^n = target.
// Keep the full set in [0,360) as exact fractions, even for heptagons.
// The angle is tested modulo full turns, never by distance in pixels.
export function unitRoots(n,phase=0){
  if(!Number.isSafeInteger(n)||n<1||n>360||!Number.isSafeInteger(phase))throw RangeError("Grad und Zielwinkel prüfen");
  const a=((phase%360)+360)%360;
  const angles=Array.from({length:n},(_,k)=>new Q(a+360*k,n));
  const image=angle=>{
    const v=rational(angle).mul(n);
    const d=v.d*360n;
    return new Q(((v.n%d)+d)%d,v.d);
  };
  const has=angle=>image(angle).equals(a);
  return {n,angles,phase:a,image,has};
}
