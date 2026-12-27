import { plane } from "../models/plane.js";
import { currentCells } from "../models/streams.js";
import { box,line,label,group } from "./draw.js";
import { decimal } from "./plot.js";

// Matching time axes and a single vertical unit. New internal cuts
// split a cell, preserving its height. Values label rates, not areas.
export function currentPanels(ctx,p,panels,{range=[-3,6],view=[27,22,706,329],ticks=true,values=true}={}){
  const [x,y,w,h]=view,dx=w/panels.length;
  const grids=[];
  for(const [i,{s,title,ink=p.other,opacity=1,highlight=-1}] of panels.entries()){
    const data=currentCells(s),u=x+(i+.5)*dx;
    const g=plane([data[0].a,data.at(-1).b],range,[u-.425*dx,y+51,dx*.85,h-89]);
    grids.push(g);
    group(ctx,{opacity},()=>{
      label(ctx,title,u,y+15,{color:ink,size:30,max:dx*.94,face:"Fraunces"});
      for(const row of data){
        const a=g.x(row.a),b=g.x(row.b),t=g.y(row.height),v=g.y(0),d=Math.abs(t-v);
        const color=row.height<0?p.mark:ink;
        box(ctx,a,Math.min(t,v),b-a,d,color+(highlight===row.i?"62":"32"));
        line(ctx,[[a,v],[a,t],[b,t],[b,v]],color,2);
        line(ctx,[[a,t],[b,t]],color,4);
        if(values)label(ctx,decimal(row.height,2),(a+b)/2,d>=34?(v+t)/2:t+(row.height<0?16:-16),{size:24,color:p.ink,max:b-a-4});
      }
      line(ctx,[[g.x(g.x0)-5,g.y(0)],[g.x(g.x1)+5,g.y(0)]],p.ink,2.4);
      if(ticks)for(const edge of s.edges){
        const value=edge.number(),x=g.x(value);
        label(ctx,decimal(value),x,y+h-10,{color:p.ink,size:19});
        line(ctx,[[x,g.y(0)-5],[x,g.y(0)+5]],p.ink,2);
      }
    });
  }
  return grids;
}
