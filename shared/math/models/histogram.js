// Rectangles have abutting edges and their areas are the masses. A
// proposal can have any nonnegative total; never normalize an answer.
const real=x=>typeof x==="number"?x:x.number();
export function bins(edges,masses){
  if(!masses.length||edges.length!==masses.length+1||!edges.every(Number.isFinite))
    throw RangeError("Intervallgrenzen prüfen");
  return masses.map((m,i)=>{
    const a=edges[i],b=edges[i+1],mass=real(m);
    if(!(a<b&&Number.isFinite(mass)&&mass>=0))throw RangeError("Breite oder Gewicht prüfen");
    return {i,a,b,center:(a+b)/2,width:b-a,mass,height:mass/(b-a)};
  });
}
export function unitBins(masses,first=0){
  return bins(Array.from({length:masses.length+1},(_,i)=>first+i-.5),masses);
}
export function combined(rows,split){
  if(!Number.isInteger(split)||split<=0||split>=rows.length)throw RangeError("Innere Trennstelle erwartet");
  const groups=[rows.slice(0,split),rows.slice(split)];
  return bins([rows[0].a,rows[split].a,rows.at(-1).b],groups.map(g=>g.reduce((a,b)=>a+b.mass,0)));
}
