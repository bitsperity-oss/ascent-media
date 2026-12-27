import { darboux,partition } from "../models/darboux.js";
import { drawCells } from "../models/rims.js";
import { chart } from "./chart.js";
import { curve,decimal } from "./plot.js";
import { box,line,group,label,dot } from "./draw.js";

// Render lower and upper steps against one common origin. A cell cannot
// silently use the left endpoint as its minimum when the curve turns.
export function enclosure(f,critical,g,{dx=.25,dy=.25,xTitle="t",yTitle="f(t)"}={}){
  let prior,data;
  function divide(n){
    if(n===prior)return data;
    const s=darboux(f,critical,partition(g.x0,g.x1,n));
    data={s,low:drawCells(s.lower),high:drawCells(s.upper)};
    prior=n;
    return data;
  }
  function paint(ctx,p,n,{lower=1,upper=1,gap=0,focus=-1,marks=n<12,baseline=0,show=1}={}){
    const {s,low,high}=divide(n);
    chart(ctx,p,g,{dx,dy,xTitle,yTitle});
    const base=g.y(baseline),width=g.sx*(g.x1-g.x0)/n;
    if(focus>=0)box(ctx,g.x(low[focus].a),g.y(g.y1),width,g.sy*(g.y1-g.y0),p.glow+"5a");
    const steps=(cells,ink,opacity)=>{
      group(ctx,{opacity},()=>{
        for(const c of cells){
          const u=g.x(c.a),v=g.x(c.b),y=g.y(c.height);
          box(ctx,u,Math.min(base,y),v-u,Math.abs(y-base),ink+(c.i===focus?"66":"31"));
          if(width>=8)line(ctx,[[u,base],[u,y],[v,y],[v,base]],ink+"a5",1.3);
          line(ctx,[[u,y],[v,y]],ink,width<6?1.8:3);
        }
      });
    };
    steps(high,p.mark,upper);
    steps(low,p.other,lower);
    group(ctx,{opacity:gap},()=>{
      for(const q of high){
        const y=g.y(q.height),v=g.y(low[q.i].height);
        box(ctx,g.x(q.a),y,width,Math.max(0,v-y),p.glow+"bf",0,width>10?p.mark:undefined);
      }
    });
    if(show)group(ctx,{opacity:show},()=>curve(ctx,g,f.value,p.ink,{width:n<15?4:2.5}));
    if(marks)for(const [set,ink,opacity] of [[low,p.other,lower],[high,p.mark,upper]])
      group(ctx,{opacity},()=>{
        for(const c of set)dot(ctx,...g.point(c.x,c.height),c.i===focus?8:5.7,ink,p.paper,1.9);
      });
    return s;
  }
  return {divide,paint};
}

export function bracket(ctx,p,s,{x=401,y=68,width=397,from=0,to=1,digits=4,titles=true}={}){
  const u=s.lower.total.number(),v=s.upper.total.number();
  const map=t=>x+width*((t-from)/(to-from)-.5);
  line(ctx,[[map(from),y],[map(to),y]],p.ink+"a4",2);
  line(ctx,[[map(u),y],[map(v),y]],p.glow,11);
  for(const [a,ink,j] of [[u,p.other,-1],[v,p.mark,1]]){
    const h=map(a);
    line(ctx,[[h,y-15],[h,y+15]],ink,4.2);
    if(titles)label(ctx,(j<0?"U":"O")+" ≈ "+decimal(a,digits),x+j*width*.31,y+38,
      {size:22,color:ink,max:width*.46});
  }
}
