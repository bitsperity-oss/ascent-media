import { polar } from "./geometry.js";
const turn=2*Math.PI;
export function sector(r,alpha){
  if(!(Number.isFinite(r)&&r>0&&alpha>=0&&alpha<=turn))throw RangeError("Radius und Winkel von 0 bis 2π prüfen");
  const fraction=alpha/turn,length=r*alpha,area=r*length/2;
  const chord=alpha===turn?0:2*r*Math.sin(alpha/2);
  return {r,alpha,fraction,length,area,chord,
    point:(center,t=1,start=0)=>polar(center,r,start-alpha*t)};
}

// Parameter u is a material coordinate along a cord of fixed length r.
// First rotate the straight radius about its rim pin. Then bend it into
// a circular arc of curvature bend/r, keeping the tangent at the pin.
export function wrapRadius([x,y],r,lift,bend){
  if(!(r>0&&Number.isFinite(r)&&lift>=0&&lift<=1&&bend>=0&&bend<=1&&(lift===1||bend===0)))
    throw RangeError("Erst die Schnur anheben und dann biegen");
  const beta=lift*Math.PI/2;
  if(!bend)return u=>[x+r-r*u*Math.cos(beta),y-r*u*Math.sin(beta)];
  return u=>[x+r-2*r*Math.sin(bend*u/2)**2/bend,y-r*Math.sin(bend*u)/bend];
}
