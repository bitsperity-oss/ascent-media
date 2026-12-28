import { portions } from "../models/portions.js";
import { group,label,line } from "../view/draw.js";
import { hazelnut,seedBox } from "../material/nut.js";

// The shells keep their grain, rotation and identity while the
// containers are revealed. The remainder is outside the full groups.
export function nutPortions(count,unit,{paper="meadow",seed}={}){
  const {groups,rest,boxes,r,motion}=portions(count,unit,{seed});
  const equation=count+" = "+groups+" · "+unit+(rest?" + "+rest:"");
  return {paper,duration:4,height:380,
    alt:count+" Haselnüsse. In jedes Fach passen "+unit+" Stück.",
    explain:equation+". "+groups+" volle Fächer. Rest "+rest+".",
    paint({ctx,p,m,model}){
      const u=model.show?m.range(.23,2.38):0;
      const reveal=model.show?m.range(.08,.84):0;
      group(ctx,{opacity:reveal},()=>{
        for(const box of boxes)seedBox(ctx,box.x,box.y,box.w,box.h);
      });
      for(let i=0;i<count;i++)hazelnut(ctx,...motion.point(i,u),r,i+31);
      if(u===1){
        const full=boxes.filter(b=>b.full);
        if(full.length){
          const first=full[0].x,x=full.at(-1).x+full.at(-1).w;
          const end=first+(x-first)*m.range(2.38,2.98);
          line(ctx,[[first,294],[end,294]],p.other,5);
        }
        if(rest){
          const last=boxes.at(-1);
          const end=last.x+last.w*m.range(2.98,3.2);
          line(ctx,[[last.x,294],[end,294]],p.mark,5,[7,6]);
        }
      }
      label(ctx,model.show&&m.t>=3.2?equation:count+" Nüsse · je "+unit+" pro Fach",380,333,
        {color:p.ink,weight:520,size:38,max:680,read:true});
    }};
}
