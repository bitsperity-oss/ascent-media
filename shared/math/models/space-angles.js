import { vectorProducts,projectOnto } from "./vector-products.js";
import { mult,squared } from "./triple.js";

// Unoriented angle between lines or between two planes. Reverse the
// second arrow when needed for drawing the smaller wedge.
export function smallerAngle(a,b){
  const q=vectorProducts(a,b);
  if(q.degenerate)throw RangeError("Zwei Richtungen ungleich null verwenden");
  const flip=q.dot.n<0n;
  const cos2=q.dot.mul(q.dot).div(q.u2.mul(q.v2));
  return {angle:q.acute,full:q.angle,flip,a:q.u,b:flip?mult(q.v,-1):q.v,cos2};
}
export function linePlaneAngle(g,E){
  const {dot,area,u2,v2,remainder,projected}=projectOnto(g.u,E.n);
  // atan2 remains accurate for a grazing ray as well as a normal hit.
  const angle=Math.atan2(Math.abs(dot.number()),area);
  const complement=Math.atan2(area,Math.abs(dot.number()));
  const sin2=dot.mul(dot).div(u2.mul(v2));
  return {angle,complement,sin2,parallel:dot.n===0n,normal:!squared(remainder).n,
    along:remainder,across:projected,orientedNormal:dot.n<0n?mult(E.n,-1):E.n};
}
