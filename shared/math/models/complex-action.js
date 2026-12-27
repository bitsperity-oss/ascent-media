import { rotate } from "./rotation.js";

// Columns are the images of 1 and i. Their order encodes orientation.
// A positive scale identifies an honest rotation, including when the
// input point happens to be the origin. Zero collapses the entire plane.
export function complexAction([a,b]){
  if(![a,b].every(Number.isFinite))throw RangeError("Zwei endliche Komponenten erwartet.");
  const s=Math.hypot(a,b),angle=s?Math.atan2(b,a):null;
  const apply=([x,y])=>[a*x-b*y,b*x+a*y];
  const first=[a,b],second=[-b,a];
  function split([x,y]){
    return {along:[x*a,x*b],across:[-y*b,y*a],result:apply([x,y])};
  }
  function frame(t){
    if(!(t>=0&&t<=1))throw RangeError("Fortschritt außerhalb des Wegs.");
    if(t===1)return {first,second,apply};
    const scale=1+(s-1)*t;
    const at=v=>rotate(v,(angle??0)*t).map(x=>scale*x);
    return {first:at([1,0]),second:at([0,1]),apply:at};
  }
  return {scale:s,angle,first,second,apply,split,frame};
}
