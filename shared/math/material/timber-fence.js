import { group,box,line,dot,label } from "../view/draw.js";
import { clamp } from "../core/numbers.js";
import { gradient,layer } from "../view/surface.js";
import { bench } from "./bench.js";
import { wood } from "./wood.js";

// Paint only the equal rectangular faces. Fittings and end posts
// live outside the measured span. Each completed face is one unit.
export function timberFence(panels,{seed=142,mode="dawn"}={}){
  if(!Number.isInteger(panels)||panels<1||panels>12)throw RangeError("Felder prüfen");
  const scene=bench(mode,seed,{foreground:false});
  const w=590/panels,h=179,left=85,top=128;
  const plank=layer(w,h,ctx=>{
    group(ctx,{x:w,angle:Math.PI/2},()=>wood(ctx,h,w,seed+7));
  },1.65);
  const dark="#21382f",light="#fff2cb";
  const upright=(ctx,x)=>{
    box(ctx,x,96,26,220,"#8d562f",4,dark);
    line(ctx,[[x+5,103],[x+5,312]],"#ecb671",3.7);
    box(ctx,x-4,89,34,14,"#d99b60",6,dark);
    for(const y of [158,278])dot(ctx,x+14,y,6,dark,light,1.3);
  };
  return (ctx,{painted=0,labels=[],header,caption}={})=>{
    if(painted<0||painted>panels)throw RangeError("Anstrich reicht über das Ende");
    scene(ctx,()=>{
      upright(ctx,left-26);upright(ctx,left+w*panels);
      for(let i=0;i<panels;i++){
        const x=left+i*w;
        ctx.drawImage(plank,x,top,w,h);
        const fill=clamp(painted-i);
        if(fill>0)group(ctx,{},()=>{
          ctx.beginPath();ctx.rect(x,top,w,h*fill);ctx.clip();
          box(ctx,x,top,w,h,gradient(ctx.createLinearGradient(x,top,x+w,top),
            "#0e554cef","#3b8974e8","#337e62de","#135844ee"));
          for(let k=0;k<14;k++){
            const a=x+w*(k+.5)/14;
            line(ctx,[[a,top],[a,top+h]],k%3?"#d2da9514":"#1c482f23",2.5);
          }
        });
        box(ctx,x,top,w,h,null,1,dark);
        if(fill>0&&fill<1){
          const y=top+fill*h;
          box(ctx,x-2,y-8,w+4,16,"#efe1bc",4,dark);
          box(ctx,x+4,y-8,w-8,16,"#4f9d79",2,dark);
          line(ctx,[[x+5,y-5],[x+w-5,y-5]],"#bce4ba",2);
        }
        if(labels[i]){
          box(ctx,x+6,194,w-12,47,light,6,dark);
          label(ctx,labels[i],x+w/2,218,{size:31,max:w-20,color:dark,weight:580});
        }
      }
      if(header){
        box(ctx,88,22,584,49,light,9,dark);
        label(ctx,header,380,47,{size:32,max:560,color:dark});
      }
      if(caption){
        box(ctx,83,338,594,52,dark,10);
        label(ctx,caption,380,365,{size:33,max:569,color:light});
      }
    });
  };
}
