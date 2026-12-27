import { spaceFrame,delta3,move3,origin } from "./space-frame.js";
import { cross,dotProduct } from "./plane.js";

// Present an oblique world plane as a horizontal stage without
// changing distances, handedness or the meaning of reflected points.
export function orientedView(center,{u,v,n},options={}){
  const axes=[u,v,n];
  if(axes.some(w=>w.length!==3||!w.every(Number.isFinite)||Math.abs(dotProduct(w,w)-1)>1e-9)||
    axes.some((a,i)=>axes.some((b,j)=>i!==j&&Math.abs(dotProduct(a,b))>1e-9))||dotProduct(cross(u,v),n)<0)
    throw RangeError("Rechtshändiges orthonormales Dreibein erwartet");
  const c=spaceFrame({...options,target:origin});
  const local=P=>axes.map(e=>dotProduct(delta3(center,P),e));
  const rotate=q=>axes.reduce((w,e,i)=>move3(w,e,q[i]),origin);
  const world=q=>move3(center,rotate(q));
  const normal=rotate(c.normal),project=P=>c.project(local(P));
  return {local,world,normal,project,unit:c.unit,depth:P=>dotProduct(P,normal)};
}
