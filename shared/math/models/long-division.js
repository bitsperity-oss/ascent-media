// Write a digit for every place beginning with the first prefix large
// enough to share. Leading zeroes may disappear, internal ones cannot.
// No floating point quotients, even near the safe integer limit.
export function longDivision(n,d){
  if(![n,d].every(Number.isSafeInteger)||n<0||d<1)
    throw RangeError("Ein natürlicher Vorrat und ein positiver Teiler nötig");
  const input=[...String(n)].map(Number),steps=[];
  let r=0,answer=0;
  for(const [index,next] of input.entries()){
    const place=input.length-index-1;
    const available=10*r+next;
    const digit=Number(BigInt(available)/BigInt(d));
    const taken=d*digit,rest=available-taken;
    if(digit||steps.length||place===0){
      steps.push({place,index,next,carried:r,available,digit,taken,rest});
      answer=10*answer+digit;
    }
    r=rest;
  }
  return {n,d,input,steps,answer,rest:r};
}
