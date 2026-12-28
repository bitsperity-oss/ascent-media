// Internal centimetres, with the amount in cubic centimetres.
// Moving the four vertical walls is a thought experiment. Only the
// receiving area changes. The model never discards part of the water.
export function waterShape(from,to,amount){
  if([from,to].some(v=>v.length!==2)||![...from,...to,amount].every(v=>Number.isFinite(v)&&v>0))
    throw RangeError("Zwei rechteckige Grundflächen und ein Volumen angeben");
  function at(t){
    if(!(Number.isFinite(t)&&t>=0&&t<=1))throw RangeError("Anteil außerhalb des Versuchs");
    const [width,depth]=from.map((q,i)=>t===1?to[i]:q*(to[i]/q)**t);
    const level=amount/(width*depth);
    return {width,depth,level,amount};
  }
  return {at};
}
