import { line,arrow,dot,label } from "./draw.js";

// Render a mathematical interval in a finite window. A cut at the viewport
// cannot create a closed endpoint. A singleton has just one solid dot.
export function span(ctx,p,range,{at,y,min,max,color=p.mark,thick=8,size=11,empty=true}){
  if(range.empty){
    if(empty)label(ctx,"∅",at((min+max)/2),y-23,{size:31,color});
    return;
  }
  const lo=range.lo?.number()??-Infinity,hi=range.hi?.number()??Infinity;
  if(lo>max||hi<min)return;
  const a=at(Math.max(min,lo)),b=at(Math.min(max,hi));
  if(a!==b)line(ctx,[[a,y],[b,y]],color,thick);
  const end=(x,closed)=>dot(ctx,x,y,size,closed?color:p.paper,color,3);
  if(lo>=min)end(a,range.left);
  else arrow(ctx,[a+4,y],[a-21,y],color,thick,20);
  if(hi<=max)end(b,range.right);
  else arrow(ctx,[b-4,y],[b+21,y],color,thick,20);
}
