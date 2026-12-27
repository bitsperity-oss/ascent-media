import { chart,series,crosshair } from "./chart.js";
import { plane } from "../models/plane.js";
import { storage } from "../models/storage.js";
import { basin } from "../models/basin.js";
import { elevation,sectionView } from "./basin.js";
import { line,label } from "./draw.js";
import { decimal } from "./plot.js";

// Constant inflow from empty. Both modes show the same instant, in
// litres and cm. Sample the curve in height so its start stays vertical.
export function filling({capacity,rate,H,dx=1,dy=2,dh=5}){
  const tank=storage({capacity,rate});
  if(!(tank.rate.n>0n))throw RangeError("Zulauf prüfen");
  const cap=+tank.capacity,end=+tank.limit;
  const cup=basin("cone",Math.sqrt(3*cap/(Math.PI*H)),H);
  const height=250,y=314,x=164;
  const v=elevation(cup,{x,y,height});
  if(v.w>147)throw RangeError("Gefäß zu breit");
  const quantity=(t,level)=>level?cup.fill(t/end).h*10:cap*t/end;
  return (ctx,p,time,{level=true,marks=[],link=true,legend=true,point=true}={})=>{
    if(!Number.isFinite(time)||time<0||time>end)throw RangeError("Zeit außerhalb der Füllung");
    const g=plane([0,end],[0,level?10*H:cap],[388,y-height,333,height]);
    const vTime=quantity(time,level),u=cup.fill(time/end).u;
    const s=sectionView(ctx,p,v,u);
    chart(ctx,p,g,{dx,dy:level?dh:dy,yTitle:level?"Höhe in cm":"Vorrat in l",xTitle:"Zeit in min",size:21});
    if(link&&level)line(ctx,[s.right,[342,s.Y]],p.mark,2.4,[6,6]);
    const pts=level?Array.from({length:201},(_,i)=>{
      const a=cup.level(u*(i/200));
      return [end*a.volume,10*a.h];
    }):[[0,0],[time,vTime]];
    series(ctx,p,g,pts,{ink:level?p.mark:p.other,marks:marks.filter(t=>t<=time).map(t=>[t,quantity(t,level)])});
    if(point)crosshair(ctx,p,g,time,vTime,{ink:p.ink});
    if(legend)label(ctx,decimal(time,2)+" min   ·   "+decimal(vTime,2)+(level?" cm":" l"),x,365,{size:25,color:p.ink});
    return {g,v,s,cup};
  };
}
