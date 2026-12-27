import { triple,rational,translate,difference,multiple,mult } from "./triple.js";
import { coefficients } from "./combination.js";

// A geometric path is independent of its time window. Preserve signs and
// rational parameters even for coordinates too close to resolve on screen.
export function spaceLine(start,direction){
  const A=Object.freeze(triple(start)),u=Object.freeze(triple(direction));
  if(!u.some(x=>x.n))throw RangeError("Eine Gerade braucht eine Richtung");
  const point=t=>translate(A,u,t);
  const parameter=q=>multiple(u,difference(q,A));
  const trace=(axis,level=0)=>{
    if(!u[axis])throw RangeError("Achse 0, 1 oder 2 wählen");
    const d=rational(level).sub(A[axis]);
    if(!u[axis].n)return {kind:d.n?"empty":"line"};
    const t=d.div(u[axis]);
    return {kind:"point",t,point:point(t)};
  };
  return Object.freeze({A,u,point,parameter,trace});
}
export const through3=(a,b)=>spaceLine(a,difference(b,a));

export function relative3(g,h){
  const result=coefficients(g.u,mult(h.u,-1),difference(h.A,g.A));
  if(result.rank===1)return {kind:result.kind==="empty"?"parallel":"same",result};
  if(result.kind==="empty")return {kind:"skew",result};
  const {a:t,b:s}=result;
  return {kind:"point",t,s,point:g.point(t),result};
}
