import { triple,rational } from "./triple.js";
import { spaceLine } from "./space-line.js";

// Reflection in a plane perpendicular to one coordinate axis. A free
// vector sees only the linear part, even when the mirror is translated.
export function axialReflection(axis,level=0){
  if(![0,1,2].includes(axis))throw RangeError("Achse 0, 1 oder 2 wählen");
  const h=rational(level);
  function vector(v){
    const w=triple(v);
    w[axis]=w[axis].mul(-1);
    return w;
  }
  function point(q){
    const w=vector(q);
    w[axis]=w[axis].add(h.mul(2));
    return w;
  }
  return {point,vector,line:g=>spaceLine(point(g.A),vector(g.u))};
}
