import { chart } from "./chart.js";
import { clipped,decimal } from "./plot.js";
import { plane } from "../models/plane.js";
import { dot,group,label,line,polygon } from "./draw.js";

// Render only the exact breakpoints, including non-sample intersections.
// A dashed sector is one constraint. Only the hatched band is the intersection.
export function envelopePlot(E,range,{view=[95,69,589,240],dx=.5,dy=.2,yTitle="Höhe in m"}={}){
  const g=plane([E.start.number(),E.end.number()],range,view);
  const toPoints=rows=>rows.map(r=>[r.t.number(),r.lo.number(),r.hi.number()]);
  const both=toPoints(E.vertices);
  const cones=E.readings.map((row,i)=>toPoints([E.start,row.t,E.end].map(t=>E.cone(i,t))));
  const edges=nodes=>[1,2].map(j=>nodes.map(r=>g.point(r[0],r[j])));
  const [lo,hi]=edges(both);
  function paint(ctx,p,{fans=[],intersection=0,top=0,marks=E.readings.length,
    title="",level=null,time=null,caps=true}={}){
    chart(ctx,p,g,{dx,dy,xTitle:"Zeit in h",yTitle,size:23});
    if(title)label(ctx,title,view[0]+view[2],view[1]-26,{size:25,color:p.ink,align:"right",max:view[2]-163});
    clipped(ctx,g,()=>{
      for(const [i,amount] of fans.entries())group(ctx,{opacity:amount},()=>{
        const x=g.x(E.readings[i].t.number()),w=view[2]*amount;
        ctx.beginPath();
        ctx.rect(x-w,view[1]-1,w*2,view[3]+2);
        ctx.clip();
        const [a,b]=edges(cones[i]),ink=i%2?p.mark:p.other;
        polygon(ctx,[...a,...b.slice().reverse()],ink+"1c");
        for(const v of [a,b])line(ctx,v,ink,3.8,i%2?[8,7]:[]);
      });
      if(intersection||top){
        if(!E.valid)throw RangeError("Messungen widersprechen sich");
        group(ctx,{opacity:intersection},()=>{
          group(ctx,{},()=>{
            polygon(ctx,[...lo,...hi.slice().reverse()],p.glow+"9e");
            ctx.clip();
            for(let u=view[0]-view[3];u<view[0]+view[2];u+=13){
              line(ctx,[[u,view[1]+view[3]],[u+view[3],view[1]]],p.ink+"55",1.75);
            }
          });
          line(ctx,lo,p.ink,3);
          line(ctx,hi,p.ink,3);
        });
        group(ctx,{opacity:top},()=>line(ctx,hi,p.mark,5));
      }
      if(level!=null)line(ctx,[g.point(g.x0,level),g.point(g.x1,level)],p.mark,3,[11,6]);
    });
    for(const [i,r] of E.readings.entries()){
      group(ctx,{opacity:marks-i},()=>{
        const x=g.x(r.t.number()),a=g.y(r.lo.number()),b=g.y(r.hi.number());
        if(caps&&r.error.n){
          line(ctx,[[x,a],[x,b]],p.ink,4);
          for(const y of [a,b])line(ctx,[[x-11,y],[x+11,y]],p.ink,3.5);
        }
        dot(ctx,x,g.y(r.value.number()),caps&&r.error.n?5.5:8,p.other,p.paper,2.4);
      });
    }
    if(time!=null){
      const q=E.at(time);
      if(!E.valid)throw RangeError("Messungen widersprechen sich");
      const x=g.x(q.t.number()),a=g.y(q.lo.number()),b=g.y(q.hi.number());
      line(ctx,[[x,a],[x,b]],p.mark,5);
      for(const y of [a,b])dot(ctx,x,y,6,p.glow,p.ink,2.5);
      label(ctx,decimal(q.lo.number())+" ≤ h("+decimal(q.t.number())+") ≤ "+decimal(q.hi.number()),view[0],371,{size:24,color:p.mark,align:"left"});
    }
  }
  return {g,paint};
}
