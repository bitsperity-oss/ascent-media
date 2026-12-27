import { derivative } from "./derivative.js";
import { rational } from "./triple.js";

// One exact Newton step on a rational polynomial. A zero is already
// success even if it is multiple. Other horizontal tangents have no
// axis intercept. Keep the tangent itself for a drawing or a proof.
export function newton(f){
  const d=derivative(f);
  return value=>{
    const x=rational(value),y=f.exact(x),slope=d.exact(x);
    const tangent=u=>y.add(slope.mul(rational(u).sub(x)));
    const residual=y.n<0n?y.mul(-1):y;
    const base={x,y,slope,tangent,residual};
    if(!y.n)return {...base,kind:"root"};
    if(!slope.n)return {...base,kind:"horizontal"};
    const correction=y.div(slope);
    return {...base,kind:"step",correction,next:x.sub(correction)};
  };
}
