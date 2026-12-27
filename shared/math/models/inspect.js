import { sketch,samePoint } from "./sketch.js";
import { foot } from "./geometry.js";
import { distance } from "./plane.js";

// Query geometry after replay. A point may carry any name, a line either
// direction, and a circle may come from a radius or a second point.
export function inspect(base,steps,unit){
  const data=sketch(base,steps,unit),points=Object.values(data.points);
  const on=(c,a)=>samePoint(a,foot(a,c.a,c.b));
  const lines=data.curves.filter(c=>!c.radius);
  return {
    ...data,
    point:a=>points.some(q=>samePoint(q,a)),
    circle:(a,r)=>data.curves.some(c=>c.radius&&samePoint(c.a,a)&&Math.abs(c.radius-r)<1e-6),
    line:(a,b)=>!samePoint(a,b)&&lines.some(c=>on(c,a)&&on(c,b)),
    normal:(center,t,through=t)=>!samePoint(center,t)&&lines.some(c=>
      on(c,through)&&samePoint(foot(center,c.a,c.b),t)),
    tangent:(center,r,t,through=t)=>Math.abs(distance(center,t)-r)<1e-6&&
      lines.some(c=>on(c,through)&&samePoint(foot(center,c.a,c.b),t))
  };
}
