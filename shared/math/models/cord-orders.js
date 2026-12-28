import {Fraction} from "../core/numbers.js";
import {sharedUnit} from "./shared-unit.js";

// A length in metres may be an entire object, part of an object, or
// a quantity to measure in other units. The last two inverse problems
// have the same numerical answer and different dimensions.
const operations={join:"plus",gap:"minus",part:"times",measure:"over",whole:"over"};
export function cordOrder(idea,left,right){
  if(!Object.hasOwn(operations,idea))throw RangeError("Unbekannter Auftrag.");
  // Match labels and subdivision to the same reduced fractions. For
  // example an input of 2/4, displayed as 1/2, gives two divisions here.
  const [a,b]=[left,right].map(([n,d])=>{
    if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<1)throw RangeError("Zähler und Nenner prüfen.");
    return new Fraction(n,d);
  });
  const grid=sharedUnit([a,b].map(q=>[Number(q.n),Number(q.d)]));
  if(b.n<=0n||b.n>=b.d||a.sub(b).n<=0n)throw RangeError("Die zweite Zahl muss positiv und kleiner als eins und die erste Zahl sein.");
  const results={plus:a.add(b),minus:a.sub(b),times:a.mul(b),over:a.div(b)};
  const symbol=operations[idea],result=results[symbol],unit=idea==="measure"?"copies":"metres";
  const length=unit==="copies"?a:result;
  const piece=idea==="whole"?a.div(b.n):idea==="part"?a.div(b.d):idea==="measure"?b:new Fraction(1,grid.n);
  // All divisions and remainder marks are exact until their final
  // projection on the work surface. A final fraction is a fraction
  // of the template and need not equal the leftover in metres.
  const full=result.n/result.d,tail=result.sub(full);
  const rest=idea==="measure"?tail.mul(b):null;
  return {a,b,idea,grid,unit,symbol,result,results,full,tail,rest,piece,length};
}
