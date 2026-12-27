import { Fraction } from "../core/numbers.js";
// Percentages here are numbers such as 20 for 20 %. Factors are fractions.
// A percentage-point difference and a relative change need different bases.
const f=Fraction.from;
export const factor=p=>f(p).div(100);
export const changed=(base,p)=>f(base).mul(factor(p).add(1));
export const portionOf=(base,p)=>f(base).mul(factor(p));
export const percentOf=(part,base)=>f(part).div(base).mul(100);
export const recover=(part,p)=>f(part).div(factor(p));
export function difference(previous,next){
  const points=f(next).sub(previous);
  return {points,relative:f(previous).equals(0)?null:percentOf(points,previous)};
}
