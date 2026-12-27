import { plane } from "../models/plane.js";
import { powerTail } from "../models/power-tail.js";
import { chart } from "./chart.js";
import { curve,decimal,shade } from "./plot.js";
import { dot,line,label,box } from "./draw.js";

// The finite interval and the area under the curve share an endpoint.
// A gap to a limiting area can be displayed on its own unit bar.
export function tailWindow(exponent,{upper=8,view=[90,70,586,201],dx=1,dy=.5}={}){
  const g=plane([1,upper],[0,1.08],view);
  const F=powerTail(exponent),f=x=>x**(-exponent);
  function paint(ctx,p,R,{title,ink=p.other,grouped=false,cursor=true}={}){
    if(!(R>=1&&R<=upper))throw RangeError("Grenze außerhalb der Zeichnung");
    chart(ctx,p,g,{dx,dy,xTitle:"x",yTitle:title,size:21});
    if(grouped){
      let j=0;
      for(let a=1;a<R;a*=2)shade(ctx,g,f,a,Math.min(R,2*a),ink+(j++%2?"38":"72"));
    }else shade(ctx,g,f,1,R,ink+"63");
    curve(ctx,g,f,ink,{width:4.7});
    if(cursor){
      const xy=g.point(R,f(R));
      line(ctx,[g.point(R,0),xy,[g.x(R),g.y(1.05)]],p.ink,2.4,[6,5]);
      dot(ctx,...xy,7,p.glow,p.ink,2.5);
    }
    return F.cut(R);
  }
  return {paint,g,F};
}
export function restBar(ctx,p,{R,area,rest},{y=280,x=75,w=610,h=35,ink=p.other}={}){
  if(!(Number.isFinite(rest)&&rest>=0&&area+rest>0))throw RangeError("Endlichen Flächenrest prüfen");
  const k=area/(area+rest);
  box(ctx,x,y,w,h,p.soft,4);
  if(k)box(ctx,x,y,w*k,h,ink);
  line(ctx,[[x+w*k,y-7],[x+w*k,y+h+7]],p.ink,2.4);
  label(ctx,"R "+(R===+R.toFixed(2)?"= ":"≈ ")+decimal(R,2),x,y+h+32,{color:p.ink,align:"left",size:24});
  label(ctx,"Rest ≈ "+decimal(rest,5),x+w,y+h+32,{color:p.mark,align:"right",size:25});
}
