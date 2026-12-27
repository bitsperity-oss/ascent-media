import { crossing,unit,minus,plus,times,det,perp } from "./geometry.js";
import { distance,dotProduct,interpolate } from "./plane.js";

// Intersections in the model plane. A unique tangent is returned once.
// Coincident circles are distinguished from an empty intersection.
export function circles(a,r,b,s){
  if(![r,s].every(x=>Number.isFinite(x)&&x>0))throw new RangeError("Ein Radius muss positiv sein.");
  const d=distance(a,b);
  if(d===0)return {kind:r===s?"same":"inside",points:[]};
  const u=unit(minus(b,a)),sum=r+s,diff=Math.abs(r-s);
  const eps=Number.EPSILON*16*Math.max(d,sum);
  if(d>sum+eps)return {kind:"apart",points:[]};
  if(d<diff-eps)return {kind:"inside",points:[]};
  const x=(d+(r-s)*(r+s)/d)*.5,base=plus(a,times(u,x));
  if(Math.abs(d-sum)<=eps||Math.abs(d-diff)<=eps)return {kind:"tangent",points:[base]};
  const h=Math.sqrt(Math.max(0,(sum-d)*(sum+d)*(d-diff)*(d+diff)))/(2*d);
  const normal=times(perp(u),h);
  return {kind:"pair",points:[minus(base,normal),plus(base,normal)]};
}
export function lineCircle(a,b,center,r,{ray=false}={}){
  if(!Number.isFinite(r)||r<=0)throw new RangeError("Radius prüfen.");
  const u=unit(minus(b,a)),v=minus(center,a);
  const t=dotProduct(v,u),d=Math.abs(det(u,v));
  const tolerance=Number.EPSILON*16*Math.max(d,r);
  if(d>r+tolerance)return [];
  const h=Math.sqrt(Math.max(0,(r+d)*(r-d)));
  const params=Math.abs(d-r)<=tolerance?[t]:[t-h,t+h];
  return params.filter(x=>!ray||x>=-tolerance).map(x=>plus(a,times(u,x)));
}
export function bisector(a,b){
  const center=interpolate(a,b,.5),v=unit(perp(minus(b,a)));
  return [center,plus(center,v)];
}
export function angleBisector(a,o,b){
  const bis=unit(plus(unit(minus(a,o)),unit(minus(b,o))));
  return [o,plus(o,bis)];
}
export function circumcircle(a,b,c){
  if(distance(a,b)===0||distance(b,c)===0)return null;
  const center=crossing(...bisector(a,b),...bisector(b,c));
  if(!center)return null;
  return {center,radius:distance(a,center)};
}
export function trianglePosition(p,[a,b,c]){
  const area=det(minus(b,a),minus(c,a));
  if(!area)throw new RangeError("Drei Eckpunkte auf einer Geraden");
  const coordinates=[[a,b],[b,c],[c,a]].map(([u,v])=>det(minus(v,u),minus(p,u))/area);
  if(coordinates.some(k=>k< -1e-10))return "outside";
  if(coordinates.some(k=>Math.abs(k)<1e-10))return "edge";
  return "inside";
}
