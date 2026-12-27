import { parallelSlice } from "./sphere.js";

// Orthographic projection, screen y down, the eye above a horizontal
// plate. Only the visible part of the rim (positive depth) bounds the
// projection of the cap. The rest of its outline is a silhouette arc.
export function globeProjection(R,h,pitch){
  if(!(pitch>=0&&pitch<=Math.PI/2))throw RangeError("Blick von oben wählen");
  const section=parallelSlice(R,h),s=Math.sin(pitch),c=Math.cos(pitch);
  const arc=(r,sy,cy,a,b)=>{
    const count=Math.max(2,Math.ceil(36*Math.abs(b-a)));
    return Array.from({length:count+1},(_,i)=>{
      const t=a+i/count*(b-a);
      return [r*Math.cos(t),cy+sy*Math.sin(t)];
    });
  };
  const silhouette=(a,b)=>arc(R,R,0,a,b);
  const frontZ=(x,y)=>-y*c+s*Math.sqrt(Math.max(0,R*R-x*x-y*y));
  let cap=[],near=[],far=[];
  const low=h<=-R*c,high=h>=R*c;
  if(low)cap=silhouette(0,2*Math.PI);
  if(section.kind==="circle"){
    const r=section.radius;
    const ring=(a,b)=>arc(r,r*s,-c*h,a,b);
    // In screen coordinates theta = 0 is right, pi/2 is nearest.
    if(high)near=cap=ring(0,2*Math.PI);
    else if(low)far=ring(0,2*Math.PI);
    else{
      const k=Math.asin(Math.max(-1,Math.min(1,-h*s/(r*c))));
      const edge=Math.asin(-h/(R*c));
      near=ring(k,Math.PI-k);
      far=ring(Math.PI-k,2*Math.PI+k);
      cap=[...near,...silhouette(Math.PI-edge,2*Math.PI+edge)];
    }
  }
  return {section,cap,near,far,frontZ,center:[0,-c*h]};
}
