import { line,arrow,dot,group } from "./draw.js";
import { clipped,curve } from "./plot.js";

// Inputs are slopes in model units. Project both components before
// normalising. A 45 degree screen angle need not mean unit derivative.
export function direction(g,t,B,rate,length=43){
  if(![t,B,rate,length].every(Number.isFinite)||length<=0)throw RangeError("Richtung prüfen");
  const [x,y]=g.point(t,B);
  const c=Math.hypot(g.sx,g.sy*rate);
  const dx=.5*length*g.sx/c,dy=-.5*length*g.sy*rate/c;
  return {a:[x-dx,y-dy],b:[x+dx,y+dy],center:[x,y],rate};
}
export function directions(ctx,p,g,{times,levels,rate,length=43,width=2.7,head=10,
  ink=(B,r)=>r===0?p.ink:r>0?p.other:p.mark,opacity=()=>1}){
  for(const [j,B] of levels.entries())for(const [i,t] of times.entries()){
    const slope=rate(B,t);
    if(slope==null)continue;
    const {a,b}=direction(g,t,B,slope,length);
    group(ctx,{opacity:opacity(B,t,j,i)},()=>arrow(ctx,a,b,ink(B,slope,t),width,head));
  }
}
export function solutionPath(ctx,p,g,law,initial,{start=0,end=g.x1,ink=p.ink,dash=[],width=4.8,tip=true}={}){
  if(end>start)curve(ctx,g,t=>law.at(initial,t-start),ink,{start,end,width,dash});
  if(tip)clipped(ctx,g,()=>dot(ctx,...g.point(end,law.at(initial,end-start)),7,p.glow,p.ink,2.1));
}
export function eulerTrail(ctx,p,g,path,{progress=path.n,ink=p.mark,r=5.5,dash=[],width=4,marks=true}={}){
  const i=Math.floor(progress),stop=path.point(progress);
  const nodes=path.nodes.slice(0,i+1).map(z=>g.point(z.t,z.B));
  const end=g.point(...stop);
  clipped(ctx,g,()=>line(ctx,[...nodes,end],ink,width,dash));
  if(marks)for(const [x,y] of nodes)dot(ctx,x,y,r,p.paper,ink,2.4);
  dot(ctx,...end,r*1.3,ink,p.paper,1.8);
  return stop;
}
