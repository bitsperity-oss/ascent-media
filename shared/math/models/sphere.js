import { triple,squared,difference,inner,rational } from "./triple.js";
import { spacePlane,footOnPlane } from "./space-plane.js";

// Decide incidence by rational squared quantities, including in the case
// of irrational radii. Rounding is reserved for the drawing.
function withSquare(center,radius2){
  if(radius2.n<=0n)throw RangeError("Positiven Radius wählen");
  const M=Object.freeze(triple(center)),radius=Math.sqrt(radius2.number());
  const residual=P=>squared(difference(P,M)).sub(radius2);
  const contains=P=>!residual(P).n;
  function tangent(P){
    if(!contains(P))throw RangeError("Der Berührpunkt muss auf der Kugelfläche liegen");
    const n=difference(P,M);
    return spacePlane([...n,inner(n,triple(P))]);
  }
  function section(E){
    const {foot,distance2}=footOnPlane(M,E);
    const gap=radius2.sub(distance2);
    const common={foot,distance2,gap};
    if(gap.n<0n)return {...common,kind:"empty"};
    return {...common,kind:gap.n===0n?"tangent":"circle",center:foot,radius2:gap,radius:Math.sqrt(gap.number())};
  }
  return Object.freeze({M,radius2,radius,residual,contains,tangent,section});
}
export function sphere(center,radius){
  const r=rational(radius);
  if(r.n<=0n)throw RangeError("Positiven Radius wählen");
  return withSquare(center,r.mul(r));
}
export function sphereThrough(center,P){
  return withSquare(center,squared(difference(P,center)));
}

// For animation in plane-aligned coordinates. Factoring avoids cancellation
// as |h| approaches R. Never invent a circle on the far side of contact.
export function parallelSlice(R,h){
  if(!Number.isFinite(R)||R<=0||!Number.isFinite(h))throw RangeError("Radius und Höhe prüfen");
  const d=Math.abs(h);
  if(d>R)return {kind:"empty",h};
  const radius=Math.sqrt(R-d)*Math.sqrt(R+d);
  const point=angle=>[radius*Math.cos(angle),radius*Math.sin(angle),h];
  return {kind:d===R?"tangent":"circle",radius,h,point};
}
