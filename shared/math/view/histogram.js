import { plane,ticks } from "../models/plane.js";
import { clipped,decimal } from "./plot.js";
import { line,label,box,dot } from "./draw.js";

// Center integers in [k−½,k+½]. The optional boundary ticks also work for
// unequal class widths. Inverse mapping is shared with the drag targets.
export function histScale(n,{first=0,last=n,max=.4,view=[96,53,623,269]}={}){
  return plane([first-.5,last+.5],[0,max],view);
}
export function histogram(ctx,p,g,bins,{step=.1,dx=1,xTitle="k",yTitle="P(X = k)",
  yLabel=decimal,xLabel=decimal,size=22,edges=false,focus,active,
  ink=p.other,accent=p.mark,phase=()=>1,handle=false,heights=false}={}){
  const {x,y,x0,x1,y1}=g;
  for(const a of ticks(0,y1,step)){
    line(ctx,[[x(x0)-6,y(a)],[x(x1),y(a)]],a?p.grid:p.ink,a?1.6:2.5);
    label(ctx,yLabel(a),x(x0)-13,y(a),{size,color:p.ink,align:"right"});
  }
  line(ctx,[[x(x0),y(y1)],[x(x0),y(0)]],p.ink,2.1);
  if(yTitle)label(ctx,yTitle,x(x0),y(y1)-26,{color:p.ink,size,align:"left"});
  const marks=edges?[...bins.map(z=>z.a),bins.at(-1).b]:ticks(Math.ceil(x0),Math.floor(x1),dx);
  for(const k of marks){
    line(ctx,[[x(k),y(0)],[x(k),y(0)+7]],p.ink,1.9);
    label(ctx,xLabel(k),x(k),y(0)+size+6,{size,color:p.ink});
  }
  if(xTitle)label(ctx,xTitle,x(x1)+21,y(0)+size+6,{size,color:p.ink});
  for(const bin of bins){
    const {a,b,center,height}=bin,X=x(center),Y=y(height*phase(bin));
    const on=focus?.(bin),color=on?accent:ink;
    clipped(ctx,g,()=>{
      if(Y<y(0)){
        box(ctx,x(a),Y,x(b)-x(a),y(0)-Y,color+(focus&&!on?"42":"d6"));
        line(ctx,[[x(a),y(0)],[x(a),Y],[x(b),Y],[x(b),y(0)]],color,1.9);
        line(ctx,[[x(a),Y],[x(b),Y]],color,on?5:3);
      }
    });
    if(handle||active?.(bin))dot(ctx,X,Y,9.3,p.glow,p.ink,2.6);
    if(heights&&Y>=y(y1)&&Y<=y(0))label(ctx,yLabel(height),X,Y-(handle?27:18),{size,color,max:x(b)-x(a)-3});
  }
}
