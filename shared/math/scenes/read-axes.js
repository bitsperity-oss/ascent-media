import { plane } from "../models/plane.js";
import { readingPath } from "../models/reading-path.js";
import { chart } from "../view/chart.js";
import { curve } from "../view/plot.js";
import { line,dot } from "../view/draw.js";
import { unfold } from "./unfold.js";

// The same measured window serves plots, guides, secants and observations.
// Continuous graphs are opt-in. A sequence or scatter plot has only dots.
// Custom scales (e.g. a tolerance band) can paint their own axes.
export function plotStudy({x,y,graphs=[],dots=[],square=false,view=[100,61,594,209],
  dx=1,dy=1,xTitle="x",yTitle="y",draw,axes,develop=3.1,paper="linen",alt,explain,start,finish,
  foot=98,body=351,formula,overlay}){
  const g=plane(x,y,view,square);
  const options={dx,dy,xTitle,yTitle,size:24,titleGap:29};
  if(dots.some(([u,v])=>!(u>=g.x0&&u<=g.x1&&v>=g.y0&&v<=g.y1)))throw RangeError("Messpunkt außerhalb der Achsen");
  const extra=overlay?.(g);
  return unfold({paper,body,foot,formula,develop,start,finish,alt,explain,draw(args){
    const {ctx,p}=args;
    if(axes)axes(args,g,options);
    else chart(ctx,p,g,options);
    for(const [i,spec] of graphs.entries()){
      const {f,style}=typeof spec==="function"?{f:spec}:spec;
      curve(ctx,g,f,i?p.mark:p.other,{width:5,dash:i?[12,8]:[],paper:p.paper,...style});
    }
    draw?.(args,g);
    const top=extra?.(args);
    // The guide may cross another observation with the same x or y.
    // Leave all the measured values intact, even in the final frame.
    for(const q of dots)dot(ctx,...g.point(...q),8,p.other,p.paper,2);
    top?.();
  }});
}

// Approach the point along one axis, pause, then read the other axis.
export function readAxes({point,inverse=false,...settings}){
  return plotStudy({...settings,overlay(g){
    const follow=readingPath(g,point,inverse);
    return ({ctx,p,progress})=>{
      if(!progress)return;
      const frame=follow(progress);
      const ink=settings.graphs?.length>1?p.ink:p.mark;
      line(ctx,frame.path,p.paper,7);
      line(ctx,frame.path,ink,3.8,[7,7]);
      dot(ctx,...frame.path.at(-1),7,ink,p.paper,2);
      if(frame.arrived)return ()=>dot(ctx,...frame.point,10,p.glow,p.ink,3.2);
    };
  }});
}
