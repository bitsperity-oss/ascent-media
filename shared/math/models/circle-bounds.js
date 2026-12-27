import { regular } from "./polygon.js";

// Inner corners are also contact points of adjacent outer sides. When n
// doubles, all old corners and supporting lines remain in the construction.
export function circleBounds(n,r=1){
  if(!Number.isInteger(n)||n<3||n>720||!Number.isFinite(r)||r<=0)
    throw new RangeError("Drei bis 720 Ecken und ein positiver Radius werden benötigt");
  const half=Math.PI/n;
  const h=r*Math.cos(half),R=r/Math.cos(half);
  const polygon=(radius,height,side)=>{
    const perimeter=n*side;
    return {radius,height,side,perimeter,area:height*perimeter/2};
  };
  const inside=polygon(r,h,2*r*Math.sin(half));
  const outside=polygon(R,r,2*r*Math.tan(half));
  return {r,n,half,inside,outside,gap:outside.perimeter-inside.perimeter,
    points(center,size=r,start=-Math.PI/2){
      return {inner:regular(center,size,n,start),outer:regular(center,size/Math.cos(half),n,start+half)};
    }};
}
