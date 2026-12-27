import { Fraction } from "../core/numbers.js";
// Keep the classification and the vertex exact, even when a rounded pair
// of roots would look like one. The distance from the axis is unsigned.
export function discriminant(a,b,c){
  [a,b,c]=[a,b,c].map(Fraction.from);
  if(a.equals(0))throw RangeError("a muss von null verschieden sein");
  const D=b.mul(b).sub(a.mul(c).mul(4));
  const count=D.n<0n?0:D.n===0n?1:2;
  const h=b.mul(-1).div(a.mul(2));
  const k=D.mul(-1).div(a.mul(4));
  const radiusSquared=D.div(a.mul(a).mul(4));
  return {a,b,c,D,count,h,k,radiusSquared,sum:h.mul(2),product:c.div(a)};
}
