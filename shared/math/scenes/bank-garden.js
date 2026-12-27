import { lilyPond } from "../material/jetty.js";
import { box,line,label,polygon,group } from "../view/draw.js";
import { gardenPlan } from "./garden-plan.js";

export function bankGarden(length=20,{seed=610}={}){
  const pond=lilyPond(seed);
  return gardenPlan(length,seed,(ctx,bank,rand)=>{
    group(ctx,{},()=>{
      ctx.beginPath();ctx.rect(0,0,760,bank);ctx.clip();pond(ctx,.8);
    });
    for(let i=0;i<200;i++){
      const x=rand()*760,y=bank+rand()*8;
      for(let j=0;j<4;j++){
        const d=rand()*36-18,h=rand()*30+4;
        polygon(ctx,[[x-3,y],[x+d*.5-2,y-h*.51],[x+d,y-h],[x+3,y]],["#394521","#b1b94c","#5b7729","#dabb61"][j]);
      }
    }
    line(ctx,[[0,bank],[760,bank]],"#514023",5);
    line(ctx,[[0,bank],[760,bank]],"#e1ba76",2);
    box(ctx,237,8,286,43,"#0e3331da",14);
    label(ctx,"Schilfufer",380,30,{size:26,color:"#fff2c6"});
  });
}
