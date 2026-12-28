import { label,line,box,dot } from "./draw.js";
import { decimal } from "./plot.js";
import { fixedBar } from "./fixed-bar.js";
import { clamp } from "../core/numbers.js";

// One metric is shared by the bars, tick labels, drag handles and overlays.
// A cropped axis gets a visible notch and keeps its nonzero baseline label.
export function scaleBars({x=102,y=55,w=585,h=259,min=0,max,count,step}){
  if(!(max>min&&count>0&&step>0&&h>0&&w>0))throw new Error("Diagrammskala prüfen.");
  const baseline=y+h;
  const X=i=>x+(i+.5)*w/count;
  const Y=v=>baseline-(v-min)/(max-min)*h;
  const read=v=>min+(baseline-v)/h*(max-min);
  return {x,y,w,h,baseline,X,Y,read,min,max,count,step,slot:w/count};
}
export function barAxes(ctx,p,s,{unit="",size=22,showTicks=true,breakMark=s.min>0}={}){
  const {min,max,step,x,y,baseline,w,Y}=s;
  for(let i=0;i<100&&min+step*i<=max+1e-8;i++){
    const v=min+step*i;
    line(ctx,[[x-7,Y(v)],[x+w,Y(v)]],i?p.grid:p.ink,i?1.8:2.5);
    if(showTicks)label(ctx,decimal(v),x-14,Y(v),{color:p.ink,size,align:"right"});
  }
  line(ctx,[[x,y-8],[x,baseline]],p.ink,2.5);
  if(unit)label(ctx,unit,x-13,y-25,{color:p.ink,size});
  if(breakMark){
    for(const dy of [7,15]){
      line(ctx,[[x-6,baseline+dy+3],[x+7,baseline+dy-3]],p.mark,3);
    }
  }
}
export function column(ctx,p,s,i,value,{name,text,ink=p.other,fill=ink,weight=.57,size=25,progress=1,
    handle=false,offset=28}={}){
  const w=Math.min(142,s.slot*weight),x=s.X(i),y=s.Y(clamp(value,s.min,s.max));
  const height=s.baseline-y;
  if(height>0){
    fixedBar(ctx,x-w/2,x+w/2,s.baseline,y,ink,{fill,phase:progress,cap:0,outline:0});
    box(ctx,x-w/2,y,w,Math.min(4,height),ink);
  }
  if(name!=null)label(ctx,name,x,s.baseline+offset,{color:p.ink,size,max:s.slot-3});
  if(text!=null)label(ctx,text,x,y-(handle?31:20),{color:ink,size,max:s.slot-2});
  if(handle){
    const right=x+w/2;
    const r=Math.min(19,(s.slot-w)*.17);
    line(ctx,[[right,y],[right+r*1.5,y]],ink,2.4);
    dot(ctx,right+r*1.5,y,r,ink,p.paper,2);
    line(ctx,[[right+r*.93,y],[right+r*2.07,y]],p.paper,3);
  }
  return [x,y];
}
