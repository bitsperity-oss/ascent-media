import { dot,line,arrow,group } from "./draw.js";
import { plus } from "../models/geometry.js";

// Represent a sum of directed segments, in model coordinates first.
// Coordinates of every corner and each projection are returned for
// labelling. Both positive and negative components remain visible.
export function components(ctx,p,g,vectors,{start=[0,0],ink=[p.other,p.mark],
  x=0,y=0,result=1,width=5,origin=true,parallel=false}={}){
  const chain=[start];
  for(const vector of vectors)chain.push(plus(chain.at(-1),vector));
  const points=chain.map(a=>g.point(...a));
  const horizontal=chain.map(([u])=>g.point(u,start[1]));
  const vertical=chain.map(([,v])=>g.point(start[0],v));
  if(parallel&&vectors.length===2){
    line(ctx,[points[0],g.point(...plus(start,vectors[1])),points[2]],p.ink+"8a",2.5,[7,6]);
  }
  for(const [targets,opacity] of [[horizontal,x],[vertical,y]])group(ctx,{opacity},()=>{
    for(const [i,t] of targets.entries())if(i>0){
      line(ctx,[points[i],t],ink[(i-1)%ink.length],2.3,[7,6]);
      arrow(ctx,targets[i-1],t,ink[(i-1)%ink.length],width+1,15);
    }
  });
  group(ctx,{opacity:result},()=>arrow(ctx,points[0],points.at(-1),p.ink,3.8,14));
  for(let i=1;i<points.length;i++)arrow(ctx,points[i-1],points[i],ink[(i-1)%ink.length],width,16);
  if(origin)dot(ctx,...points[0],5,p.ink);
  dot(ctx,...points.at(-1),6.5,p.glow,p.ink,2.5);
  return {chain,points,horizontal,vertical};
}
