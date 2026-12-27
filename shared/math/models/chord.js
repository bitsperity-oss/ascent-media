import { polar,corner,rad,deg } from "./geometry.js";
import { distance } from "./plane.js";

// The observer angle runs anticlockwise from A. The sight angle is
// measured on the two rays, never supplied by the theorem being tested.
export function chord(O,r,angle,{start=90-angle/2}={}){
  if(!(angle>0&&angle<=180&&Number.isFinite(r)&&r>0&&[...O,start].every(Number.isFinite)))
    throw RangeError("Kreis und kleinen Mittelpunktswinkel prüfen");
  const point=position=>polar(O,r,-rad(start+position));
  const A=point(0),B=point(angle);
  const base={O,r,angle,start,A,B};
  function at(position){
    if(!Number.isFinite(position))throw RangeError("Position prüfen");
    const u=((position%360)+360)%360;
    const endpoint=u===0?"A":u===angle?"B":null;
    const C=endpoint==="A"?A:endpoint==="B"?B:point(u);
    if(endpoint)return {...base,C,endpoint};
    const sight=deg(corner(A,C,B).size);
    return {...base,C,sight,short:u<angle,nearest:Math.min(distance(A,C),distance(B,C))};
  }
  return {...base,point,at};
}
