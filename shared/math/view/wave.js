import { arrow,line,dot,label } from "./draw.js";
import { curve } from "./plot.js";
import { chart } from "./chart.js";
import { piLabel } from "../models/wave.js";

export function waveWindow(ctx,p,g,{dx=Math.PI/2,dy=1,size=23,xTitle="x",yTitle="",xLabel=piLabel}={}){
  chart(ctx,p,g,{dx,dy,size,xTitle,yTitle,xLabel});
  if(g.y0<0&&g.y1>0)arrow(ctx,g.point(g.x0,0),[g.x(g.x1)+15,g.y(0)],p.ink,2.4,11);
  if(g.x0<0&&g.x1>0)arrow(ctx,g.point(0,g.y0),[g.x(0),g.y(g.y1)-15],p.ink,2.4,11);
}
export function wavePlot(ctx,p,g,f,{ink=p.mark,width=4.4,dash=[],from=g.x0,to=g.x1,marks=[],mid=false}={}){
  if(mid)line(ctx,[g.point(g.x0,f.d),g.point(g.x1,f.d)],p.other,2.6,[9,8]);
  const start=Math.max(from,g.x0),end=Math.min(to,g.x1);
  if(end>start)curve(ctx,g,f.value,ink,{width,dash,start,end,steps:Math.ceil(Math.max((end-start)/f.period*150,(end-start)*g.sx))});
  for(const x of marks){
    const y=f.value(x);
    if(x>=start-1e-10&&x<=end+1e-10&&y>=g.y0-1e-10&&y<=g.y1+1e-10)
      dot(ctx,...g.point(x,y),6.5,p.paper,ink,3.2);
  }
}

// The angle is measured counterclockwise, screen y is inverted exactly once.
export function orbitPoint([x,y],r,t){
  return [x+r*Math.cos(t),y-r*Math.sin(t)];
}
export function unitCircle(ctx,p,c,r,t,{side=true,height=true,sweep=true,axes=true,labels=false,ink=p.ink,fill}={}){
  const [x,y]=c,P=orbitPoint(c,r,t),[u,v]=P;
  dot(ctx,x,y,r,fill??p.grid,ink,3);
  if(axes){
    arrow(ctx,[x-r-13,y],[x+r+19,y],ink,2.1,10);
    arrow(ctx,[x,y+r+13],[x,y-r-19],ink,2.1,10);
  }
  if(sweep&&t){
    ctx.save();ctx.beginPath();
    ctx.arc(x,y,r,0,-t,t>0);ctx.lineWidth=6.7;ctx.strokeStyle=p.mark;ctx.stroke();ctx.restore();
    const delta=Math.sign(t)*Math.min(.08,Math.abs(t)/2);
    arrow(ctx,orbitPoint(c,r,t-delta),P,p.mark,4,13);
  }
  if(side){
    line(ctx,[[u,y],P],p.other,2.2,[6,6]);
    line(ctx,[c,[u,y]],p.other,6);
    dot(ctx,u,y,5,p.other,p.paper,1.4);
  }
  if(height){
    line(ctx,[[x,v],P],p.mark,2.2,[6,6]);
    line(ctx,[c,[x,v]],p.mark,6);
    dot(ctx,x,v,5,p.mark,p.paper,1.4);
  }
  if(labels){
    label(ctx,"1",x+r+15,y+25,{size:23,color:ink});
    label(ctx,"1",x-22,y-r-17,{size:23,color:ink});
  }
  line(ctx,[c,P],ink,3.1);
  dot(ctx,x,y,4.7,ink);
  dot(ctx,...P,8.5,p.glow,p.ink,3.3);
  return P;
}
