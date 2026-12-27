// The one-sided limits are data supplied by the author or by a known
// continuous extension, never inferred from two nearby floating values.
export function seam(x,{left,right,at,minus=left(x),plus=right(x)}){
  if(!Number.isFinite(x)||at!==undefined&&!Number.isFinite(at)||
    ![minus,plus].every(n=>typeof n==="number"&&!Number.isNaN(n))||
    typeof left!=="function"||typeof right!=="function")throw RangeError("Grenzwerte und Stelle prüfen");
  const limit=minus===plus&&Number.isFinite(minus)?minus:undefined;
  const continuous=limit!==undefined&&limit===at;
  const value=t=>t<x?left(t):t>x?right(t):t===x?at:undefined;
  return {x,left,right,at,minus,plus,value,limit,continuous};
}
export function approachPair(f,d){
  if(!(d>0&&Number.isFinite(d)&&f.x-d<f.x&&f.x+d>f.x))throw RangeError("Abstand muss auf beiden Seiten positiv sein.");
  return [f.x-d,f.x+d].map(x=>[x,f.value(x)]);
}
