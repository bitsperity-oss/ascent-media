import { layer } from "../view/surface.js";
import { group,box,line } from "../view/draw.js";
import { wood } from "./wood.js";

// An unnumbered face for measuring and splitting lengths. The upper
// nicks are always one real model unit apart. Preserve the grain when
// carrying a cut piece, including its position along the parent slat.
let oak;
export function rod(ctx,x,y,w,h,{fill,edge,unit,offset=0}){
  const r=Math.min(w/2,h/2,6);
  oak??=ctx.createPattern(layer(800,86,g=>wood(g,800,86,152)),"repeat-x");
  box(ctx,x+1,y+3,w,h,"#43190436",r);
  box(ctx,x,y,w,h,fill,r);
  group(ctx,{opacity:.19},()=>{
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.clip();
    ctx.translate(x-offset,y);ctx.scale(1,h/86);
    ctx.fillStyle=oak;ctx.fillRect(offset,0,w,86);
  });
  box(ctx,x,y,w,h,null,r,edge);
  if(w>12&&h>8){
    line(ctx,[[x+r,y+2],[x+w-r,y+2]],"#fff2c3ad",1.6);
    line(ctx,[[x+r,y+h-3],[x+w-r,y+h-3]],"#46190542",2.4);
  }
  if(unit>=5&&w/unit<=200){
    for(let i=1;i<Math.round(w/unit);i++){
      const u=x+i*unit;
      line(ctx,[[u,y+1],[u,y+Math.min(h*.17,i%5?4.7:8)]],edge,1.3);
    }
  }
}
