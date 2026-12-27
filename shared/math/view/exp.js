import { line,dot } from "./draw.js";
import { clipped } from "./plot.js";

// Parameterise both graphs by the exponent's input, so the inverse
// never samples ln(0). Clip in model coordinates first. Subdivide only
// where the straight chord misses the true midpoint in screen space.
export function expPath(g,f,{inverse=false,from=-Infinity,to=Infinity}={}){
  const [lo,hi,y0,y1]=inverse?[g.y0,g.y1,g.x0,g.x1]:[g.x0,g.x1,g.y0,g.y1];
  if(f.a>0?y1<=f.b:y0>=f.b)return [];
  const left=Math.max(lo,from,f.inverse(f.up?y0:y1)??-Infinity);
  const right=Math.min(hi,to,f.inverse(f.up?y1:y0)??Infinity);
  if(!(left<=right))return [];
  const point=x=>inverse?g.point(f.value(x),x):g.point(x,f.value(x));
  const result=[point(left)];
  function add(a,b,A,B,depth){
    const t=(a+b)/2,M=point(t);
    const error=Math.hypot((A[0]+B[0])/2-M[0],(A[1]+B[1])/2-M[1]);
    if(depth<15&&error>.17){
      add(a,t,A,M,depth+1);
      add(t,b,M,B,depth+1);
    }else result.push(B);
  }
  add(left,right,result[0],point(right),0);
  return result;
}
export function expGraph(ctx,p,g,f,{inverse=false,from,to,ink=p.mark,width=4.4,dash=[],guide=false,
  marks=[],radius=6}={}){
  if(guide){
    const b=f.b;
    if(inverse?b>=g.x0&&b<=g.x1:b>=g.y0&&b<=g.y1)
      line(ctx,inverse?[g.point(b,g.y0),g.point(b,g.y1)]:[g.point(g.x0,b),g.point(g.x1,b)],p.other,2.7,[9,7]);
  }
  const points=expPath(g,f,{inverse,from,to});
  clipped(ctx,g,()=>line(ctx,points,ink,width,dash));
  for(const t of marks){
    if(t<from||t>to)continue;
    const [x,y]=inverse?[f.value(t),t]:[t,f.value(t)];
    if(x>=g.x0&&x<=g.x1&&y>=g.y0&&y<=g.y1)dot(ctx,...g.point(x,y),radius,p.paper,ink,3.2);
  }
  return points;
}
