import { wood } from "./wood.js";
import { layer } from "../view/surface.js";
import { group,dot,line,label,box,trace } from "../view/draw.js";
import { clamp } from "../core/numbers.js";
// Standalone hardwood labels. Width is typographic and carries no
// mathematical length. Cut marks are tied to the whole selected factor.
const strips=new Map();
export function slat(ctx,x,y,text,{w=204,h=78,size=38,ink="#432817",tint="#fff2bb",
  cut=0,opacity=1,angle=0,seed=280,pin=false}={}){
  if(!strips.has(seed)){
    if(strips.size>=12)strips.delete(strips.keys().next().value);
    strips.set(seed,layer(390,79,g=>wood(g,390,79,seed),1.6));
  }
  group(ctx,{x,y,angle,opacity},()=>{
    box(ctx,-w/2+4,-h/2+9,w,h,"#311b0d45",5);
    box(ctx,-w/2,-h/2+5,w,h,"#74431f",5);
    group(ctx,{},()=>{
      box(ctx,-w/2,-h/2,w,h,null,5,"#5b351c");
      ctx.clip();
      ctx.drawImage(strips.get(seed),-w/2,-h/2,w,h);
      box(ctx,-w/2,-h/2,w,h,tint+"94",5);
      line(ctx,[[-w/2,-h/2+2],[w/2,-h/2+2]],"#fff2d6d1",2.4);
      if(pin)for(const d of [-1,1]){
        dot(ctx,d*(w/2-14),0,4,"#734523","#ffe9b7");
        dot(ctx,d*(w/2-14)-1,-1,1.3,"#fbdaa5");
      }
    });
    label(ctx,text,0,0,{size,color:ink,max:w-(pin?48:18),face:"Fraunces"});
    if(cut>0){
      const path=trace([[-w*.46,h*.36],[w*.46,-h*.36]],clamp(cut));
      line(ctx,path,"#fff9d6",7);
      line(ctx,path,"#962f1d",4.1);
    }
  });
}
