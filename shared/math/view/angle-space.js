import { spatialArc } from "../models/spatial-arc.js";
import { move3,delta3,unit3 } from "../models/space-frame.js";
import { dotProduct } from "../models/plane.js";
import { line,group,label,polygon } from "./draw.js";

export function angleSpace(ctx,p,c,A,O,B,{r=1,ink=p.mark,t=1,text,offset=.42,size=24,weight=3,
  fill=.19,towards}={}){
  const arc=spatialArc(delta3(O,A),delta3(O,B),{towards});
  if(!t||!arc.angle)return arc;
  const at=(u,dist=r)=>c.project(move3(O,arc.at(u),dist));
  const n=Math.max(2,Math.ceil(41*t*arc.angle));
  const pts=Array.from({length:n+1},(_,i)=>at(t*i/n));
  if(fill)group(ctx,{opacity:fill},()=>polygon(ctx,[c.project(O),...pts],ink));
  line(ctx,pts,ink,weight);
  if(text&&t===1)label(ctx,text,...at(.5,r+offset),{size,color:ink,weight:600});
  return arc;
}

export function rightCorner3(ctx,p,c,A,O,B,{mark=.36,ink=p.ink,weight=2.3}={}){
  const u=unit3(delta3(O,A)),v=unit3(delta3(O,B));
  if(Math.abs(dotProduct(u,v))>1e-8)throw RangeError("Kein rechter Winkel");
  const a=move3(O,u,mark),b=move3(O,v,mark);
  line(ctx,[a,move3(a,v,mark),b].map(c.project),ink,weight);
}
