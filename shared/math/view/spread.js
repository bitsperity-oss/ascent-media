import { line,box,dot,group,label } from "./draw.js";
import { decimal,clipped } from "./plot.js";

// The width on the horizontal axis is a standard deviation in each
// direction. The variance itself never becomes a horizontal distance.
export function spread(ctx,p,g,mean,sd,{y=74,opacity=1,ink=p.mark,shade=true,caption=true}={}){
  if(!(Number.isFinite(mean)&&Number.isFinite(sd)&&sd>=0))throw RangeError("Streuung prüfen");
  const x=g.x(mean),a=g.x(mean-sd),b=g.x(mean+sd);
  group(ctx,{opacity},()=>{
    clipped(ctx,g,()=>{
      if(shade)box(ctx,a,g.y(g.y1),b-a,g.y(g.y0)-g.y(g.y1),ink+"1e");
      line(ctx,[[x,g.y(g.y0)],[x,g.y(g.y1)]],p.ink,2.4,[4,5]);
    });
    line(ctx,[[a,y],[b,y]],ink,4.7);
    for(const t of [a,b])line(ctx,[[t,y-10],[t,y+10]],ink,3.8);
    dot(ctx,x,y,6,p.ink,p.paper,1.6);
    if(caption)label(ctx,"μ = "+decimal(mean,3)+"    σ ≈ "+decimal(sd,3),380,y-39,{size:25,color:p.ink});
  });
}
