import { corner,deg,crossing,polar,rad,minus,det } from "./geometry.js";

export function regular(center,r,n,start=-Math.PI/2){
  if(!(r>0&&Number.isInteger(n)&&n>=3&&n<=720))throw RangeError("Vieleck prüfen");
  return Array.from({length:n},(_,i)=>polar(center,r,start+i*2*Math.PI/n));
}
export function anglesOf(points){
  const n=points.length;
  return points.map((o,i)=>deg(corner(points[(i+n-1)%n],o,points[(i+1)%n]).size));
}
export function signedArea(points){
  return points.reduce((s,p,i)=>s+det(p,points[(i+1)%points.length]),0)/2;
}
// Strict convexity: every other vertex lies on the same side of each edge.
// A star may have equal turns yet still fail this test.
export function convex(points){
  const orientation=Math.sign(signedArea(points));
  if(!orientation||points.length<3)return false;
  return points.every((p,i)=>{
    const k=(i+1)%points.length,e=minus(points[k],p);
    return points.every((b,j)=>j===i||j===k||orientation*det(e,minus(b,p))>0);
  });
}
export function fan(points,start=0){
  if(!convex(points))throw new RangeError("Hier ist ein streng konvexes Vieleck nötig.");
  const vs=points.slice(start).concat(points.slice(0,start));
  return vs.slice(1,-1).map((b,i)=>[vs[0],b,vs[i+2]]);
}
// A horizontal base at the bottom, two known legs and three prescribed angles.
export function quadrilateral(a,b,height,[alpha,beta,gamma]){
  const c=polar(b,height,rad(beta-180));
  const d=crossing(a,polar(a,1,rad(-alpha)),c,polar(c,1,rad(beta+gamma-360)));
  if(!d||!convex([a,b,c,d]))throw new RangeError("Maße ergeben kein konvexes Viereck");
  return [a,b,c,d];
}
