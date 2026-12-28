import { Fraction as Q } from "../core/numbers.js";

// 1 : d compares lengths in the same unit. Physical map centimetres
// and real metres are independent of any on-screen magnification.
export function drawingScale(denominator){
  const d=Q.from(denominator);
  if(d.n<=0n)throw RangeError("Maßstabszahl muss positiv sein");
  function length(x){
    const value=Q.from(x);
    if(value.n<0n)throw RangeError("Eine Länge darf nicht negativ sein");
    return value;
  }
  return {denominator:d,metres:cm=>length(cm).mul(d).div(100),
    onPaper:m=>length(m).mul(100).div(d),
    enlarge:factor=>drawingScale(d.div(length(factor)))};
}
