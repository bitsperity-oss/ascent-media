import { bisection } from "./bisection.js";
import { rational } from "./triple.js";

// Log the decision BEFORE shrinking the bracket. An exact endpoint
// needs no decision. A midpoint hit terminates the search immediately.
export function halvingLog(f,a,b,count){
  if(!Number.isSafeInteger(count)||count<0||count>256)throw RangeError("Zahl der Teilungen prüfen.");
  let last=bisection(f,rational(a),rational(b));
  const brackets=[last],steps=[];
  for(let i=0;i<count&&!last.root;i++){
    const {test,next}=last.halve();
    const keep=next.root?"hit":next.a.x.equals(last.a.x)?"left":"right";
    steps.push({before:last,test,keep,after:next});
    brackets.push(next);
    last=next;
  }
  return {brackets,steps,last};
}

// An upper bound, not a measured error. These functions also apply to
// search intervals that are not tied to evaluations of a particular f.
export function halfBounds(length,n){
  const L=rational(length);
  if(L.n<0n||!Number.isSafeInteger(n)||n<0||n>4096)throw RangeError("Breite und Teilungszahl prüfen.");
  const width=L.div(2n**BigInt(n));
  return {width,error:width.div(2)};
}

export function neededHalvings(length,limit){
  const eps=rational(limit);
  if(eps.n<=0n)throw RangeError("Eine positive Fehlerschranke angeben.");
  let n=0,error=halfBounds(length,0).error;
  while(error.sub(eps).n>0n){
    if(n===4096)throw RangeError("Zu viele Schritte.");
    error=error.div(2);
    n++;
  }
  return {n,error,previous:n?error.mul(2):null};
}
