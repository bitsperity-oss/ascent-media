import { readout } from "./readout.js";
import { chart } from "./chart.js";
import { overflowValues } from "./overflow-values.js";
import { curve } from "./plot.js";
import { plane } from "../models/plane.js";
import { dot,line,label,brace } from "./draw.js";

// The missing litres are a vertical separation of stock curves. An
// integral of this separation over time would have a different unit.
export function overflowHistory(run,{range=[4,15],dx=1,dy=2}={}){
  const g=plane([0,run.T.number()],range,[89,87,525,230]);
  const free=t=>run.at(t).free,stock=t=>run.at(t).volume,L=run.C.number();
  const top=run.A.number();
  if(run.final.missing.n)throw RangeError("Diese Darstellung setzt eine erfüllbare Entnahme voraus");
  function paint(ctx,p,t,{counter=true,real=true,measure=true,limit=true}={}){
    chart(ctx,p,g,{dx,dy,xTitle:"Zeit in min",yTitle:"Bestand in l",size:22});
    const key=(x,text,ink,dash)=>{
      line(ctx,[[x,27],[x+37,27]],ink,3.8,dash);
      label(ctx,text,x+49,27,{align:"left",size:23,color:ink});
    };
    if(counter)key(156,"ohne Rand",p.mark,[7,6]);
    if(real)key(411,"im Becken",p.other,[]);
    if(limit)line(ctx,[g.point(0,L),g.point(g.x1,L)],p.ink,2.1,[3,7]);
    if(counter)curve(ctx,g,free,p.mark,{width:4,dash:[7,6],end:t});
    const a=run.at(t),x=g.x(t),u=g.y(a.free),v=g.y(a.volume);
    if(real){
      const cuts=[0,...[run.first,top].filter(q=>q!=null&&q>0&&q<t),t];
      for(let j=1;j<cuts.length;j++)curve(ctx,g,stock,p.other,{start:cuts[j-1],end:cuts[j],width:4.7});
    }
    if(measure&&real&&counter&&a.lost>1e-8){
      if(v-u>15) {
        ctx.save();
        ctx.translate(x+11,0);ctx.rotate(-Math.PI/2);
        brace(ctx,-v,-u,0,9,p.ink,2.2);
        ctx.restore();
      }
      label(ctx,overflowValues(run,t).lost,x+27,(u+v)/2,{size:24,color:p.ink,align:"left"});
    }
    if(counter)dot(ctx,x,u,6.6,p.glow,p.mark,2.6);
    if(real)dot(ctx,x,v,6.6,p.glow,p.other,2.6);
    label(ctx,readout(t,3,{name:"t",unit:"min"}),88,374,{size:26,color:p.ink,align:"left"});
  }
  return {g,paint};
}
