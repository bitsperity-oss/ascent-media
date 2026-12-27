// Input order. Each stage evaluates its own local rate at the value
// handed down by the preceding one. Zero factors need no special case.
export function chain(stages,x){
  if(!stages.length||!Number.isFinite(x))throw RangeError("Startwert und Abbildungen prüfen");
  const values=[x],rates=[],products=[1];
  for(const f of stages){
    const u=values.at(-1);
    if(f.domain&&!f.domain(u))throw RangeError("Zwischenwert außerhalb des Definitionsbereichs");
    const v=f.value(u),d=f.slope(u),s=products.at(-1)*d;
    if(![v,d,s].every(Number.isFinite))throw RangeError("Ungültiger Wert oder fehlende Steigung");
    values.push(v);rates.push(d);products.push(s);
  }
  return {values,rates,products,value:values.at(-1),slope:products.at(-1)};
}
export const stretchBy=a=>({value:x=>a*x,slope:()=>a});
export const shiftBy=a=>({value:x=>x+a,slope:()=>1});
export const squareStep={value:x=>x*x,slope:x=>2*x};
export const sineStep={value:Math.sin,slope:Math.cos};
