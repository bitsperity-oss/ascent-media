import { clamp } from "../core/numbers.js";
import { distance } from "./plane.js";

function sizes(a,b){
  if(![a,b].every(t=>Number.isFinite(t)&&t>0))throw RangeError("Zwei positive Längen erwartet");
}

// Counterparts of opposite vertices. BC = a projects onto BH = p,
// CA = b projects onto HA = q. The baseline BA is oriented left to right.
export function projections(p,q){
  sizes(p,q);
  const c=p+q,h=Math.sqrt(p*q),B=[0,0],A=[c,0],C=[p,-h],H=[p,0];
  return {A,B,C,H,p,q,c,h,a:distance(B,C),b:distance(A,C)};
}
export function rightTriangle(a,b){
  sizes(a,b);
  const c=Math.hypot(a,b);
  return projections(a*a/c,b*b/c);
}

// Phase one slides the lower right triangle to complete the top left
// rectangle. Only then can the two remaining corners close the other one.
export function fourTiles(a,b,phase){
  sizes(a,b);
  const L=a+b,x=clamp(2*phase),y=clamp(2*phase-1);
  const anchors=[[0,0],[L,y*b],[L-x*b,L-x*a],[y*a,L]];
  const triangles=anchors.map(([u,v],i)=>{
    const dx=[1,0,-1,0][i],dy=[0,1,0,-1][i];
    return [[u,v],[u+a*dx,v+a*dy],[u-b*dy,v+b*dx]];
  });
  const inner=[[a,0],[L,a],[b,L],[0,b]];
  const left=[[0,b],[a,b],[a,L],[0,L]],right=[[a,0],[L,0],[L,b],[a,b]];
  return {L,triangles,inner,left,right};
}
