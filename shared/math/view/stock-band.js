import { chart } from "./chart.js";
import { curve,shade } from "./plot.js";
import { dot,line,label } from "./draw.js";

// Time runs left to right. At fixed time, shade all reachable values.
// Peaks are marked at their own times. Optional overflow correction uses
// the entire previous history, provided by the caller's physical model.
export function stockBandPlot(ctx,p,g,family,{t=g.x1,rate=false,dx=1,dy=2,peaks=1,
  capacity,actual,unit="l",timeUnit="min",size=21}={}){
  const key=rate?"rate":"stock";
  const lo=family.lower[key].value,hi=family.upper[key].value;
  chart(ctx,p,g,{dx,dy,size,xTitle:"Zeit in "+timeUnit,
    yTitle:rate?"Rate in "+unit+"/"+timeUnit:"Bestand in "+unit});
  if(g.y0<0&&g.y1>0)line(ctx,[g.point(g.x0,0),g.point(g.x1,0)],p.ink,2.1);
  if(capacity!==undefined){
    line(ctx,[g.point(g.x0,capacity),g.point(g.x1,capacity)],p.ink,2.4,[10,6]);
    label(ctx,"Rand",g.x(g.x0)+15,g.y(capacity)-18,{size,color:p.ink,align:"left"});
  }
  shade(ctx,g,hi,g.x0,t,p.other+"3b",lo);
  for(const [member,ink] of [[family.lower,p.other],[family.upper,p.mark]]){
    const value=member[key].value;
    curve(ctx,g,value,ink,{width:3.9,end:t});
    const x=member.peak.x.number();
    if(peaks&&x<=t)dot(ctx,...g.point(x,value(x)),7.8,p.glow,ink,3.8);
  }
  if(actual){
    curve(ctx,g,actual,p.ink,{width:4.7,end:t});
    dot(ctx,...g.point(t,actual(t)),8,p.glow,p.ink,2.6);
  }
}
