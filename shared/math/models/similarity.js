import { minus,plus,times } from "./geometry.js";
import { distance } from "./plane.js";

// At zero the construction collapses to a point. It is not a similarity.
export function dilation(origin,k){
  if(!Number.isFinite(k)||k===0)throw new RangeError("Streckfaktor ungleich null erwartet");
  return point=>plus(origin,times(minus(point,origin),k));
}
export function sideLengths(points){
  return points.map((a,i)=>distance(a,points[(i+1)%points.length]));
}
export function shadow([x,y],height,run){
  if(!(height>0&&run>0&&Number.isFinite(height+run)))throw new RangeError("Positive Höhe und Schattenlänge erwartet");
  return [[x,y-height],[x,y],[x+run,y]];
}
