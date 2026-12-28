import { sectionOfLine } from "../models/system.js";
import { clipped,decimal } from "./plot.js";
import { ticks } from "../models/plane.js";
import { line,trace,dot,group,label,arrow } from "./draw.js";
export function straight(ctx,g,coeffs,ink,{width=4,dash=[],progress=1}={}){
  const points=sectionOfLine(coeffs,g).map(a=>g.point(...a));
  clipped(ctx,g,()=>line(ctx,trace(points,progress),ink,width,dash));
}
// A dashed second line lets the first remain visible for coincident rows.
export function pairPlot(ctx,p,g,A,B,{solution,progress=1,show=1}={}){
  straight(ctx,g,A,p.other,{width:5.5});
  straight(ctx,g,B,p.mark,{dash:[14,8],progress});
  if(solution?.kind!=="point")return;
  const x=solution.x.number(),y=solution.y.number();
  if(x>g.x1||x<g.x0||y>g.y1||y<g.y0)return;
  group(ctx,{opacity:show},()=>{
    dot(ctx,...g.point(x,y),10,p.glow,p.ink,3.3);
  });
}
export function lineKey(ctx,p,x,y,primary,secondary,{size=27,span=227}={}){
  for(const [i,text] of [primary,secondary].entries()){
    const dy=y+i*size*2;
    const c=i?p.mark:p.other;
    line(ctx,[[x,dy],[x+42,dy]],c,4.7,i?[11,7]:[]);
    label(ctx,text,x+53,dy,{align:"left",color:c,size,max:span-53});
  }
}
// Label ticks outside the data rectangle. The two axes still meet at
// the origin. A y-intercept can now be highlighted on top of a tick.
export function coordinateWindow(ctx,p,g,{dx=1,dy=1,size=21,xTitle="x",yTitle="y",halo,xGap=0}={}){
  const {x,y,x0,x1,y0,y1}=g;
  if(x0>0||x1<0||y0>0||y1<0)throw new RangeError("Ursprung liegt außerhalb");
  for(const a of ticks(x0,x1,dx)){
    line(ctx,[[x(a),y(y0)],[x(a),y(y1)]],p.grid,1.4);
    line(ctx,[[x(a),y(0)-4],[x(a),y(0)+4]],p.ink,1.8);
    label(ctx,decimal(a),x(a),y(y0)+size+xGap,{size,color:p.ink,halo});
  }
  for(const b of ticks(y0,y1,dy)){
    line(ctx,[[x(x0),y(b)],[x(x1),y(b)]],p.grid,1.4);
    line(ctx,[[x(0)-4,y(b)],[x(0)+4,y(b)]],p.ink,1.8);
    if(b||x0)label(ctx,decimal(b),x(x0)-11,y(b),{size,color:p.ink,align:"right",halo});
  }
  arrow(ctx,g.point(x0,0),[x(x1)+17,y(0)],p.ink,2.4);
  arrow(ctx,g.point(0,y0),[x(0),y(y1)-17],p.ink,2.4);
  label(ctx,xTitle,x(x1)+31,y(0),{size,color:p.ink,halo});
  label(ctx,yTitle,x(0)+17,y(y1)-17,{size,color:p.ink,align:"left",halo});
}
