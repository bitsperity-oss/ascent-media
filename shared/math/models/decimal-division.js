import { longDivision } from "./long-division.js";

// A finite state is the remainder BEFORE bringing the next zero down.
// Stop at the first return, not on equal digits. The leading nonperiodic
// digits are recorded separately. A zero remainder ends the expansion.
export function decimalDivision(n,d,{limit=4096}={}){
  const integer=longDivision(n,d);
  if(!Number.isInteger(limit)||limit<1||limit>65536)throw RangeError("Stellenzahl prüfen");
  const steps=[],seen=new Map();
  let r=integer.rest,begin=null;
  const divisor=BigInt(d);
  while(r!==0){
    if(seen.has(r)){begin=seen.get(r);break;}
    if(steps.length>=limit)throw RangeError("Längere Dezimalentwicklung als vorgesehen");
    seen.set(r,steps.length);
    const available=BigInt(r)*10n,digit=available/divisor,taken=digit*divisor;
    const rest=Number(available-taken);
    steps.push({carried:r,available:String(available),digit:Number(digit),taken:String(taken),rest});
    r=rest;
  }
  const digits=steps.map(s=>s.digit).join("");
  const prefix=digits.slice(0,begin??digits.length),period=begin===null?"":digits.slice(begin);
  function at(i){
    if(!Number.isSafeInteger(i)||i<0)throw RangeError("Nachkommastelle prüfen");
    if(i<steps.length)return steps[i];
    if(!period)return;
    return steps[begin+(i-begin)%period.length];
  }
  return {n,d,integer,steps,begin,prefix,period,at};
}
