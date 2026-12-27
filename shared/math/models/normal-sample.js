import { random } from "../core/numbers.js";

// Two independent standard normal variates from each pair of uniforms
// in the ideal Box–Muller model. The classroom data are simulated.
export function normalSample(law,count,seed=421){
  if(!Number.isSafeInteger(count)||count<1||count>100000||!Number.isSafeInteger(seed))
    throw RangeError("Ganze Anzahl und Startwert erforderlich");
  const rng=random(seed),values=[];
  while(values.length<count){
    const r=Math.sqrt(-2*Math.log(1-rng())),angle=2*Math.PI*rng();
    values.push(law.raw(r*Math.cos(angle)));
    if(values.length<count)values.push(law.raw(r*Math.sin(angle)));
  }
  return values;
}
