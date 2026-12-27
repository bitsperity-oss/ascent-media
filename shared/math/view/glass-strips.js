import { clamp,ease,mix } from "../core/numbers.js";
import { gradient } from "./surface.js";
import { line,box,dot } from "./draw.js";

// A transparent slice has one exact amount in the data. Its source
// uses time × rate. Its destination is a level on the volume scale.
export function liquidTile(ctx,x,y,w,h,{opacity=1,edge="#195864",light="#a0f4e9",deep="#237e98"}={}){
  if(w<=0||h<=0||opacity<=0)return;
  ctx.save();
  ctx.globalAlpha*=opacity;
  const shade=gradient(ctx.createLinearGradient(0,y-h,0,y),light,deep);
  box(ctx,x,y-h,w,h,shade);
  line(ctx,[[x,y],[x,y-h],[x+w,y-h],[x+w,y]],edge,Math.min(w*.32,h*.35,1.9));
  if(w>6&&h>8){
    line(ctx,[[x+2.6,y-4],[x+2.6,y-h+3],[x+w-3,y-h+3]],"#fffdf7bb",1.9);
    if(w>20)line(ctx,[[x+w-5,y-h+7],[x+w-5,y-7]],"#f9fff986",1.6);
  }
  ctx.restore();
}

export function gatherStrips(ctx,g,cells,{x,y,w,h,capacity,progress=0,markers=true,shade}){
  if(!(capacity>0&&w>0&&h>0)||cells.some(c=>c.amount<0))throw RangeError("Nichtnegative Mengen und positives Becken erwartet");
  const frames=cells.map((c,i)=>{
    const start=cells.length===1?0:i/(cells.length-1)*.76;
    const t=ease(clamp((progress-start)/(cells.length===1?1:.24)));
    const from=[g.x(c.a),g.y(0),g.sx*c.dx,c.height*g.sy];
    const to=[x,y-h*c.prior/capacity,w,h*c.amount/capacity];
    const paint=shade?.(c)??{};
    if(t>0)liquidTile(ctx,...from,{...paint,opacity:.91*(1-t)+.18*t});
    return {from,to,c,t,paint};
  });
  let collected=0;
  for(const {to,c,t,paint} of frames)if(t===1){liquidTile(ctx,...to,paint);collected+=c.amount;}
  for(const {from,to,t,paint} of frames)if(t<1){
    const [u,v,width,height]=from.map((q,i)=>mix(q,to[i],t));
    const arc=Math.min(67,Math.max(0,v-height-9));
    liquidTile(ctx,u,v-4*arc*t*(1-t),width,height,{...paint,opacity:t===0?.91:.94});
  }
  if(markers)for(const {from,c} of frames)
    dot(ctx,g.x(c.x),g.y(c.height),clamp(from[2]*.115,1.2,5.4),"#ffe18a","#31382b",1.65);
  return collected;
}
