import { dotProduct } from "./plane.js";
import { move3 } from "./space-frame.js";

// Parallel projection. A point is hidden by a bounded plane patch iff
// its ray towards the eye hits that plane at a positive distance inside
// the box. All seven inequalities are affine along a straight segment.
export function planeCover(path,section,box,eye){
  if(!path)return [];
  const {unit,dist,eps}=section,{from,to,at}=path;
  const full=[{a:from,b:to,hidden:false}],den=dotProduct(unit,eye);
  if(section.points.length<3||Math.abs(den)<1e-10)return full;
  function gaps(t){
    const P=at(t),k=-dist(P)/den,Q=move3(P,eye,k);
    return [k,...box.flatMap(([l,r],i)=>[Q[i]-l,r-Q[i]])].map(x=>Math.abs(x)<eps?0:x);
  }
  const left=gaps(from),right=gaps(to);
  if(left[0]<=0&&right[0]<=0)return full;
  let a=from,b=to;
  for(const [i,l] of left.entries()){
    const r=right[i];
    if(l<0&&r<0)return full;
    if(l>=0&&r>=0)continue;
    const cut=from+(to-from)*(l/(l-r));
    if(l<0)a=Math.max(a,cut);else b=Math.min(b,cut);
    if(b<a)return full;
  }
  if(a===b&&from!==to)return full;
  const parts=[{a,b,hidden:true}];
  if(a>from)parts.unshift({a:from,b:a,hidden:false});
  if(b<to)parts.push({a:b,b:to,hidden:false});
  return parts;
}
