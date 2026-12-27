import { Fraction } from "../core/numbers.js";

// Keep the written digits independent of both a format and a display unit.
// A decade is an exact ratio even at and below the micrometre.
export function ten(exponent){
  if(!Number.isSafeInteger(exponent)||Math.abs(exponent)>180)throw RangeError("Zehnerexponent prüfen");
  const factor=10n**BigInt(Math.abs(exponent));
  return exponent<0?new Fraction(1,factor):new Fraction(factor);
}
export function normalized(input){
  const value=Fraction.decimal(input);
  if(!value.n)throw RangeError("Null hat keine eindeutige Normdarstellung.");
  const negative=value.n<0n;
  const [whole,tail=""]=String(input).trim().replace(/^[+−-]/,"").split(/[.,]/);
  const all=whole+tail;
  const exponent=whole.length-1-all.search(/[1-9]/);
  const digits=all.replace(/^0+|0+$/g,"");
  const sign=negative?"−":"";
  function plain(shift=0){
    if(!Number.isInteger(shift)||Math.abs(shift)>180)throw RangeError("Stellenzahl prüfen");
    const n=1+exponent+shift;
    if(n<=0)return sign+"0,"+"0".repeat(-n)+digits;
    if(n>=digits.length)return sign+digits.padEnd(n,"0");
    return sign+digits.slice(0,n)+","+digits.slice(n);
  }
  return {value,exponent,digits,plain,coefficient:plain(-exponent)};
}

const metric=[[3,"km"],[0,"m"],[-2,"cm"],[-3,"mm"],[-6,"µm"],[-9,"nm"]];
export function metricLength(coefficient,exponent){
  const q=normalized(coefficient);
  if(q.value.n<0n||!Number.isSafeInteger(exponent))throw RangeError("Positive Länge erwartet");
  const [e,unit]=metric.find(([e])=>q.exponent+exponent>=e)??metric.at(-1);
  return q.plain(exponent-e)+" "+unit;
}
export function superscript(n){
  if(!Number.isSafeInteger(n))throw RangeError("Ganzzahliger Exponent erwartet");
  return [...String(n)].map(k=>k==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[+k]).join("");
}
