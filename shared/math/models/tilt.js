import { planeWindow } from "./plane-window.js";
import { throughPlane } from "./space-plane.js";

// Each grip has its own vertical rail. The fourth height is determined
// by affine extension and may be outside the cube.
export function tilt(a,b,c,side=6){
  if(!Number.isSafeInteger(side)||side<=0||![a,b,c].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=side))
    throw RangeError("Drei Höhen im Würfel wählen");
  const box=Array.from({length:3},()=>[0,side]);
  const anchors=[[0,0,a],[side,0,b],[0,side,c]];
  const E=throughPlane(...anchors),fourth=b+c-a;
  const section=planeWindow(E.row.map(x=>x.number()),box);
  function face(i,level){
    const points=section.points.filter(q=>Math.abs(q[i]-level)<=section.eps);
    return {points,kind:["empty","point","segment","face"][Math.min(points.length,3)]};
  }
  return {E,box,anchors,section,fourth,side,floor:face(2,0),wall:face(0,side),lid:face(2,side)};
}
