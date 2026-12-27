import { chart } from "./chart.js";
import { clipped } from "./plot.js";
import { polygon,line,group,dot } from "./draw.js";
import { clamp } from "../core/numbers.js";

// One set of pairs (parameter, observation). A vertical section fixes
// the parameter. A horizontal section fixes the observed statistic.
// Intersections come from the supplied model, not a sampled display path.
export function inversionBand(grid,predict,estimate,{parts=400}={}){
  const g=grid;
  if(!Number.isInteger(parts)||parts<2||parts>10000)throw RangeError("Anzahl der Stützstellen prüfen");
  const edge=Array.from({length:parts+1},(_,i)=>{
    const x=i===parts?g.x1:g.x0+(g.x1-g.x0)*i/parts;
    const {lo,hi}=predict(x);
    if(!(Number.isFinite(lo)&&Number.isFinite(hi)&&lo<=hi))throw RangeError("Bandgrenzen prüfen");
    return [g.point(x,lo),g.point(x,hi)];
  });
  const lower=edge.map(q=>q[0]),upper=edge.map(q=>q[1]);
  const path=[...lower,...[...upper].reverse()];
  function paint(ctx,p,{parameter,observed,vertical=0,horizontal=0,point=0,progress=1,
    axes={},parameterInk=p.mark,observedInk=p.other,fill=p.other+"31",width=7}={}){
    chart(ctx,p,g,axes);
    clipped(ctx,g,()=>{
      if(progress>0){
        group(ctx,{},()=>{
          ctx.beginPath();ctx.rect(g.x(g.x0),g.y(g.y1),g.sx*(g.x1-g.x0)*clamp(progress),g.sy*(g.y1-g.y0));
          ctx.clip();
          polygon(ctx,path,fill);line(ctx,lower,p.ink,2.4);line(ctx,upper,p.ink,2.4);
        });
      }
      function slice(q,interval,ink,alpha,min,max,spot){
        if(!alpha)return;
        group(ctx,{opacity:alpha},()=>{
          const {lo,hi}=interval(q);
          const A=spot(lo),B=spot(hi);
          line(ctx,[spot(min),spot(max)],ink,2.6,[6,6]);
          line(ctx,[A,B],p.paper,width+3.1);line(ctx,[A,B],ink,width);
          for(const pt of [A,B])dot(ctx,...pt,.85*width,ink,p.paper,1.8);
        });
      }
      slice(parameter,predict,parameterInk,vertical,g.y0,g.y1,y=>g.point(parameter,y));
      slice(observed,estimate,observedInk,horizontal,g.x0,g.x1,x=>g.point(x,observed));
      if(point>0)group(ctx,{opacity:point},()=>dot(ctx,...g.point(parameter,observed),8,p.glow,p.ink,2.8));
    });
  }
  return {grid:g,predict,estimate,paint};
}
