import { plane } from "./plane.js";

// Keep both axes at identical physical scale. Recompute the sample
// interval at each zoom instead of magnifying a rasterised curve.
export function closeUp([x,y],unit,[left,top,w,h]){
  if(!(unit>0&&Number.isFinite(unit)))throw RangeError("Maßstab muss positiv und endlich sein.");
  const a=w/(2*unit),b=h/(2*unit);
  return plane([x-a,x+a],[y-b,y+b],[left,top,w,h],true);
}

// The derivative is input. Never infer it from a small sample increment.
// A vertical normal has a direction and a line equation but no finite slope.
export function localFrame([x,y],m){
  if(![x,y,m].every(Number.isFinite))throw RangeError("Endlicher Punkt und endliche Tangentensteigung erwartet.");
  const length=Math.hypot(1,m),tx=1/length,ty=m/length;
  const point=(u,v=0)=>[x+u*tx-v*ty,y+u*ty+v*tx];
  const coordinates=([a,b])=>[(a-x)*tx+(b-y)*ty,-(a-x)*ty+(b-y)*tx];
  const tangent=a=>y+m*(a-x);
  const normalSlope=m===0?null:-1/m;
  const angle=Math.atan(m);
  return {x,y,m,angle,point,coordinates,tangent,normalSlope,
    normal:normalSlope===null?null:a=>y+normalSlope*(a-x)};
}
