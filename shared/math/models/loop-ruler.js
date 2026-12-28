import {period,factors} from "./groups.js";

// Bend a straight tape into a clockwise loop starting at the bottom.
// u is always a fraction of the length along its center line. The y
// coordinate uses sin² to stay stable up to the final, straight frame.
export function loopRuler(length,opening){
  if(!(length>0&&Number.isFinite(length)&&opening>=0&&opening<=1))
    throw new RangeError("Länge und Öffnung prüfen");
  const k=Math.PI*(1-opening),radius=k?length/(2*k):Infinity;
  const shift=k?radius*Math.sin(k/2)**2:0;
  function sample(u,offset=0){
    if(!(u>=0&&u<=1&&Number.isFinite(offset)&&offset<radius))throw new RangeError("Position auf dem Band prüfen");
    const angle=(2*u-1)*k;
    const x=k?radius*Math.sin(angle):(u-.5)*length;
    const y=k?2*radius*Math.sin(angle/2)**2-shift:0;
    return {angle,point:[x-offset*Math.sin(angle),y+offset*Math.cos(angle)]};
  }
  return {length,sample};
}

// Each column holds one occurrence of a prime. Equal factors can share a
// column only across rows. The last row uses every occupied column once.
export function commonFactors(a,b){
  const n=period(a,b);
  const items=factors(n);
  const rows=[a,b].map(denominator=>{
    let rest=denominator;
    return items.map(factor=>{
      if(rest%factor)return null;
      rest/=factor;
      return factor;
    });
  });
  return {n,items,rows};
}
