import { arc } from "./geometry.js";
import { group,dot,line } from "./draw.js";
import { sector } from "../models/sector.js";

export function slice(ctx,p,center,r,alpha,{start=0,ink=p.mark,fill=ink,opacity=.19,
    rim=p.ink,outline=p.grid,spokes=true,angle=true,weight=5}={}){
  const piece=sector(r,alpha);
  if(outline)arc(ctx,center,r,0,Math.PI*2,outline,2.4);
  if(!alpha)return piece;
  if(fill)group(ctx,{opacity},()=>{
    ctx.beginPath();ctx.moveTo(...center);ctx.arc(...center,r,start,start-alpha,true);
    ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  });
  const a=piece.point(center,0,start),b=piece.point(center,1,start);
  if(spokes){
    line(ctx,[a,center,b],rim,2.8);
    dot(ctx,...center,4.5,rim);
  }
  if(angle)arc(ctx,center,.26*r,start,start-alpha,ink,3.8);
  arc(ctx,center,r,start,start-alpha,ink,weight);
  return piece;
}
