import { unitBins } from "../models/histogram.js";
import { histScale,histogram } from "./histogram.js";
import { group,dot,line,label,box,arrow } from "./draw.js";
import { decimal } from "./plot.js";
import { clamp } from "../core/numbers.js";

const real=q=>typeof q==="number"?q:q.number();
export const percent=(q,d=3)=>decimal(real(q)*100,d)+" %";

// Put the boundary *between* bars. A strip spans each full selected
// bin, even for the least probable, subpixel-height outcomes.
export function rejectionPlot(law,{max,dx=2,step=.05,first=0,last=law.n,
  view=[91,59,612,156],size=21}={}){
  const n=law.n,bins=unitBins(law.groups.map(g=>g.mass));
  const g=histScale(n,{max,first,last,view});
  if(bins.some(b=>b.i>=first&&b.i<=last&&b.height>g.y1+1e-14))
    throw RangeError("Höhe der Verteilung prüfen");
  const x=k=>g.x(k),y=g.y(0);
  function paint(ctx,p,rule,{phase,header,observe,display=true,mark=1,ink=p.mark}={}){
    const value=rule.exact(law);
    histogram(ctx,p,g,bins,{dx,step,size,phase,xTitle:"",focus:b=>mark>0&&rule.rejects(b.i),accent:ink});
    if(header)label(ctx,header,g.x(g.x1),g.y(g.y1)-26,{align:"right",size:24,color:p.ink,max:view[2]-133,weight:600});
    group(ctx,{opacity:mark},()=>{
      for(const [a,b] of [[first,Math.min(last,rule.left)],[Math.max(first,rule.right),last]]){
        if(a>b)continue;
        const u=x(a-.5),v=x(b+.5);
        box(ctx,u,y-8,v-u,8,ink);
        const edge=b===rule.left?v:u;
        line(ctx,[[edge,g.y(g.y1)],[edge,y]],ink,2.4,[4,6]);
      }
    });
    if(observe!==undefined){
      if(!(Number.isInteger(observe)&&observe>=first&&observe<=last))throw RangeError("Beobachtung außerhalb der Grafik");
      const b=g.y(bins[observe].height);
      dot(ctx,x(observe),b,7.6,p.glow,p.ink,2.6);
      if(b-g.y(g.y1)>46)arrow(ctx,[x(observe),b-46],[x(observe),b-13],p.ink,2.7,12);
    }
    if(display)label(ctx,"Randwahrscheinlichkeit ≈ "+percent(value.reject),380,y+77,{size:26,color:ink,weight:600,max:679});
    return value;
  }
  return {g,x,y,bins,paint};
}

// A risk strip has one fixed scale across neighboring count rules.
// When zoomed, indicate truncation explicitly rather than hiding excess.
export function riskStrip(ctx,p,q,limit,{max=1,x=73,y=343,w=617,h=19,
  ink=p.mark,caption="Grenze",size=22,show=true}={}){
  const value=real(q),budget=real(limit);
  if(!(max>0&&budget>=0&&budget<=max&&value>=0))throw RangeError("Grenze und Ausschnitt prüfen");
  const boundary=x+w*budget/max;
  box(ctx,x,y,w,h,p.grid,5);
  if(value>0)box(ctx,x,y,w*clamp(value/max),h,ink,3);
  if(value>max)arrow(ctx,[x+w,y+h/2],[x+w+21,y+h/2],ink,3.8,12);
  line(ctx,[[boundary,y-8],[boundary,y+h+6]],p.paper,6);
  line(ctx,[[boundary,y-8],[boundary,y+h+6]],p.ink,3.2);
  if(show)label(ctx,caption+" "+percent(limit),Math.min(x+w-30,Math.max(x+31,boundary)),y+h+22,{color:p.ink,size,max:w});
}
