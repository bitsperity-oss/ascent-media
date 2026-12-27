import { corner,deg,polar,rad } from "./geometry.js";
import { distance,interpolate } from "./plane.js";
import { circles } from "./loci.js";
export function diameter(A,B){
  const O=interpolate(A,B,.5),r=distance(A,B)/2;
  if(!Number.isFinite(r)||r<=0)throw new RangeError("Zwei verschiedene Endpunkte erwartet");
  const start=Math.atan2(B[1]-A[1],B[0]-A[0]);
  function at(angle){
    if(!Number.isFinite(angle))throw new RangeError("Winkel prüfen");
    const a=((angle%360)+360)%360;
    const C=a===0?B:a===180?A:polar(O,r,start-rad(a));
    const base={A,B,O,r,C};
    if(C===A||C===B)return {...base,endpoint:C===A?"A":"B"};
    return {...base,alpha:deg(corner(B,A,C).size),beta:deg(corner(A,B,C).size),
      sight:deg(corner(A,C,B).size)};
  }
  return {O,r,at};
}
export function contacts(center,r,eye){
  if(!(Number.isFinite(r)&&r>0))throw new RangeError("Positiven Radius wählen");
  const d=distance(center,eye);
  if(d<r)return [];
  if(d===r)return [eye];
  const helper=diameter(center,eye);
  return circles(center,r,helper.O,helper.r).points;
}
