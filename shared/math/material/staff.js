import { group,line,polygon,box,label } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { wood } from "./wood.js";
import { decimal } from "../view/plot.js";

// The same marked oak strip accompanies the tank through several school years.
// All divisions are supplied by the vessel model, including nonuniform scales.
let strip;
export function staff(ctx,{x,y,height,w=49,ticks=[],notch=null,tag="",size=21,water=null}){
  strip??=layer(368,74,g=>wood(g,368,74,717));
  // The zero is a measurement, not the edge of the wood. Reserve space
  // below it without changing either the origin or the scale of the staff.
  const numbered=ticks.some(([,value])=>value!=null);
  const lip=Math.ceil(size*.53)+3;
  const foot=numbered?Math.max(0,...ticks.map(([h,v])=>v==null?0:lip-h)):0;
  const top=y-height,bottom=y+foot,left=x-w*.5;
  box(ctx,left+4,top-28,w,height+35+foot,"#251b1254",6);
  group(ctx,{x:left,y:bottom,angle:-Math.PI*.5},()=>{
    ctx.drawImage(strip,0,0,height+29+foot,w);
    box(ctx,0,0,height+29+foot,w,null,3,"#6e3e1f");
  });
  const a=top-13,c=numbered?x-w*.25:x;
  line(ctx,[[x-w*.44,a-13],[x-w*.44,bottom-2]],"#f7db9e",1.5);
  for(const dy of [-6,0,6])line(ctx,[[c-6,a+dy+4],[c,a+dy],[c+6,a+dy+4]],"#533724",1.9);
  // A water stain on the oak stops behind the light inlay. A wave or a
  // reference mark may meet a division but should never change its digit.
  if(water!=null&&water<bottom){
    const from=Math.max(top-29,water);
    box(ctx,left,from,w,bottom-from,"#085b685b");
  }
  if(numbered){
    const u=x-w*.13,t=top-lip;
    box(ctx,u,t,w*.60,bottom-t-2,"#ffe7b0b8",3,"#73411e99");
    line(ctx,[[u+2,t+3],[u+2,bottom-5]],"#fff2d5a5",1.2);
  }
  for(const [heightFromBase,value] of ticks){
    const Y=y-heightFromBase,major=value!=null;
    line(ctx,[[left,Y],[left+w*(major?.33:.17),Y]],"#422714",major?2.3:1.35);
    if(major)label(ctx,typeof value==="number"?decimal(value,2):value,x+w*.17,Y,{size,max:w*.55,color:"#321f16"});
  }
  if(notch!=null){
    const pos=y-notch,tip=numbered?x-w*.15:x+w*.48;
    polygon(ctx,[[x-w*.55,pos-4],[tip,pos],[x-w*.55,pos+4]],"#782d20");
    line(ctx,[[x-w*.49,pos+4],[tip-w*(numbered?.04:.12),pos+1]],"#f9d189",1.6);
  }
  if(tag)label(ctx,tag,x+w*.5+16,top-13,{size,color:"#503017",align:"left"});
}
