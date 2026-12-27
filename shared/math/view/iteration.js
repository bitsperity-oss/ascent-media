import { line,dot,arrow,trace } from "./draw.js";
import { clipped } from "./plot.js";
import { clamp } from "../core/numbers.js";

// n complete steps mean n visits to the graph and n returns to the
// diagonal. A fractional value animates one leg at a time.
export function staircase(ctx,p,g,values,{n=values.length-1,ink=p.mark,r=6,width=3.5}={}){
  if(!values.length||!values.every(Number.isFinite)||!Number.isFinite(n))throw Error("Endliche Iteration erwartet");
  const path=[g.point(values[0],0)];
  for(let i=1;i<values.length;i++)path.push(g.point(values[i-1],values[i]),g.point(values[i],values[i]));
  clipped(ctx,g,()=>{
    dot(ctx,...path[0],r,p.glow,p.ink,1.8);
    for(let i=1;i<path.length;i++){
      const progress=clamp(2*n-i+1);
      if(!progress)break;
      const [a,b]=trace([path[i-1],path[i]],progress);
      const len=Math.hypot(a[0]-b[0],a[1]-b[1]);
      line(ctx,[a,b],ink,width);
      if(len>5*r){
        const c=b.map((v,j)=>a[j]+.61*(v-a[j]));
        arrow(ctx,a,c,ink,width,r*1.95);
      }
      if(progress===1)dot(ctx,...b,r,i%2?p.glow:p.paper,ink,2.4);
    }
  });
  return path;
}
