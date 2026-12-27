import { Fraction } from "../core/numbers.js";
import { arithmetic } from "./progression.js";

function count(n){
  if(!Number.isSafeInteger(n)||n<0||n>10000)throw RangeError("Anzahl der Glieder prüfen");
  return n;
}
function power(q,n){
  const k=BigInt(count(n));
  // The empty product is 1, so a recurrence with q=0 keeps its initial term.
  return new Fraction(q.n**k,q.d**k);
}
export function geometric(first,ratio,origin=0){
  if(!Number.isSafeInteger(origin))throw Error("Anfangsindex prüfen");
  const a=Fraction.from(first),q=Fraction.from(ratio);
  const next=v=>Fraction.from(v).mul(q);
  const term=n=>a.mul(power(q,n-origin));
  const sum=n=>{
    count(n);
    if(q.equals(1))return a.mul(n);
    const one=new Fraction(1);
    return a.mul(one.sub(power(q,n))).div(one.sub(q));
  };
  return {first:a,ratio:q,origin,next,term,sum};
}
export function progression(first,step,origin=0){
  const row=arithmetic(first,step,origin);
  function sum(n){
    if(!count(n))return new Fraction(0);
    return row.first.add(row.term(origin+n-1)).mul(n).div(2);
  }
  return {...row,sum};
}
// For finite sums the index bounds are inclusive. Lower > upper is an
// empty sum, useful for partial sums before the first measurement.
export function sigma(lo,hi,term){
  if(![lo,hi].every(Number.isSafeInteger))throw RangeError("Ganzzahlige Grenzen erwartet");
  const n=count(Math.max(0,hi-lo+1));
  let value=new Fraction(0);
  for(let j=0;j<n;j++)value=value.add(term(lo+j));
  return value;
}
