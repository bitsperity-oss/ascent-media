import {bookBench} from "../material/book-bench.js";
import {group,line,dot,label,box} from "../view/draw.js";
import {gradient} from "../view/surface.js";
import {detail} from "../models/paper-stack.js";
import {clamp} from "../core/numbers.js";

export const dark="#0b302f",milk="#fff4d8",gold="#ffcf73",aqua="#9cfae0",red="#a12f15";
export const text=(ctx,s,x,y,color=milk,size=36,max=596)=>label(ctx,String(s),x,y,{color,size,max,weight:600});

export function slip(ctx,s,x,y,w,color=milk,size=34,h=56){
  box(ctx,x-w/2+3,y-h/2+6,w,h,"#190e0869",9);
  box(ctx,x-w/2,y-h/2,w,h,dark,9,"#d1a462");
  text(ctx,s,x,y+1,color,size,w-21);
}

export function bookTools(seed){
  const bench=bookBench(seed);
  // All visible edges come from integer sheet indices. At high zoom
  // only paint the part of the stack that still falls in the frame.
  function edges(ctx,x,y,w,h,step,count){
    const sheet=step*count,visible=Math.min(h,sheet);
    ctx.save();
    ctx.beginPath();ctx.rect(x-1,y-h-1,w+2,h+2);ctx.clip();
    bench.paper(ctx,x,y-visible,w,visible);
    const top=Math.min(count,Math.floor(h/step+.00001));
    const a=clamp((step-.7)/1.93);
    // Gold tabs mark packets of ten sheets. Individual leaves retain
    // their thin brown edges when that packet fills the window.
    for(let i=0;i<top;i++){
      const v=y-i*step;
      if(step>6&&i%2===0)box(ctx,x,v-step,w,step,"#fbecaf85");
      if(step>18){
        line(ctx,[[x+2,v-2],[x+w-1,v-2]],"#d29f68aa",3.1);
        line(ctx,[[x+2,v-step+2],[x+w-1,v-step+2]],"#fffddd",2.4);
      }
    }
    if(a>0)group(ctx,{opacity:a},()=>{
      for(let i=0;i<=top;i++){
        const v=y-i*step;
        const u=step>=1.2&&step*10<=h+.01&&i%10?x+26:x;
        line(ctx,[[u,v],[x+w,v]],i%10?"#845d3c":"#603212",step>10?2.45:i%10?.75:1.55);
      }
    });
    if(step>=1.2&&step*10<=h+.01)for(let i=0;i<top;i+=10){
      const v=y-i*step;
      box(ctx,x+6,v-step*10+2,18,step*10-4,i%20===0?"#a9471b":"#136453",2);
      line(ctx,[[x+12,v-step*10+5],[x+12,v-5]],gold,2.2);
    }
    if(sheet<=h)line(ctx,[[x,y-sheet],[x+w,y-sheet]],dark,1.8);
    line(ctx,[[x,y],[x+w,y]],dark,1.95);
    ctx.restore();
  }
  function block(ctx,stack,{x=62,y=275,w=382,h=149,opening=0}={}){
    box(ctx,x-8,y-h+5,w+24,h+13,"#26140771",3);
    edges(ctx,x,y,w,h,h/stack.sheets,stack.sheets);
    group(ctx,{opacity:1-opening},()=>{
      bench.cover(ctx,x-9,y+opening*57,w+18,18);
      bench.cover(ctx,x-9,y-h-18-opening*57,w+18,18);
    });
  }
  function loupe(ctx,stack,zoom){
    const level=Math.floor(zoom),span=detail(stack,level);
    const u=zoom-level,h=257,x=87,y=336,w=245;
    const step=h*span.fraction.number()*10**u;
    box(ctx,42,37,335,327,"#22130e80",15);
    box(ctx,36,32,335,327,gradient(ctx.createLinearGradient(36,32,311,337),
      "#efc675","#ba6734","#f6d184","#82431e"),14,dark);
    box(ctx,49,45,309,301,dark,8);
    for(const i of [45,361])for(const j of [41,349])dot(ctx,i,j,3.8,dark);
    box(ctx,x,79,w,h,"#396460",2);
    edges(ctx,x,y,w,h,step,stack.sheets);
    for(let i=0;i<=10;i++){
      const v=y-i*h/10;
      line(ctx,[[i%5?65:55,v],[84,v]],milk,i%5?2.5:3.7);
    }
    line(ctx,[[354,79],[343,79],[343,336],[354,336]],gold,3.2);
    return {x,y,w,h,step,span};
  }
  return {...bench,edges,block,loupe};
}
