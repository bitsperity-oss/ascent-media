import { clamp,mix } from "../core/numbers.js";

// Two directed perpendiculars from a scale to a data point and back to
// the second scale. A reading on the boundary may have a zero-length
// segment. Inverse reading reuses the precise forward path in reverse.
export function readingPath(g,point,inverse=false){
  if(!Array.isArray(point)||point.length!==2||!Array.from(point).every(Number.isFinite)||
    point[0]<g.x0||point[0]>g.x1||point[1]<g.y0||point[1]>g.y1)throw RangeError("Ablesepunkt außerhalb der Skala");
  const [x,y]=g.point(...point);
  const a=[x,g.y(g.y0)],b=[x,y],c=[g.x(g.x0),y];
  const [from,to]=inverse?[c,a]:[a,c];
  const move=(u,v,t)=>t===1?v.slice():t===0?u.slice():[mix(u[0],v[0],t),mix(u[1],v[1],t)];
  return progress=>{
    if(!Number.isFinite(progress))throw RangeError("Fortschritt beim Ablesen prüfen");
    const first=clamp(progress/.44),last=progress<=.56?0:1-clamp((1-progress)/.44);
    const path=[from.slice(),move(from,b,first)];
    if(first===1)path.push(move(b,to,last));
    return {path,point:b.slice(),arrived:first===1,done:progress>=1};
  };
}
