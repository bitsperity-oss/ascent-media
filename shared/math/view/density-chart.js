import { chart } from "./chart.js";
import { arrow,box,label,line,group } from "./draw.js";
import { clipped,curve,decimal,shade } from "./plot.js";
import { ticks } from "../models/plane.js";

export function densityFrame(ctx,p,g,{dx=1,dy=.1,unit="",size=22,marks,title,symbol="x"}={}){
  const yTitle=title??(unit?"Dichte in 1/"+unit:"Dichte");
  const xTitle=unit?symbol+" in "+unit:symbol;
  if(!marks)return chart(ctx,p,g,{dx,dy,xTitle,yTitle,size});
  const l=g.x(g.x0),r=g.x(g.x1),t=g.y(g.y1),b=g.y(0);
  arrow(ctx,[l,b],[r+18,b],p.ink,2.1,10);
  arrow(ctx,[l,b],[l,t-15],p.ink,2.1,10);
  for(const z of ticks(0,g.y1,dy)){
    label(ctx,decimal(z),l-12,g.y(z),{size,color:p.ink,align:"right"});
    if(z)line(ctx,[[l,g.y(z)],[r,g.y(z)]],p.grid,1.5);
  }
  for(const z of marks){
    line(ctx,[[g.x(z),b],[g.x(z),b+6]],p.ink,2.3);
    label(ctx,decimal(z),g.x(z),b+size+5,{size,color:p.ink});
  }
  label(ctx,yTitle,l+12,t-22,{size,color:p.ink,align:"left"});
  label(ctx,xTitle,r,b+2.35*size,{size,color:p.ink,align:"right"});
}

// x is a measured quantity. Bar *area* and integrated density are
// comparable. An isolated vertical marker must never be filled.
export function densityBars(ctx,p,g,bins,{ink=p.other,accent=p.mark,pick=()=>false,
  edge=1.6,opacity=1,lines=true}={}){
  group(ctx,{opacity},()=>clipped(ctx,g,()=>{
    for(const bin of bins){
      const color=pick(bin)?accent:ink;
      const a=g.x(bin.a),b=g.x(bin.b),y=g.y(bin.height),bottom=g.y(0);
      if(bin.height<=0)continue;
      box(ctx,a,y,b-a,bottom-y,color+"69");
      if(lines)line(ctx,[[a,bottom],[a,y],[b,y],[b,bottom]],color,edge);
    }
  }));
}
export function densityRegion(ctx,p,g,law,lo,hi,{ink=p.other,accent=p.mark,
  width=4,edge=true,hatch=false,area=true,plot=true,opacity=1}={}){
  if(!(lo<=hi))throw RangeError("Intervallgrenzen prüfen");
  const a=Math.max(g.x0,lo),b=Math.min(g.x1,hi);
  group(ctx,{opacity},()=>{
    if(area&&a<b){
      shade(ctx,g,law.height,a,b,ink+"57");
      if(hatch)clipped(ctx,g,()=>{
        ctx.beginPath();ctx.moveTo(g.x(a),g.y(0));
        const count=Math.ceil(g.x(b)-g.x(a));
        for(let i=0;i<=count;i++){
          const x=a+(b-a)*i/count;
          ctx.lineTo(g.x(x),g.y(law.height(x)));
        }
        ctx.lineTo(g.x(b),g.y(0));ctx.closePath();ctx.clip();
        for(let x=g.x(a);x<g.x(b)+400;x+=12)
          line(ctx,[[x,g.y(0)],[x-400,g.y(0)-400]],ink,1.8);
      });
    }
    if(plot)curve(ctx,g,law.height,ink,{width});
    if(edge)clipped(ctx,g,()=>{
      for(const x of new Set([lo,hi]))if(x>=g.x0&&x<=g.x1)
        line(ctx,[g.point(x,0),g.point(x,law.height(x))],accent,3.3);
    });
  });
}
