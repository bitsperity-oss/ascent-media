import { gradient } from "../view/surface.js";
import { group,dot,box,polygon,line } from "../view/draw.js";

export function binoculars(ctx,x,y,r){
  group(ctx,{x,y,sx:r/60},()=>{
    box(ctx,-32,-12,64,33,"#193031",5,"#d4ad61");
    for(const side of [-1,1])group(ctx,{sx:side,sy:1},()=>{
      const brass=gradient(ctx.createLinearGradient(8,0,66,0),"#77441f","#d7ac62","#ffdd94","#7c4826");
      const tube=gradient(ctx.createLinearGradient(5,0,54,0),"#132932","#365850","#213a35","#121f27");
      polygon(ctx,[[7,-37],[37,-37],[61,22],[10,22]],tube,brass,2.4);
      box(ctx,5,-45,35,16,brass,3);
      box(ctx,6,-51,33,12,"#1c3030",4);
      for(let j=0;j<4;j++)line(ctx,[[8,-23+j*6],[42+j*2,-23+j*6]],"#f9d6899c",1.3);
      dot(ctx,34,23,29,brass,"#282522",3);
      dot(ctx,34,23,24,gradient(ctx.createRadialGradient(24,13,1,37,29,29),"#a3e1da","#3e6e71","#122831","#10171f"),"#1d3534",3);
      dot(ctx,24,14,6,"#fff9cead");
    });
    box(ctx,-7,-13,14,25,"#b48a51",4,"#352b1a");
  });
}
