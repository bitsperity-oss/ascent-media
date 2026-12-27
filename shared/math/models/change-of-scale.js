import { normal } from "./normal.js";

// Y = (X − origin)/unit with unit positive. Densities transform
// inversely to interval widths. Preserve the correspondence of bounds.
export function changeOfScale(X,origin=X.mean,unit=X.sd){
  if(!(unit>0)||![origin,unit].every(Number.isFinite))throw RangeError("Maßstab und Nullpunkt prüfen");
  const map=x=>(x-origin)/unit,back=y=>origin+unit*y;
  const Y=normal(map(X.mean),X.sd/unit);
  const height=y=>unit*X.height(back(y));
  function interval(a,b){
    const mass=X.between(a,b);
    return {lo:map(a),hi:map(b),mass};
  }
  return {X,Y,origin,unit,map,back,height,interval};
}
