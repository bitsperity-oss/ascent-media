import { cross,dotProduct } from "./plane.js";
import { move3,unit3,scale3 } from "./space-frame.js";

// The true angle belongs to the plane of the vectors. A screen-space
// wedge would change its measure with the camera. For opposite vectors
// a hint selects one of the infinitely many possible semicircles.
export function spatialArc(a,b,{towards}={}){
  const u=unit3(a),v=unit3(b),n=cross(u,v),height=Math.hypot(...n);
  const angle=Math.atan2(height,dotProduct(u,v));
  let w;
  if(height>1e-12)w=unit3(cross(n,u));
  else if(angle<Math.PI/2)w=[0,0,0];
  else {
    if(!towards)throw RangeError("Halbkreise brauchen eine Zwischenrichtung");
    w=unit3(cross(cross(u,towards),u));
  }
  const at=t=>t===0?u:t===1?v:move3(scale3(u,Math.cos(angle*t)),w,Math.sin(angle*t));
  return {u,v,w,angle,at};
}
