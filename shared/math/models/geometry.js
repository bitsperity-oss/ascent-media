import { distance,dotProduct } from "./plane.js";

export const rad=d=>d*Math.PI/180;
export const deg=a=>a*180/Math.PI;
export const plus=([x,y],[a,b])=>[x+a,y+b];
export const minus=([x,y],[a,b])=>[x-a,y-b];
export const times=([x,y],k)=>[x*k,y*k];
export const det=([a,b],[x,y])=>a*y-b*x;
export const perp=([a,b])=>[-b,a];
export const polar=(center,r,a)=>plus(center,[r*Math.cos(a),r*Math.sin(a)]);
export function unit(v){
  const n=Math.hypot(...v);
  if(!Number.isFinite(n)||n===0)throw new RangeError("Richtung ohne Länge");
  return times(v,1/n);
}
export function move(v){return a=>plus(a,v);}
export function rotate(c,a){
  const co=Math.cos(a),si=Math.sin(a);
  return p=>{
    const [x,y]=minus(p,c);
    return plus(c,[x*co-y*si,y*co+x*si]);
  };
}
// One point on a rotating half-plane. Axis in xy, orthogonal camera along z.
// The crease is fixed pointwise, all distances are preserved in 3D.
export function fold(a,b,angle=Math.PI){
  const u=unit(minus(b,a)),v=perp(u);
  return p=>{
    const d=minus(p,a),s=dotProduct(d,u),t=dotProduct(d,v);
    return [...plus(plus(a,times(u,s)),times(v,t*Math.cos(angle))),t*Math.sin(angle)];
  };
}
export function reflect(a,b){
  const f=fold(a,b);
  return p=>f(p).slice(0,2);
}
// Signed shortest sweep between rays. It follows the chart's orientation.
// Positive angles are clockwise after projection to a canvas with y down.
export function corner(a,o,b){
  const u=unit(minus(a,o)),v=unit(minus(b,o));
  const start=Math.atan2(u[1],u[0]),sweep=Math.atan2(det(u,v),dotProduct(u,v));
  return {start,sweep,end:start+sweep,size:Math.abs(sweep),mid:start+sweep*.5};
}
export function crossing(a,b,c,d){
  const u=unit(minus(b,a)),v=unit(minus(d,c)),den=det(u,v);
  if(Math.abs(den)<1e-12)return null;
  return plus(a,times(u,det(minus(c,a),v)/den));
}
export function foot(p,a,b){
  const u=unit(minus(b,a));
  return plus(a,times(u,dotProduct(minus(p,a),u)));
}
export function incircle(a,b,c){
  const u=distance(b,c),v=distance(c,a),w=distance(a,b);
  if(Math.abs(det(minus(b,a),minus(c,a)))<1e-12)throw new Error("Dreieck ohne Fläche");
  const center=times(plus(plus(times(a,u),times(b,v)),times(c,w)),1/(u+v+w));
  return {center,radius:distance(center,foot(center,a,b))};
}
