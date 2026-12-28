import { Fraction } from "../core/numbers.js";
import { polar } from "./geometry.js";

// A bar can have an arbitrary baseline. A part of a strip and a
// sector must always be measured against the very same whole.
export function countParts(counts){
  const n=counts.reduce((s,v)=>s+v,0);
  if(!counts.every(q=>Number.isSafeInteger(q)&&q>=0)||!Number.isSafeInteger(n)||n<=0)
    throw RangeError("Ein positives Ganzes aus nichtnegativen Anzahlen angeben");
  let end=0;
  const unit=new Fraction(1,n);
  const parts=counts.map((count,i)=>{
    const start=end,fraction=unit.mul(count);
    end+=count;
    return {i,count,start,end,fraction,percent:fraction.mul(100),degrees:fraction.mul(360)};
  });
  const direction=slot=>Math.PI*(2*slot/n-.5);
  const rim=(center,r,slot)=>polar(center,r,direction(slot));
  function pick([a,b],x,y){
    if(Math.hypot(x-a,y-b)<1)return;
    const theta=Math.atan2(x-a,b-y);
    return Math.round((theta<0?theta+Math.PI*2:theta)*n/(Math.PI*2));
  }
  return {parts,n,unit,direction,rim,pick};
}
