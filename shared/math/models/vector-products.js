import { inner,crossProduct,squared,triple,mult,translate,difference } from "./triple.js";

// Keep incidence, signs and lengths squared rational. Use atan2 rather
// than acos for display near the two parallel cases. A zero direction
// has no angle, but it does have well-defined products.
export function vectorProducts(a,b){
  const u=triple(a),v=triple(b);
  const dot=inner(u,v),normal=crossProduct(u,v);
  const u2=squared(u),v2=squared(v),area2=squared(normal);
  const area=Math.sqrt(area2.number()),valid=Boolean(u2.n&&v2.n);
  const angle=valid?Math.atan2(area,dot.number()):null;
  const acute=valid?Math.atan2(area,Math.abs(dot.number())):null;
  return {u,v,u2,v2,dot,normal,area2,area,angle,acute,parallel:valid&&!area2.n,
    perpendicular:valid&&!dot.n,degenerate:!valid};
}

export function projectOnto(u,v){
  const products=vectorProducts(u,v);
  const {dot,v2}=products;
  if(!v2.n)throw RangeError("Eine Projektionsrichtung darf nicht null sein");
  const coefficient=dot.div(v2);
  const projected=mult(v,coefficient),remainder=difference(u,projected);
  return {...products,projected,remainder,coefficient,
    signedLength:dot.number()/Math.sqrt(v2.number()),height2:squared(remainder)};
}

export function footOnLine(point,g){
  const projection=projectOnto(difference(point,g.A),g.u);
  const t=projection.coefficient,foot=g.point(t);
  return {foot,t,projection,distance2:projection.height2,image:translate(foot,projection.remainder,-1)};
}
