import { track } from "./motion.js";

// Drive a calculation and its visible input with the very same number.
// An authored event between two ticks (e.g. first contact at 4 − √2)
// must remain reachable without crossing it early by rounding the clock.
export function decimalTrack(digits,...keys){
  if(!Number.isInteger(digits)||digits<0||digits>15||keys.some(([,v])=>typeof v!=="number"))
    throw RangeError("Dezimalspur mit einzelnen Zahlen und 0 bis 15 Nachkommastellen angeben");
  const sample=track(...keys),scale=10**digits;
  const tick=x=>Math.round(x*scale);
  const events=new Map();
  for(const [,value] of keys){
    const i=tick(value);
    if(!Number.isSafeInteger(i))throw RangeError("Dezimalspur außerhalb des sicheren Zahlenbereichs");
    if(i/scale===value)continue;
    const slot=i/scale>value?i-1:i;
    if(events.has(slot)&&events.get(slot)!==value)
      throw RangeError("Die Uhr braucht für diese Ereignisse eine feinere Teilung");
    events.set(slot,value);
  }
  return (time,reduced=false)=>{
    const x=sample(time,reduced),i=tick(x);
    if(!Number.isSafeInteger(i))throw RangeError("Dezimalspur außerhalb des sicheren Zahlenbereichs");
    const near=i/scale;
    if(!events.size||near===x)return near||0;
    const event=events.get(near>x?i-1:i);
    if(event==null)return near||0;
    if(event===x)return x;
    if(near>x&&event<near&&event>x)return (i-1)/scale;
    if(near<x&&event>near&&event<x)return (i+1)/scale;
    return near||0;
  };
}
