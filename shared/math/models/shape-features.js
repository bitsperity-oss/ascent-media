import { convex,anglesOf } from "./polygon.js";
import { minus,unit,det } from "./geometry.js";
import { distance } from "./plane.js";

// For ideal, strictly convex drawings. There is no fuzzy marking of a
// student's sketch. The tolerance only covers numerical transformations.
export function features(points){
  const n=points.length;
  if(![3,4].includes(n)||!points.every(v=>v.length===2&&v.every(Number.isFinite))||!convex(points))
    throw new RangeError("Ein konvexes Drei- oder Viereck angeben.");
  const next=i=>points[(i+1)%n];
  const sides=points.map((a,i)=>distance(a,next(i)));
  const angles=anglesOf(points),eps=1e-8;
  const right=angles.map(a=>Math.abs(a-90)<eps);
  const same=(i,j)=>Math.abs(sides[i]-sides[j])<=eps*Math.max(sides[i],sides[j]);
  const all=sides.every((_,j)=>same(0,j));
  const result={angles,right,sides};
  if(n===3)return {...result,equilateral:all,isosceles:same(0,1)||same(1,2)||same(2,0),
    kind:right.some(Boolean)?"right":angles.some(x=>x>90)?"obtuse":"acute"};
  const edges=points.map((a,i)=>unit(minus(next(i),a)));
  const opposite=[0,1].map(i=>Math.abs(det(edges[i],edges[i+2]))<eps);
  const rectangle=right.every(Boolean);
  return {...result,opposite,trapezoid:opposite.some(Boolean),parallelogram:opposite.every(Boolean),
    kite:same(0,1)&&same(2,3)||same(1,2)&&same(3,0),rhombus:all,rectangle,square:rectangle&&all};
}
