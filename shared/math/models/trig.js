import { deg,rad } from "./geometry.js";

// Degrees belong to the public measurement scale. Convert once, at
// the interface to the trigonometric functions. Keep the unrounded set.
export function incline(run,rise){
  if(!(Number.isFinite(run)&&run>0&&Number.isFinite(rise)))throw RangeError("Waagerechte Strecke muss positiv sein");
  const distance=Math.hypot(run,rise);
  return {run,rise,distance,angle:deg(Math.atan2(rise,run)),sine:rise/distance,cosine:run/distance,tangent:rise/run};
}
export function slopeByLength(distance,alpha){
  if(!(Number.isFinite(distance)&&distance>0&&alpha>-90&&alpha<90&&Number.isFinite(alpha)))
    throw RangeError("Länge und Neigungswinkel prüfen");
  const a=rad(alpha);
  return incline(distance*Math.cos(a),distance*Math.sin(a));
}
export function ratios(adjacent,opposite){
  if(!(opposite>0))throw RangeError("Zwei positive Katheten erwartet");
  const s=incline(adjacent,opposite);
  return {...s,adjacent,opposite,hypotenuse:s.distance,other:()=>ratios(opposite,adjacent)};
}
