import { clamp } from "../core/numbers.js";
import { convex,regular,signedArea } from "./polygon.js";
import { distance } from "./plane.js";
import { plate,delta } from "./hinges.js";

function caps(base,h,t){
  const min=Math.min(...base.map(([x])=>x)),max=Math.max(...base.map(([x])=>x));
  const depth=Math.max(...base.map(q=>q[1])),b=t*Math.PI/2;
  return [-1,1].map(s=>plate(s<0?"base":"lid",[min,0,s<0?0:h],[1,0,0],[0,Math.sin(b),s*Math.cos(b)],
    max-min,depth,base.map(([x,y])=>[x-min,y])));
}
function dimensions(G,U,h){
  if(![G,U,h].every(x=>Number.isFinite(x)&&x>0))throw RangeError("Maße des Körpers prüfen");
  const M=U*h;
  return {G,U,h,M,O:2*G+M,V:G*h};
}
export function rectangle(a,b){
  if(![a,b].every(x=>Number.isFinite(x)&&x>0))throw RangeError("Grundkanten prüfen");
  return [[0,0],[a,0],[a,b],[0,b]];
}

// Lay any strictly convex base on its first edge. The exterior turns of the
// side chain scale with the fold. Each rectangular face keeps its own width.
export function prism(base,h,fold=1){
  if(!convex(base)||base[0][1]!==0||base[1][1]!==0||base[1][0]<=base[0][0]||signedArea(base)<=0)
    throw new RangeError("Konvexe Grundfläche mit erster Kante nach rechts erwartet");
  const t=clamp(fold);
  const widths=base.map((v,i)=>distance(v,base[(i+1)%base.length]));
  const measures=dimensions(signedArea(base),widths.reduce((x,y)=>x+y),h);
  let start=[...base[0],0];
  const sides=widths.map((w,i)=>{
    const [dx,dy]=delta(base[(i+1)%base.length],base[i]);
    const a=Math.atan2(dy,dx);
    const theta=(a<0?a+2*Math.PI:a)*t;
    const f=plate("side"+i,start,[Math.cos(theta),Math.sin(theta),0],[0,0,1],w,h);
    start=f.at([w,0]);
    return f;
  });
  return {...measures,widths,sides,panels:sides.concat(caps(base,h,t))};
}

// The horizontal parameter is arc length, even when the roll is open.
// Tessellation is a drawing choice only. Chords never enter the measures.
export function cylinder(r,h,fold=1,count=48){
  if(!(Number.isFinite(r)&&r>0&&Number.isInteger(count)&&count>=12&&count<=256&&count%4===0))
    throw RangeError("Radius und Auflösung prüfen");
  const t=clamp(fold),measures=dimensions(Math.PI*r*r,2*Math.PI*r,h);
  const {U}=measures;
  function point(s,z=0){
    const d=s-U/2;
    if(!t)return [d,0,z];
    const a=d*t/r;
    return [r*Math.sin(a)/t,2*r*Math.sin(a/2)**2/t,z];
  }
  const sides=Array.from({length:count},(_,i)=>{
    const a=point(i*U/count),b=point((i+1)*U/count);
    return plate("side"+i,a,delta(b,a),[0,0,1],distance(a,b),h);
  });
  const ends=caps(regular([0,r],r,count),h,t);
  return {...measures,r,point,sides,panels:sides.concat(ends)};
}
