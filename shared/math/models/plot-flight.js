import { plane } from "./plane.js";

// Interpolate a window in data units. The span changes at a constant
// logarithmic rate. Where the source and destination have a common
// fixed point (same fractional position), it stays at that position.
// Equal spans give a pure translation. Never interpolate bitmap pixels.
function interval([a,b],[c,d]){
  const before=b-a,after=d-c;
  if(![a,b,c,d,before,after].every(Number.isFinite)||before<=0||after<=0)
    throw RangeError("Zwei nichtleere Achsenbereiche angeben");
  const ratio=after/before;
  if(!Number.isFinite(ratio)||!ratio)throw RangeError("Maßstabswechsel zu groß");
  const delta=ratio-1;
  return t=>{
    if(!t)return [a,b];
    if(t===1)return [c,d];
    const u=delta?Math.expm1(t*Math.log(ratio))/delta:t;
    const low=(1-u)*a+u*c,high=(1-u)*b+u*d;
    if(!(Number.isFinite(low)&&Number.isFinite(high)&&low<high))
      throw RangeError("Zahlengenauigkeit für den Ausschnitt reicht nicht aus");
    return [low,high];
  };
}

// A smaller subdivision appears only if there is room for it. Keep
// integer index axes on a step of one even in a very close view.
function spacing(steps,min){
  if(!(Number.isFinite(min)&&min>0)||!Array.isArray(steps)||!steps.length||
    steps.some((s,i)=>!(Number.isFinite(s)&&s>0)||i&&s>=steps[i-1]))
    throw RangeError("Schrittweiten von grob nach fein angeben");
  return scale=>{
    const value=steps.findLast(n=>n*scale>=min);
    if(value===undefined)throw RangeError("Abstand zwischen Teilstrichen zu klein");
    return value;
  };
}

export function plotFlight([x,y],[u,v],{view=[102,62,584,223],
  dx=[1],dy=[1],gapX=41,gapY=28,square=false}={}){
  const horizontal=interval(x,u),vertical=interval(y,v);
  const xStep=spacing(dx,gapX),yStep=spacing(dy,gapY);
  if(view.length!==4||!view.every(Number.isFinite)||view[2]<=0||view[3]<=0)
    throw RangeError("Rechteckige Bildfläche angeben");
  function equalUnits([a,b],[c,d]){
    const across=(b-a)/view[2],up=(d-c)/view[3];
    return Math.abs(across-up)<=1e-10*across;
  }
  if(square&&(!equalUnits(x,y)||!equalUnits(u,v)))
    throw RangeError("Für gleiche Einheiten das Seitenverhältnis der Bildfläche einhalten");
  function at(t){
    if(!(Number.isFinite(t)&&t>=0&&t<=1))throw RangeError("Fortschritt zwischen 0 und 1 wählen");
    const g=plane(horizontal(t),vertical(t),view,square);
    return {g,dx:xStep(g.sx),dy:yStep(g.sy)};
  }
  at(0);at(1);
  return at;
}
