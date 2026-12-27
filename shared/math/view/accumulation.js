import { plane,ticks } from "../models/plane.js";
import { slopeLine } from "./rates.js";
import { decimal,shade,curve } from "./plot.js";
import { dot,line,label,box,arrow,group } from "./draw.js";

// Split at every sign change before shading. A reversed traversal
// flips the contribution, while the actual graph stays in place.
export function signedRegion(ctx,p,g,f,a,b,{zeros=[],positive=p.other,negative=p.mark,opacity=.34}={}){
  if(a===b)return;
  const lo=Math.min(a,b),hi=Math.max(a,b);
  const cuts=[lo,...zeros.filter(x=>lo<x&&x<hi).sort((x,y)=>x-y),hi];
  group(ctx,{opacity},()=>{
    for(let i=1;i<cuts.length;i++){
      const l=cuts[i-1],r=cuts[i];
      shade(ctx,g,f,l,r,f((l+r)/2)*(b-a)<0?negative:positive);
    }
  });
}

// The same abscissa gives an upper height and a lower tangent slope.
// Swap either curve for a learner's exact interpolating polynomial.
export function accumulationPanels(pair,{range,rateRange,amountRange,step=1,zeros=[],view=[89,44,586,301]}){
  const [x,y,w,h]=view,dy=(h-66)/2;
  const upper=plane(range,rateRange,[x,y,w,dy]),lower=plane(range,amountRange,[x,y+dy+66,w,dy]);
  const start=pair.a.number();
  function paint(ctx,p,t,{rate=pair.f.value,amount=pair.F.value,slope=rate?.(t),tangent=1,guide=true,areas=1,
    full=true,values=false,mark=true,top="f(t)",bottom="F(x)",ink=p.other,pen=p.mark}={}){
    for(const [g,title,fn,color] of [[upper,top,rate,ink],[lower,bottom,amount,pen]]){
      const v=g.y(g.y1),floor=g.y(g.y0);
      for(const k of ticks(...range,step)){
        line(ctx,[[g.x(k),v],[g.x(k),floor]],p.grid,1.5);
        if(g===lower)label(ctx,decimal(k,3),g.x(k),floor+25,{color:p.ink,size:20});
      }
      for(const k of new Set([g.y0,g.y1,0])){
        line(ctx,[g.point(g.x0,k),g.point(g.x1,k)],k?p.grid:p.ink,1.75);
        label(ctx,decimal(k,3),x-10,g.y(k),{color:p.ink,size:20,align:"right"});
      }
      line(ctx,[[g.x(0),v],[g.x(0),floor]],p.ink,1.8);
      label(ctx,title,x,v-23,{size:23,color,align:"left",max:w*.61});
      if(!fn)continue;
      if(g===upper&&areas)signedRegion(ctx,p,g,rate,start,t,{zeros,opacity:.36*areas});
      const end=g===upper||full?g.x1:t;
      curve(ctx,g,fn,color,{width:4.7,end});
      if(g===lower&&tangent&&Number.isFinite(slope))
        slopeLine(ctx,p,g,[t,amount(t)],slope,{width:3.2,dash:[8,5],progress:tangent,ink:p.ink});
      if(guide)line(ctx,[g.point(t,g.y0),g.point(t,g.y1)],p.ink,2,[5,6]);
      if(mark)dot(ctx,...g.point(t,fn(t)),7,p.glow,p.ink,2.1);
      if(values)label(ctx,decimal(fn(t),3),x+w,v-23,{size:23,color,align:"right"});
    }
  }
  return {upper,lower,paint};
}

export function meanRectangle(ctx,p,g,f,s,{bounds=1,average=1,stroke=p.ink,fill=true,zeros=[]}={}){
  const a=s.a.number(),b=s.b.number(),lo=s.lo.number(),hi=s.hi.number();
  const low=s.lower.number(),high=s.upper.number();
  const u=g.x(lo),v=g.x(hi),w=v-u;
  if(fill)signedRegion(ctx,p,g,f,lo,hi,{opacity:.29,zeros});
  group(ctx,{opacity:bounds},()=>{
    box(ctx,u,g.y(high),w,g.y(low)-g.y(high),p.glow+"70");
    for(const [n,ink] of [[low,p.other],[high,p.mark]])line(ctx,[[u,g.y(n)],[v,g.y(n)]],ink,3.8);
  });
  for(const z of [a,b])line(ctx,[g.point(z,0),g.point(z,f(z))],p.ink,2,[6,4]);
  curve(ctx,g,f,stroke,{width:4.3});
  if(s.average)group(ctx,{opacity:average},()=>{
    const k=g.y(s.average.number());
    line(ctx,[[u,g.y(0)],[u,k],[v,k],[v,g.y(0)]],p.ink,2.4,[7,5]);
    line(ctx,[[u,k],[v,k]],p.ink,3.5,[9,5]);
  });
  arrow(ctx,g.point(a,0),g.point(b,0),p.mark,4,12);
  dot(ctx,...g.point(a,f(a)),7,p.glow,p.ink,2.3);
}
