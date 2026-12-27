import { plane } from "../models/plane.js";
import { chart,series,crosshair } from "./chart.js";
import { decimal } from "./plot.js";
import { line,label } from "./draw.js";
import { oakTank,supplyPipe } from "../material/oak-tank.js";

// The cylinder and plot share a baseline and exactly the same ordinate.
// More than one physical scale may be shown, in separate labelled shots.
export function storagePlot(tank,{end,dx=1,dy=2,level=false}){
  if(!tank.area||tank.rate.n<0n)throw RangeError("Zulauf und Grundfläche prüfen");
  const cap=tank.capacity.number(),area=tank.area.number();
  const max=level?10*cap/area:cap;
  const h=234,base=315;
  const radius=h*Math.sqrt(area/Math.PI)/(cap/area);
  if(radius>120||radius<36)throw RangeError("Fass außerhalb des Ausschnitts");
  const drum=oakTank(radius,h);
  const grid=plane([0,end],[0,max],[292,81,418,h]);
  const unit=level?"cm":"l";
  const values=point=>[point.t.number(),point[level?"level":"stock"].number()];
  const axes={dx,dy,size:21,xTitle:"Zeit in min",yTitle:level?"Höhe in cm":"Vorrat in l"};
  return (ctx,p,time,{clock=0,marks=[],link=true,active=true,stream=true}={})=>{
    const stop=Number(Math.max(0,Math.min(end,time)).toFixed(7));
    const point=tank.at(stop.toFixed(7));
    const [x,y]=values(point),fill=point.stock.number()/cap;
    const pipe=134-.23*radius;
    supplyPipe(ctx,[[0,19],[pipe,19],[pipe,39]]);
    drum(ctx,{x:134,y:base,fill,time:clock,stream:Number(stream)});
    label(ctx,decimal(y,1)+" "+unit,134,365,{size:31,color:p.ink});
    chart(ctx,p,grid,axes);
    if(link)line(ctx,[[134+radius*.01,grid.y(y)],[246,grid.y(y)]],p.mark,2.4,[7,6]);
    const lineData=stop>0?tank.knots(stop.toFixed(7)).map(values):[[x,y]];
    series(ctx,p,grid,lineData,{marks:marks.filter(a=>a<=stop).map(a=>values(tank.at(a)))});
    if(active)crosshair(ctx,p,grid,x,y);
    return {grid,x,y,point};
  };
}
