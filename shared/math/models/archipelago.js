import { Fraction as Q,clamp } from "../core/numbers.js";

export function archipelago(first=100){
  const gap=Q.from(first);
  if(gap.n<=0n)throw RangeError("Positiver Anfangsabstand erwartet.");
  return [{x:new Q(0),gap:null},{x:gap,gap}];
}
export function islandStep(sequence,share){
  const q=Q.from(share),last=sequence.at(-1);
  if(q.n<=0n||q.n>=q.d||q.d>10000n)throw RangeError("Nutze einen positiven Bruch unter 1 mit Nenner bis 10 000.");
  if(sequence.length>=34)throw RangeError("Ein Bild umfasst höchstens 34 Inseln.");
  const gap=last.gap.mul(q);
  return [...sequence,{x:last.x.add(gap),gap,q}];
}

// Subtract exact coordinates before converting to pixels. At 1:10^30 two
// adjacent islands would otherwise be rounded to the same floating value.
export function islandCamera(sequence,zoom,arrival=1){
  const end=sequence.at(-1),prev=sequence.at(-2);
  const scale=point=>{
    const a=600/point.x.number(),b=470/point.gap.number();
    return a*Math.max(1,b/a)**clamp(zoom);
  };
  const full=scale(end),before=prev.gap?scale(prev):full;
  const px=before*(full/before)**clamp(arrival);
  const dx=end.gap.number()*(1-clamp(arrival));
  return {px,project:point=>680+(point.x.sub(end.x).number()+dx)*px};
}
