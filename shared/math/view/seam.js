import { curve,clipped } from "./plot.js";
import { dot,line } from "./draw.js";
import { approachPair } from "../models/seam.js";

// Finite continuous extensions on two sides. At a join, use the
// specified end values even if the original rule has a hole.
export function seamGraph(ctx,p,g,f,{distance,width=5,markers=true,showPoint=true,
  gap=0,ink=p.other,other=p.mark,r=8,guides=false}={}){
  const {x,minus,plus,at}=f;
  if(![minus,plus].every(Number.isFinite)||gap<0)throw RangeError("Zwei endliche Seiten und Abstand ab null benötigt.");
  if(x-gap>g.x0)curve(ctx,g,t=>t===x?minus:f.left(t),ink,{end:Math.min(g.x1,x-gap),width});
  if(x+gap<g.x1)curve(ctx,g,t=>t===x?plus:f.right(t),other,{start:Math.max(g.x0,x+gap),width});
  if(x>=g.x0&&x<=g.x1&&markers){
    const visible=v=>g.y0<=v&&v<=g.y1;
    if(guides)clipped(ctx,g,()=>{
      for(const v of new Set([minus,plus]))line(ctx,[g.point(g.x0,v),g.point(g.x1,v)],p.ink,1.8,[4,6]);
    });
    for(const v of new Set([minus,plus])){
      if(visible(v)&&(!showPoint||at!==v))dot(ctx,...g.point(x,v),r,p.paper,v===minus?ink:other,3.8);
    }
    if(showPoint&&visible(at))dot(ctx,...g.point(x,at),r,p.ink,p.paper,2.4);
  }
  if(distance)sideMarkers(ctx,p,g,approachPair(f,distance),{ink,other});
}
export function sideMarkers(ctx,p,g,points,{ink=p.other,other=p.mark}={}){
  for(const [i,[x,y]] of points.entries()){
    if(y<g.y0||y>g.y1||x<g.x0||x>g.x1)continue;
    const c=i?other:ink,v=g.point(x,y);
    line(ctx,[g.point(x,0),v,g.point(0,y)],c,2,[5,6]);
    dot(ctx,...v,8,p.glow,p.ink,2.4);
  }
}
