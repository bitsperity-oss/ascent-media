import { clamp } from "../core/numbers.js";

// Material coordinates are centimetres along the unbent wire.
// The part beyond the bend turns rigidly, with no change of length.
export function bend(total,first,progress){
  if(![total,first,progress].every(Number.isFinite)||first<=0||first>=total)
    throw RangeError("Biegestelle im Inneren angeben");
  const a=clamp(progress)*Math.PI/2;
  const u=a===Math.PI/2?0:Math.cos(a),v=Math.sin(a);
  function point(s){
    if(!Number.isFinite(s)||s<0||s>total)throw RangeError("Position auf dem Draht prüfen");
    const ds=s-first;
    return ds<=0?[ds,0]:[u*ds,-v*ds];
  }
  return {point,start:point(0),end:point(total),normal:[v,u],remaining:total-first};
}
