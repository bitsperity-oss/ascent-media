import { period } from "./groups.js";
import { equalParts } from "./equal-parts.js";

// Preserve the written denominators until the task explicitly asks to
// reduce. In particular 3/6 and 1/2 have the same location and different
// subdivisions on the original ruler.
export function sharedUnit(pairs,n){
  if(!Array.isArray(pairs)||!pairs.length)throw RangeError("Mindestens eine Einteilung angeben");
  const given=pairs.map(([k,d])=>equalParts(k,d));
  const least=given.reduce((d,q)=>period(d,q.parts),1);
  n??=least;
  if(!Number.isSafeInteger(n)||n<1||n%least)throw RangeError("Der gemeinsame Nenner passt nicht");
  const scales=given.map(q=>q.refine(n/q.parts));
  const counts=scales.map(q=>q.count);
  const sum=equalParts(counts.reduce((x,y)=>x+y),n);
  return {given,least,n,scales,counts,sum};
}
