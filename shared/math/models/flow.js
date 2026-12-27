// An ideal splitter. A fixed supply is shared in proportion to open slots.
// Closing the intake when all slots are shut avoids a fictitious sink.
export function distribute(inlet,openings){
  if(!(inlet>=0)||!Number.isFinite(inlet)||openings.some(x=>x<0||!Number.isFinite(x)))
    throw new RangeError("Negative oder ungültige Durchflussmenge");
  const sum=openings.reduce((a,b)=>a+b,0);
  return openings.map(x=>sum?inlet*x/sum:0);
}
export function supply(count,rate,capacity){
  if(![count,rate,capacity].every(Number.isFinite)||count<0||rate<0||capacity<0||!Number.isInteger(count))
    throw new RangeError("Zahl, Rate und Kapazität prüfen");
  const total=count*rate;
  return {total,time:capacity===0?0:total?capacity/total:Infinity,
    volume:t=>Math.min(capacity,total*Math.max(0,t))};
}
