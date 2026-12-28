import { equalParts } from "./equal-parts.js";

// One column has three square metres in A and five in B.
// In each column two or three of the square metres are in bloom.
export function flowerBeds(a,b){
  if(![a,b].every(Number.isSafeInteger)||a<1||a>12||b<1||b>7)throw RangeError("Spalten der Beete prüfen");
  const first=equalParts(2,3,3*a),last=equalParts(3,5,5*b);
  return {a,b,first,last,smaller:first.unit.sub(last.unit).n<0n,
    left:first.total.number(),right:last.total.number(),difference:first.total.sub(last.total).number()};
}
