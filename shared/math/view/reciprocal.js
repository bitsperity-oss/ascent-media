import { line,trace } from "./draw.js";
import { clipped } from "./plot.js";
export function guides(ctx,p,g,h,v,{color=p.mark,dash=[11,8],width=3}={}){
  if(h>=g.x0&&h<=g.x1)line(ctx,[g.point(h,g.y0),g.point(h,g.y1)],color,width,dash);
  if(v>=g.y0&&v<=g.y1)line(ctx,[g.point(g.x0,v),g.point(g.x1,v)],color,width,dash);
}
export function hyperbola(ctx,p,g,model,{left=1,right=1,ink=p.other,width=4,startNear=true}={}){
  clipped(ctx,g,()=>{
    for(const {sign,points} of model.branches(g)){
      const path=points.map(a=>g.point(...a));
      line(ctx,trace(startNear?path:path.reverse(),sign<0?left:right),ink,width);
    }
  });
}
