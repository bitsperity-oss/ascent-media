import { label,box,line,group } from "./draw.js";

// The width describes one whole even when the totals differ. Separate
// shading and ticks keep the part readable without relying on colour.
export function shareLine(ctx,{x=191,y,w=517,h=36,part,total,title,split=true,
  dark="#a83327",light="#ffd273",ink="#fff5cd",background="#143832"}){
  if(!(Number.isFinite(part)&&Number.isFinite(total)&&part>=0&&part<=total&&total>0&&w>0&&h>0))
    throw RangeError("Anteil außerhalb des Ganzen");
  const width=w*part/total;
  if(title)label(ctx,title,x-22,y+h/2,{align:"right",size:31,max:x-54,color:ink});
  box(ctx,x,y,w,h,light,4);
  if(width>0){
    box(ctx,x,y,width,h,dark,Math.min(width/2,4));
    ctx.save();ctx.beginPath();ctx.rect(x,y,width,h);ctx.clip();
    group(ctx,{opacity:.33},()=>{
      for(let d=-h;d<width;d+=14)line(ctx,[[x+d,y+h],[x+d+h*.49,y]],ink,3);
    });
    ctx.restore();
  }
  if(split&&Number.isInteger(total)&&total<=28)for(let i=1;i<total;i++){
    const u=x+w*i/total;
    line(ctx,[[u,y],[u,y+h]],i<part?ink:background,1.8);
  }
  box(ctx,x,y,w,h,null,4,ink);
  if(part>0&&part<total){
    const u=x+width;
    line(ctx,[[u,y-5],[u,y+h+5]],background,6.6);
    line(ctx,[[u,y-5],[u,y+h+5]],ink,3.8);
  }
  return x+width;
}
