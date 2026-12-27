import { difference,inner,squared,rational,mult } from "./triple.js";
import { solvePair } from "./system.js";
import { vectorProducts,footOnLine } from "./vector-products.js";

// Solve both orthogonality conditions, even when the displayed line
// segments do not include the two feet. For parallel lines one point
// can be chosen freely, and there is no preferred cross-product axis.
export function commonNormal(g,h){
  const q=vectorProducts(g.u,h.u),d=difference(h.A,g.A);
  let t,s;
  const rows=[[q.u2,q.dot.mul(-1),inner(d,g.u)],[q.dot,q.v2.mul(-1),inner(d,h.u)]];
  if(q.parallel){
    t=rational(0);s=footOnLine(g.A,h).t;
  }else{
    const pair=solvePair(...rows);
    t=pair.x;s=pair.y;
  }
  const P=g.point(t),Q=h.point(s),gap=difference(Q,P),distance2=squared(gap);
  const component=q.parallel?null:inner(d,q.normal).div(q.area2);
  const kind=q.parallel?(distance2.n?"parallel":"same"):(distance2.n?"skew":"point");
  return {kind,P,Q,gap,distance2,t,s,rows,component,n:q.normal,
    projected:q.parallel?null:mult(q.normal,component)};
}
