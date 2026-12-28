import { gradient } from "../view/surface.js";
import { readRegion } from "../view/reading.js";
import { group,dot,line,label,box } from "../view/draw.js";
import { aperture } from "../view/aperture.js";
import { mix } from "../core/numbers.js";

// Stitched linen strips. Each mathematical expression keeps a fixed text
// baseline. Clips and shadows follow the strip as one rigid object.
export function ribbon(ctx,x,y,text,{w=216,h=72,ink="#215557",tint="#fff2c9",size=37,
  angle=0,pinned=true,weight=500,lift=0,opacity=1}={}){
  group(ctx,{x,y,angle,opacity},()=>{
    box(ctx,-w/2+3+lift*.22,-h/2+6+lift,w,h,"#23160742",4);
    const weave=gradient(ctx.createLinearGradient(-w/2,-h/2,w/2,h/2),tint,"#fffff4",tint);
    box(ctx,-w/2,-h/2,w,h,weave,4,"#9f774b91");
    for(let i=4;i<w-3;i+=4)line(ctx,[[i-w/2,-h/2],[i-w/2,h/2]],"#96542a10",1.3);
    for(const d of [-1,1]){
      const v=d*(h/2-6);
      line(ctx,[[-w/2+6,v],[w/2-6,v]],ink+"83",1.7,[5,5]);
      if(pinned){
        dot(ctx,d*(w/2-16),1,6,"#754527");
        dot(ctx,d*(w/2-16),0,5,"#af8644","#e3b868");
        dot(ctx,d*(w/2-16)-1.4,-1.7,1.9,"#fff8cd");
      }
    }
    label(ctx,text,0,0,{size,weight,max:w-(pinned?54:24),color:ink,face:"Fraunces"});
    if(pinned&&text)readRegion(ctx,-w/2,-h/2,w,h);
  });
}
export function borrow(ctx,from,to,text,t,style={}){
  if(t<=0)return;
  const h=Math.sin(t*Math.PI);
  const x=mix(from[0],to[0],t),y=mix(from[1],to[1],t)-18*h,angle=.052*h;
  const {w=216,size=37,edge}=style;
  const draw=words=>ribbon(ctx,x,y,words,{...style,pinned:false,angle,lift:12*h});
  if(edge===undefined)return draw(text);
  aperture(ctx,[x-w,edge,2*w,to[1]-edge+(style.h??72)],fits=>{
    draw(fits(x,y,w-24,size,angle)?text:"");
  });
}
