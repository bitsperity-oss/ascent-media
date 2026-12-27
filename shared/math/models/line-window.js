import { rational,float3 } from "./triple.js";
import { move3 } from "./space-frame.js";

// Each slab imposes a closed interval on the same parameter. Keep even
// single-point contacts. Handle lines parallel to a face before division.
export function lineWindow(g,box){
  if(box.length!==3)throw RangeError("Drei Achsen erwartet");
  let low,high;
  for(let i=0;i<3;i++){
    const [a,b]=box[i].map(rational),x=g.A[i],step=g.u[i];
    if(a.sub(b).n>=0n)throw RangeError("Leerer Ausschnitt");
    if(!step.n){
      if(x.sub(a).n<0n||x.sub(b).n>0n)return null;
      continue;
    }
    const l=(step.n>0n?a:b).sub(x).div(step),r=(step.n>0n?b:a).sub(x).div(step);
    if(!low||l.sub(low).n>0n)low=l;
    if(!high||r.sub(high).n<0n)high=r;
    if(high.sub(low).n<0n)return null;
  }
  const origin=float3(g.A),dir=float3(g.u);
  return {low,high,from:low.number(),to:high.number(),at:t=>move3(origin,dir,t)};
}
