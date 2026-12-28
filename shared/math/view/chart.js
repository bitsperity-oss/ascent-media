import { ticks } from "../models/plane.js";
import { arrow,line,dot,label,polygon } from "./draw.js";
import { clipped,decimal } from "./plot.js";

// A labelled observation window. Ticks at the left boundary are retained
// even if time begins at 6 am rather than at zero. Labels never cover data.
export function chart(ctx,p,g,{dx=1,dy=1,xTitle="",yTitle="",titleGap=21,size=23,
  xLabel=v=>decimal(v),yLabel=v=>decimal(v),grid=true}={}){
  const {x,y,x0,x1,y0,y1}=g;
  const left=x(x0),right=x(x1),top=y(y1),bottom=y(y0);
  for(const a of ticks(x0,x1,dx)){
    if(grid)line(ctx,[[x(a),top],[x(a),bottom]],a===0?p.ink+"77":p.grid,1.65);
    line(ctx,[[x(a),bottom-4],[x(a),bottom+5]],p.ink,1.8);
    label(ctx,xLabel(a),x(a),bottom+size+1,{size,color:p.ink});
  }
  for(const b of ticks(y0,y1,dy)){
    if(grid)line(ctx,[[left,y(b)],[right,y(b)]],b===0?p.ink+"77":p.grid,1.65);
    line(ctx,[[left-5,y(b)],[left+5,y(b)]],p.ink,1.8);
    if(!(x0===0&&b===0&&y0===0))label(ctx,yLabel(b),left-12,y(b),{size,color:p.ink,align:"right"});
  }
  arrow(ctx,[left-2,bottom],[right+18,bottom],p.ink,2.4,11);
  arrow(ctx,[left,bottom+1],[left,top-18],p.ink,2.4,11);
  if(yTitle)label(ctx,yTitle,left+13,top-titleGap,{size,color:p.ink,align:"left",max:right-left});
  if(xTitle)label(ctx,xTitle,right,bottom+size*2.35,{size,color:p.ink,align:"right",max:right-left});
}
export function series(ctx,p,g,points,{ink=p.other,width=4,dash=[],r=6,marks=points,active=-1}={}){
  clipped(ctx,g,()=>line(ctx,points.map(q=>g.point(...q)),ink,width,dash));
  if(!r)return;
  for(const [i,[x,y]] of marks.entries()){
    if(x<g.x0||x>g.x1||y<g.y0||y>g.y1)continue;
    const hot=Array.isArray(active)?active.includes(i):active===i;
    dot(ctx,...g.point(x,y),hot?r*1.35:r,hot?p.glow:p.paper,hot?p.ink:ink,3.2);
  }
}
export function crosshair(ctx,p,g,x,y,{ink=p.mark,r=7}={}){
  const xy=g.point(x,y);
  line(ctx,[g.point(g.x0,y),xy,g.point(x,g.y0)],ink,2.4,[6,6]);
  dot(ctx,...xy,r,p.glow,p.ink,2.2);
}
export function riseRun(ctx,p,g,a,b,{run,rise,size=23,labels=true,fill=p.glow+"66",ink=p.mark}={}){
  const u=g.point(...a),v=g.point(b[0],a[1]),w=g.point(...b);
  if(a[0]===b[0])throw new RangeError("Kein horizontaler Schritt");
  polygon(ctx,[u,v,w],fill);
  arrow(ctx,u,v,ink,3.2,12);
  arrow(ctx,v,w,ink,3.2,12);
  if(labels){
    const shift=b[1]>=a[1]?1:-1;
    label(ctx,run??decimal(b[0]-a[0]),(u[0]+v[0])/2,u[1]+shift*size,{color:ink,size});
    label(ctx,rise??decimal(b[1]-a[1]),w[0]+14,(v[1]+w[1])/2,{color:ink,size,align:"left"});
  }
}
