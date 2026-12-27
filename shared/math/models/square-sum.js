import { Fraction as Q } from "../core/numbers.js";
import { rational } from "./triple.js";

// F(n) − F(n−1) = n², F(0) = 0. No iteration or drawing limit.
export function squareSum(n){
  const k=Q.from(n);
  if(k.n<0n||k.d!==1n)throw RangeError("Nichtnegative ganze Grenze erwartet");
  return k.mul(k.add(1)).mul(k.mul(2).add(1)).div(6);
}
export function squareStairs(length,n){
  const b=rational(length),count=Q.from(n);
  if(b.n<=0n||count.d!==1n||count.n<1n)throw RangeError("Positive Länge und Anzahl erwartet");
  const dx=b.div(count),factor=dx.mul(dx).mul(dx);
  const lower=factor.mul(squareSum(count.sub(1))),upper=factor.mul(squareSum(count));
  const limit=b.mul(b).mul(b).div(3);
  return {dx,factor,lower,upper,limit,gap:upper.sub(lower)};
}
