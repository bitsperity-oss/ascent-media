import { motion } from "./motion.js";

// For coupled motion (e.g. a lens and its subject), every quantity must
// come from the SAME instant. Independently rounding the channels at
// different midpoints can construct a physically impossible picture.
// The returned motion is for geometry only. Keep the original m for
// caption timing, reduced-motion preferences and unrelated decorations.
export function stills(...times){
  if(!times.length||times.some((t,i)=>!Number.isFinite(t)||i>0&&!(times[i-1]<t)))
    throw RangeError("Standbilder in zeitlicher Reihenfolge angeben");
  const frames=times.map(t=>motion(t));
  const switches=times.slice(1).map((t,i)=>times[i]/2+t/2);
  return m=>m.reduced?frames[1+switches.findLastIndex(t=>m.t>=t)]:m;
}
