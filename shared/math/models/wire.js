import { delta3 } from "./space-frame.js";

const point=q=>q.length===3&&q.every(Number.isFinite);

// A wire is the sweep of a sphere along a path. Circular caps and
// elbows are part of the same solid. Keep the centreline for shadows.
export function tube(path,radius,{closed=false}={}){
  if(!(radius>0&&Number.isFinite(radius)))throw RangeError("Drahtstärke prüfen.");
  if(path.length<(closed?3:2)||!path.every(point)||
    path.some((p,i)=>(i||closed)&&!Math.hypot(...delta3(p,path.at(i-1)))))
    throw RangeError("Drahtverlauf prüfen");
  return {closed,path,radius};
}
export function marble(center,radius){
  if(!point(center)||!(radius>0&&Number.isFinite(radius)))throw RangeError("Perle prüfen");
  return {closed:false,path:[center],radius};
}
