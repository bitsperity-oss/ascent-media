import { Fraction as Q } from "../core/numbers.js";

// Units are counted, not rounded. Preserve terminal zeroes whenever
// the number of written places is itself part of the explanation.
export function placeText(n,places=2){
  if(!(Number.isSafeInteger(n)||typeof n==="bigint")||!Number.isInteger(places)||places<0||places>80)
    throw RangeError("Stellenwert prüfen");
  const sign=n<0?"−":"";
  const digits=String(n<0?-n:n).padStart(places+1,"0");
  if(!places)return sign+digits;
  return sign+digits.slice(0,-places)+","+digits.slice(-places);
}

// The right endpoint is allowed. It is the left endpoint of the
// next section, except at one, the end of the measuring instrument.
export function decimalLens(section,step){
  if(!Number.isInteger(section)||section<0||section>9||!Number.isInteger(step)||step<0||step>10)
    throw RangeError("Zehntel und Teilstrich prüfen");
  const left=10*section,right=left+10,index=left+step;
  return {section,step,left,right,index,point:new Q(index,100),
    text:placeText(index),a:placeText(section,1),b:placeText(section+1,1)};
}
