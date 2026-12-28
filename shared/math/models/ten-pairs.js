import {Fraction,gcd} from "../core/numbers.js";
import {factors} from "./groups.js";
import {placeText} from "./decimal-lens.js";

// A ruler with k decimal places has one tick per 1 / 10^k of a unit.
// Work with whole tick counts even when the nearest two ticks would
// project to the same floating-point value. An exact mark has no gap.
export function decimalMarks(q,k){
  if(!(q instanceof Fraction)||!Number.isInteger(k)||k<0||k>80)
    throw new RangeError("Bruch und Stellenzahl der Skala prüfen.");
  const scale=10n**BigInt(k),num=q.n*scale;
  const r=((num%q.d)+q.d)%q.d;
  const lower=(num-r)/q.d,upper=lower+BigInt(r!==0n);
  return {scale,lower,upper,exact:r===0n,offset:new Fraction(r,q.d),
    left:placeText(lower,k),right:placeText(upper,k)};
}

// Each row holds room for one 2 and one 5. Only factors present AFTER
// cancellation matter. A whole number has no such rows and needs no
// digits after the decimal separator. Examples are school-size integers.
export function tenPairs(n,d){
  if(![n,d].every(Number.isSafeInteger)||d<1||d>1e7)
    throw RangeError("Ganze Zahl und positiven Nenner bis zehn Millionen wählen.");
  const q=new Fraction(n,d),by=Number(gcd(n,d));
  const parts=factors(Number(q.d)),outside=parts.filter(p=>p!==2&&p!==5);
  const twos=parts.filter(p=>p===2).length,fives=parts.filter(p=>p===5).length;
  const rows=Array.from({length:Math.max(twos,fives)},(_,i)=>({two:i<twos,five:i<fives}));
  const missing=rows.flatMap(r=>!r.two?[2]:!r.five?[5]:[]);
  const finite=!outside.length,places=finite?rows.length:null;
  let end=null;
  if(finite){
    const base=10n**BigInt(places);
    const multiplier=base/q.d,numerator=multiplier*q.n;
    end={base,multiplier,numerator,text:placeText(numerator,places)};
  }
  return {n,d,q,by,parts,outside,twos,fives,rows,missing,finite,places,end};
}
