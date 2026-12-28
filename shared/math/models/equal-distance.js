import {plus,minus,times,unit,perp,reflect} from "./geometry.js";
import {distance,interpolate} from "./plane.js";

// The line of equal distances and the cross-section of two congruent
// circles. Only the half chord needs a square root. At tangency P=Q
// cannot supply two distinct points for a straightedge.
export function equalDistance(a,b){
  const half=distance(a,b)/2;
  if(!Number.isFinite(half)||!(half>0))throw RangeError("Zwei verschiedene Punkte wählen");
  const middle=interpolate(a,b,.5),normal=perp(unit(minus(b,a)));
  const at=t=>plus(middle,times(normal,t));
  function cuts(radius){
    if(!Number.isFinite(radius)||radius<0)throw RangeError("Radius prüfen");
    if(radius<half)return [];
    if(radius===half)return [middle];
    const t=Math.sqrt((radius-half)*(radius+half));
    return [at(-t),at(t)];
  }
  function matches(p,q,epsilon=1e-8){
    if(distance(p,q)<=epsilon)return false;
    return distance(reflect(p,q)(a),b)<=epsilon;
  }
  return {middle,half,normal,at,cuts,matches};
}
