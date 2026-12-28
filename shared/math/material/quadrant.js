import { group,dot,line,label,polygon } from "../view/draw.js";
import { arc } from "../view/geometry.js";
import { gradient } from "../view/surface.js";
import { rad,polar } from "../models/geometry.js";

// Graduations and sightings share a degree scale. Zero points right, positive
// readings rise on screen. The rim stays fixed as the alidade moves.
export function quadrant(ctx,origin,r,degrees,{start=0,end=90,reference,step=10,size=21,ink="#242015",accent="#a13519"}={}){
  if(!(end>start&&end-start<=360&&Number.isFinite(degrees)&&r>0&&Number.isFinite(r)&&step>=1&&Number.isInteger(step)))
    throw RangeError("Skala prüfen");
  const point=(d,l=r)=>polar(origin,l,-rad(d));
  const [x,y]=origin;
  const brass=gradient(ctx.createLinearGradient(x,y-r,x+r,y),"#a96a2d","#e9ad53","#fee897","#bd762b","#ffe7a4","#b97731");
  const band=(d,w,stroke)=>arc(ctx,origin,d,-rad(end),-rad(start),stroke,w);
  ctx.save();
  ctx.lineCap="round";
  // A light satin band under the engraving retains the metal's highlights
  // but keeps a reading independent of its position round the brass.
  for(const [d,w,c] of [[r,77,"#332311"],[r,74,brass],[r+15,37,"#ffdf925c"],
    [r-30,1,ink],[r+34,1,ink]])band(d,w,c);
  ctx.restore();
  for(const d of [start,end]){
    line(ctx,[origin,point(d,r-27)],"#4e361e",16);
    line(ctx,[origin,point(d,r-26)],brass,12);
    dot(ctx,...point(d,r-29),3.4,ink);
  }
  for(let i=0;i<=Math.floor(end-start);i++){
    const d=start+i,major=i%step===0;
    line(ctx,[point(d,r-22),point(d,r-(major?4:i%5===0?8:14))],ink,major?2.1:1.2);
    if(major&&(i<360))label(ctx,d+"°",...point(d,r+15),{size,max:34,color:ink,weight:600});
  }
  if(reference!==undefined)line(ctx,[origin,point(reference,r-4)],"#f7efb0",3,[7,6]);
  group(ctx,{x,y,angle:-rad(degrees)},()=>{
    const L=r-6;
    polygon(ctx,[[-8,-7],[L-33,-5],[L,0],[L-33,5],[-8,7]],"#ffe598","#4c321a",2);
    line(ctx,[[0,0],[L-6,0]],accent,3);
  });
  dot(ctx,x,y,18,brass,ink,2);
  dot(ctx,x,y,8,ink);
  line(ctx,[[x-3,y+3],[x+3,y-3]],"#ebbb68",2);
  return point(degrees,r-6);
}
