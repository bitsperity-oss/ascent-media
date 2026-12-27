import { secant } from "../models/rates.js";
import { seam } from "../models/seam.js";
import { chart } from "./chart.js";
import { coordinateWindow } from "./system.js";
import { seamGraph } from "./seam.js";
import { secantView,slopeLine } from "./rates.js";
import { curve,decimal } from "./plot.js";
import { line,dot,label } from "./draw.js";

// Two linked graphs with different independent variables. The ordinate
// on the right is a slope on the left. The finite limit belongs to the
// continuous extension, not to the original difference quotient.
export function quotientPair(ctx,p,g,k,{f,a,extension,h,axes={},ticks={},limit=false,unit="",digits=3}){
  const A=[a,f(a)],m=extension(0);
  chart(ctx,p,g,axes);
  curve(ctx,g,f,p.ink,{width:4});
  coordinateWindow(ctx,p,k,ticks);
  seamGraph(ctx,p,k,seam(0,{left:extension,right:extension}),{width:3.6,r:8});
  const right=h>0,ink=right?p.mark:p.other;
  if(limit){
    slopeLine(ctx,p,g,A,m,{ink:p.mark,width:4.7});
    dot(ctx,...g.point(...A),8,p.other,p.paper,2.4);
    dot(ctx,...k.point(0,m),15,null,p.ink,1.9);
  }else{
    const q=secant(f,a,a+h),B=k.point(h,extension(h));
    secantView(ctx,p,g,q,{ink,r:7});
    line(ctx,[k.point(h,0),B,k.point(0,extension(h))],ink,2,[6,5]);
    dot(ctx,...B,7.5,p.glow,p.ink,2.4);
  }
  const l=g.x((g.x0+g.x1)/2),r=k.x((k.x0+k.x1)/2);
  label(ctx,limit?"Tangente":"h = "+decimal(h,digits),l,366,{size:26,max:314,color:p.ink});
  label(ctx,(limit?"Grenzwert  ":"D(h) = ")+decimal(limit?m:extension(h),digits)+unit,r,366,{size:26,max:324,color:p.ink});
}
