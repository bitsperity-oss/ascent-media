import { group,line,box,dot } from "./draw.js";
import { gradient } from "./surface.js";

// The spout is the local origin. Stream thickness codes rate, not tank level.
// Give the top of the water in figure coordinates so the stream meets it.
export function tap(ctx,x,y,{scale=1,t=0,rate=1,level=y,hand="#933c22"}={}){
  if(rate>0 && level>y){
    const w=rate*10*scale;
    box(ctx,x-w/2,y,w,level-y,gradient(ctx.createLinearGradient(x-w/2,0,x+w/2,0),
      "#408e9e99","#b9edede6","#33879daa"),2);
    for(let i=0;i<5;i++){
      const v=y+((t*.75+i*.2)%1)*(level-y);
      line(ctx,[[x-w*.25,v],[x-w*.25,Math.min(v+10*scale,level)]],"#fffff8bf",1.3);
    }
  }
  group(ctx,{x,y,sx:scale},()=>{
    const copper=gradient(ctx.createLinearGradient(0,-43,0,-13),"#7e4920","#ffe2a4","#bd6f3a","#6f3618");
    box(ctx,-108,-48,20,40,"#753f21",4);
    box(ctx,-103,-50,13,44,copper,4);
    line(ctx,[[-95,-28],[-9,-28],[0,-19],[0,-10]],"#512e1a",29);
    line(ctx,[[-95,-28],[-9,-28],[0,-19],[0,-10]],copper,26);
    box(ctx,-16,-12,32,14,"#d28b44",3,"#693a23");
    line(ctx,[[-10,-9],[11,-9]],"#fad996",3);
    box(ctx,-67,-58,17,28,"#643d26",2);
    box(ctx,-77,-48,37,35,copper,9,"#72391e");
    line(ctx,[[-82,-60],[-35,-60]],hand,12);
    dot(ctx,-58,-60,9,"#ffdf97","#80351e",3);
    line(ctx,[[-62,-60],[-54,-60]],"#843e1d",2);
  });
}
