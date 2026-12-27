import { triple,rational,inner,crossProduct,difference,translate,squared } from "./triple.js";
import { spaceLine } from "./space-line.js";
import { gauss } from "./gauss.js";

// Keep the orientation of ax+by+cz=d. Scaling the row changes the
// residual but never incidence, feet or the intersection parameters.
export function spacePlane(input){
  if(input.length!==4)throw RangeError("Drei Koeffizienten und eine rechte Seite erwartet");
  const row=Object.freeze(input.map(rational)),n=Object.freeze(row.slice(0,3)),d=row[3];
  if(!n.some(v=>v.n))throw RangeError("Die Normale einer Ebene darf nicht null sein.");
  const residual=P=>inner(n,triple(P)).sub(d);
  return Object.freeze({row,n,d,residual,contains:P=>!residual(P).n});
}
export function spannedPlane(A,u,v){
  const n=crossProduct(u,v);
  if(!n.some(q=>q.n))throw RangeError("Die Spannvektoren müssen unabhängig sein.");
  return spacePlane([...n,inner(n,triple(A))]);
}
export const throughPlane=(A,B,C)=>spannedPlane(A,difference(B,A),difference(C,A));

export function meetLine(E,g){
  const slope=inner(E.n,g.u),start=E.residual(g.A);
  if(!slope.n)return {kind:start.n?"parallel":"line",slope,start};
  const t=start.mul(-1).div(slope);
  return {kind:"point",slope,start,t,point:g.point(t)};
}
export function meetPlanes(E,F){
  const system=gauss([E.row,F.row]);
  if(system.kind==="empty")return {kind:"parallel",system};
  if(system.rank===1)return {kind:"same",system};
  return {kind:"line",system,line:spaceLine(system.origin,system.basis[0])};
}
export function cutPlane(E,axis,level=0){
  if(![0,1,2].includes(axis))throw RangeError("Achse 0, 1 oder 2 wählen");
  const n=[0,0,0];n[axis]=1;
  return meetPlanes(E,spacePlane([...n,level]));
}

export function footOnPlane(P,E){
  const r=E.residual(P),n2=squared(E.n),t=r.div(n2).mul(-1);
  return {t,foot:translate(P,E.n,t),image:translate(P,E.n,t.mul(2)),distance2:r.mul(r).div(n2),
    signedDistance:r.number()/Math.sqrt(n2.number())};
}
