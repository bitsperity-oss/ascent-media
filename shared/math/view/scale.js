import { box,line,label,group } from "./draw.js";
import { metricLength } from "../models/decades.js";

// Half of the image covers one unit? Supply half the width in the
// form 10^n m. The 1:5 bar then covers exactly 4 · 10^(n−1) m.
export function fieldScale(ctx,exponent,{x=27,y=306,width=760,ink="#fff8d9",paper="#0f2929e8"}={}){
  const w=width/5,L=metricLength(4,exponent-1);
  box(ctx,x,y,w+40,72,paper,12);
  label(ctx,L,x+20+w/2,y+22,{size:24,color:ink,weight:570});
  line(ctx,[[x+20,y+52],[x+20+w,y+52]],ink,3.8);
  for(const d of [0,w/2,w]){
    const a=d===w/2?5:10;
    line(ctx,[[x+20+d,y+52-a],[x+20+d,y+52+a]],ink,3);
  }
  return w;
}
export function focusBox(ctx,x,y,w,h,t,{ink="#ffe7a7",edge="#18392b"}={}){
  if(t<=0)return;
  group(ctx,{opacity:t},()=>{
    box(ctx,x-w/2,y-h/2,w,h,"#fff8df28");
    for(const i of [1,-1])for(const j of [1,-1]){
      const a=x+i*w/2,b=y+j*h/2;
      for(const [color,d] of [[edge,6],[ink,3]])
        line(ctx,[[a-i*w/4,b],[a,b],[a,b-j*h/3]],color,d);
    }
  });
}
