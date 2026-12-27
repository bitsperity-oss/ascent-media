import { Fraction } from "../core/numbers.js";
// The index origin is explicit. Rows of a growing garden start at 1,
// financial ledgers and elapsed time at 0.
export function arithmetic(first,step,origin=1){
  const a=Fraction.from(first),d=Fraction.from(step);
  if(!Number.isSafeInteger(origin))throw Error("Anfangsindex prüfen");
  function next(value){return Fraction.from(value).add(d);}
  function term(n){
    if(!Number.isSafeInteger(n)||n<origin)throw RangeError("Kein Index der Folge");
    return a.add(d.mul(n-origin));
  }
  return {first:a,step:d,next,term,origin};
}
export function generate(length,first,next){
  if(!Number.isSafeInteger(length)||length<0||length>10000)throw RangeError("Länge der Folge prüfen");
  const terms=[];
  for(let i=0;i<length;i++)terms.push(i?next(terms[i-1],i):first);
  return terms;
}
