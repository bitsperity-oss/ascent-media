import { chart,series,crosshair } from "./chart.js";
import { plane } from "../models/plane.js";
import { levelCurve } from "../models/level-curve.js";
import { elevation,sectionView } from "./basin.js";
import { line,label } from "./draw.js";
import { decimal } from "./plot.js";

// Both modes show the same instant, in litres and cm.
export function filling({capacity,rate,H,dx=1,dy=2,dh=5}){
  const {cup,cap,end,at,until}=levelCurve({capacity,rate,H});
  const height=250,y=314,x=164;
  const v=elevation(cup,{x,y,height});
  if(v.w>147)throw RangeError("Gefäß zu breit");
  return (ctx,p,time,{level=true,marks=[],link=true,legend=true,point=true}={})=>{
    const g=plane([0,end],[0,level?10*H:cap],[388,y-height,333,height]);
    const key=level?"cm":"litres",current=at(time),vTime=current[key];
    const s=sectionView(ctx,p,v,current.u);
    chart(ctx,p,g,{dx,dy:level?dh:dy,yTitle:level?"Höhe in cm":"Vorrat in l",xTitle:"Zeit in min",size:21});
    if(link&&level)line(ctx,[s.right,[342,s.Y]],p.mark,2.4,[6,6]);
    const pts=level?until(time):[[0,0],[time,vTime]];
    series(ctx,p,g,pts,{ink:level?p.mark:p.other,marks:marks.filter(t=>t<=time).map(t=>[t,at(t)[key]])});
    if(point)crosshair(ctx,p,g,time,vTime,{ink:p.ink});
    if(legend)label(ctx,decimal(time,2)+" min   ·   "+decimal(vTime,2)+(level?" cm":" l"),x,365,{size:25,color:p.ink});
    return {g,v,s,cup};
  };
}
