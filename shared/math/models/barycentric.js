import { entries } from "./rational-matrix.js";
import { rational } from "./triple.js";

const zero=rational(0),third=rational("1/3"),half=rational("1/2");
const dot=(u,v)=>u.reduce((s,x,i)=>s.add(x.mul(v[i])),zero);
const sub=(u,v)=>u.map((x,i)=>x.sub(v[i]));

// Work in any ambient dimension. Keep the sum: it is both the test for
// an affine combination and the multiplier of a common translation.
export function weightedPoint(points,weights){
  const vertices=entries(points);
  if(weights.length!==vertices.length)throw RangeError("Ein Gewicht je Punkt erwartet");
  const w=weights.map(rational),sum=w.reduce((s,x)=>s.add(x),zero);
  const point=vertices[0].map((_,j)=>dot(w,vertices.map(a=>a[j])));
  const affine=sum.equals(1),convex=affine&&w.every(x=>x.n>=0n);
  return {point,sum,affine,convex,weights:w};
}

export function triangleFrame(A,B,C){
  const vertices=entries([A,B,C]),[a,b,c]=vertices,u=sub(b,a),v=sub(c,a);
  const uu=dot(u,u),vv=dot(v,v),uv=dot(u,v),det=uu.mul(vv).sub(uv.mul(uv));
  if(!det.n)throw RangeError("Drei Ecken außerhalb einer gemeinsamen Geraden wählen");
  const at=w=>{
    const result=weightedPoint(vertices,w);
    if(!result.affine)throw RangeError("Die Gewichte müssen sich zu eins addieren");
    return result.point;
  };
  function weights(q){
    if(q.length!==a.length)throw RangeError("Dimension prüfen");
    const x=q.map(rational),d=sub(x,a),du=dot(d,u),dv=dot(d,v);
    const t=du.mul(vv).sub(dv.mul(uv)).div(det);
    const s=dv.mul(uu).sub(du.mul(uv)).div(det);
    const w=[rational(1).sub(t).sub(s),t,s];
    // In space the Gram system also has a solution for a point outside
    // the plane. Reject that projection unless it really is the point.
    return at(w).every((a,i)=>a.equals(x[i]))?w:null;
  }
  const midpoints=vertices.map((_,i)=>at(vertices.map((_,j)=>j===i?zero:half)));
  return {vertices,midpoints,centroid:at([third,third,third]),at,weights,area2:det.div(4)};
}
