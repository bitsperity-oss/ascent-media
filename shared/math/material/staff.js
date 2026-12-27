import { group,line,polygon,box,label } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { wood } from "./wood.js";
import { decimal } from "../view/plot.js";

// The same marked oak strip accompanies the tank through several school years.
// All divisions are supplied by the vessel model, including nonuniform scales.
let strip;
export function staff(ctx,{x,y,height,w=49,ticks=[],notch=null,tag="",size=21}){
  strip??=layer(368,74,g=>wood(g,368,74,717));
  const top=y-height;
  box(ctx,x-w/2+4,top-28,w, height+35,"#251b1254",6);
  group(ctx,{x:x-w*.5,y,angle:-Math.PI*.5},()=>{
    ctx.drawImage(strip,0,0,height+29,w);
    box(ctx,0,0,height+29,w,null,3,"#6e3e1f");
  });
  const a=top-13;
  line(ctx,[[x-w*.44,a-13],[x-w*.44,y-2]],"#f7db9e",1.5);
  for(const dy of [-6,0,6])line(ctx,[[x-6,a+dy+4],[x,a+dy],[x+6,a+dy+4]],"#533724",1.9);
  for(const [heightFromBase,value] of ticks){
    const Y=y-heightFromBase;
    const pos=x-w/2;
    const major=value!=null;
    line(ctx,[[pos,Y],[pos+w*(major?.33:.17),Y]],"#422714",major?2.3:1.35);
    if(major)label(ctx,typeof value==="number"?decimal(value,2):value,x+w*.17,Y,{size,max:w*.55,color:"#3d2517"});
  }
  if(notch!=null){
    const pos=y-notch;
    polygon(ctx,[[x-w*.55,pos-4],[x+w*.48,pos],[x-w*.55,pos+4]],"#782d20");
    line(ctx,[[x-w*.49,pos+4],[x+w*.36,pos+1]],"#f9d189",1.6);
  }
  if(tag)label(ctx,tag,x+w*.5+16,top-13,{size,color:"#503017",align:"left"});
}
