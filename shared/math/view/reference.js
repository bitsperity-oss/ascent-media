import { group,box,line,label,brace } from "./draw.js";
import { clamp } from "../core/numbers.js";

// A movable reference frame. The underlying scene, unit and subset stay fixed.
// The caller chooses labels only at mathematically meaningful boundaries.
export function frame(ctx,p,{x,y,w,h,outer=w,title,shade=.64,opacity=1,ink=p.ink,edge=p.mark}){
  group(ctx,{opacity},()=>{
    if(outer>w)group(ctx,{opacity:shade},()=>box(ctx,x+w,y,outer-w,h,p.paper));
    box(ctx,x-4,y-4,w+8,h+8,null,6,p.paper);
    ctx.strokeStyle=edge;ctx.lineWidth=7;ctx.stroke();
    if(title)label(ctx,title,x+w/2,y-31,{size:31,color:ink,max:w+45});
  });
}

// Quantity labels above and share labels below refer to the same endpoints.
export function reference(ctx,p,{x=68,w=624,y=158,h=72,share,parts=4,whole,part,
  ratio,paint=p.other,fill=p.soft,divider=p.paper,tip=true}){
  if(!(share>=0&&share<=1&&Number.isSafeInteger(parts)&&parts>0))throw Error("Bezugsstreifen prüfen");
  const end=x+w*clamp(share);
  box(ctx,x,y,w,h,fill,3);
  if(share>0)box(ctx,x,y,end-x,h,paint,2);
  for(let i=1;i<parts;i++){
    const u=x+w*i/parts;
    line(ctx,[[u,y],[u,y+h]],divider,3);
  }
  box(ctx,x,y,w,h,null,3,p.ink);
  if(whole!==false)brace(ctx,x,x+w,y-10,-24,p.ink,2.4);
  if(whole)label(ctx,whole,x+w/2,y-65,{size:32,color:p.ink,max:w});
  if(share>0&&tip){
    brace(ctx,x,end,y+h+9,21,p.mark,2.5);
    const mid=Math.max(97,(x+end)/2);
    if(part)label(ctx,part,mid,y+h+58,{size:33,color:p.mark,max:Math.max(145,end-x+40)});
    if(ratio)label(ctx,ratio,mid,y+h+101,{size:32,color:p.ink,max:Math.max(176,end-x+40)});
  }
  return end;
}
