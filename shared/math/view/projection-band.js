import { ticks } from "../models/plane.js";
import { group,line,label,box,dot } from "./draw.js";

// Drop a pair of markers onto a shared abscissa scale. The points can
// stand for approximations (grips) or exact open / closed endpoints.
export function projectionBand(ctx,p,g,bounds,level,{y=346,step=.1,active=false,
  left=false,right=false,ink=p.other,names=["A","B"]}={}){
  const [a,b]=bounds;
  const u=g.x(a),v=g.x(b),top=g.y(level);
  if(u<v)group(ctx,{opacity:.12},()=>box(ctx,u,top,v-u,y-top,ink));
  line(ctx,[[g.x(g.x0),y],[g.x(g.x1),y]],p.ink,2.4);
  if(step)for(const t of ticks(g.x0,g.x1,step)){
    const h=Number.isInteger(t)?11:4;
    line(ctx,[[g.x(t),y-h],[g.x(t),y+h]],p.ink,1.4);
  }
  if(u<v)line(ctx,[[u,y],[v,y]],ink,8);
  for(const [i,x] of [u,v].entries()){
    line(ctx,[[x,top],[x,y]],ink,2.9,[6,6]);
    const closed=i?right:left;
    dot(ctx,x,y,active?12:9,closed?ink:p.paper,ink,3.8);
    if(active)line(ctx,[[x,y-5],[x,y+5]],ink,2.5);
    if(names[i])label(ctx,names[i],x+(Math.abs(u-v)<32?(i?18:-18):0),y+33,{size:25,color:ink});
  }
}
