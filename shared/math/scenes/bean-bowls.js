import { portions } from "../models/portions.js";
import { bean } from "../material/bean.js";
import { seedBox } from "../material/nut.js";
import { unfold } from "./unfold.js";
import { group,line } from "../view/draw.js";

// Assign the colours once, before the first frame, from the destination
// ranks. At no stage are objects replaced, duplicated or recoloured.
export function beanBowls(light,dark,groups,{seed=352,paper="meadow"}={}){
  if(![light,dark,groups].every(v=>Number.isSafeInteger(v)&&v>0)||light%groups||dark%groups)
    throw RangeError("Jede Farbe muss auf alle Schalen aufgehen");
  const unit=(light+dark)/groups,a=light/groups,b=dark/groups;
  const {count,boxes,r,motion,divider}=portions(light+dark,unit,{seed});
  const first=i=>motion.order[i]%unit<a;
  return unfold({paper,body:309,develop:3.25,rest:2.1,
    alt:light+" helle und "+dark+" dunkle Bohnen auf dem Tisch.",
    explain:groups+" Schalen. In jeder liegen "+a+" helle und "+b+" dunkle Bohnen.",
    start:light+" helle    ·    "+dark+" dunkle",
    finish:light+" = "+groups+" · "+a+"        "+dark+" = "+groups+" · "+b,
    draw({ctx,m,progress}){
      const u=progress?m.range(.26,2.52):0;
      group(ctx,{opacity:progress?m.range(.06,.9):0},()=>{
        for(const box of boxes)seedBox(ctx,box.x,box.y,box.w,box.h);
      });
      if(u===1){
        const y=divider(a);
        for(const box of boxes)line(ctx,[[box.x+13,y],[box.x+13+(box.w-26)*m.range(2.56,3.2),y]],"#ffe6a3",1.9,[5,5]);
      }
      for(let i=0;i<count;i++)bean(ctx,...motion.point(i,u),r,{id:i,light:first(i)});
    }});
}
