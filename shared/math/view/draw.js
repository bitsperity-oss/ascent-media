import { readRegion } from "./reading.js";
import { clamp } from "../core/numbers.js";
import { ellipse } from "./surface.js";

export function group(ctx,{x=0,y=0,angle=0,sx=1,sy=sx,opacity=1},draw) {
  if(opacity<=0) return;
  ctx.save();
  ctx.globalAlpha*=clamp(opacity);
  ctx.translate(x,y);
  ctx.rotate(angle);
  ctx.scale(sx,sy);
  try { draw(ctx); } finally {ctx.restore();}
}
export function line(ctx,points,color,width=2,dash=[]) {
  if(points.length<2) return;
  ctx.save();
  ctx.lineWidth=width; ctx.strokeStyle=color; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.setLineDash(dash); ctx.beginPath();
  points.forEach(([x,y],i)=>i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
  ctx.stroke();
  ctx.restore();
}
export function polygon(ctx,points,fill,edge,width=1.5) {
  if(!points.length) return;
  ctx.beginPath();
  for(const [x,y] of points) ctx.lineTo(x,y);
  ctx.closePath();
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke();}
}
export function box(ctx,x,y,w,h,fill,r=0,edge) {
  ctx.beginPath(); ctx.roundRect(x,y,w,h,r);
  if(fill){ctx.fillStyle=fill;ctx.fill();}
  if(edge){ctx.strokeStyle=edge;ctx.lineWidth=1.5;ctx.stroke();}
}
export function dot(ctx,x,y,r,color,outline,width=1.5) {
  if(r<=0) return;
  ellipse(ctx,x,y,r);
  if(color){ctx.fillStyle=color;ctx.fill();}
  if(outline){ctx.lineWidth=width;ctx.strokeStyle=outline;ctx.stroke();}
}
export function label(ctx,text,x,y,options={}) {
  const {color="#163e35",size=20,align="center",weight=500,face="Plex",max=Infinity}=options;
  ctx.save();
  ctx.fillStyle=color;
  ctx.textAlign=align;
  ctx.textBaseline="middle";
  const family = face==="Fraunces" ? "Fraunces,Georgia,serif" : face+",system-ui,sans-serif";
  ctx.font=weight+" "+size+"px "+family;
  const w=ctx.measureText(text).width;
  const px=w>max?Math.max(1,size*max/w):size;
  if(w>max)ctx.font=weight+" "+px+"px "+family;
  if(options.read&&w>0){
    const span=w*px/size;
    const left=align==="center"?x-span/2:align==="right"||align==="end"?x-span:x;
    readRegion(ctx,left,y-px*.65,span,px*1.3,px);
  }
  if(options.halo){
    ctx.strokeStyle=options.halo;
    ctx.lineJoin="round";
    ctx.lineWidth=options.haloWidth??5;
    ctx.strokeText(text,x,y);
  }
  ctx.fillText(text,x,y);
  ctx.restore();
}
export function arrow(ctx,a,b,color,width=2.2,head=9,dash=[]) {
  const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
  if(length<0.5) return;
  const size=Math.min(head,length*0.55), x=dx/length*size, y=dy/length*size;
  const base=[b[0]-x,b[1]-y];
  line(ctx,[a,base],color,width,dash);
  polygon(ctx,[b,[base[0]-y*0.5,base[1]+x*0.5],[base[0]+y*0.5,base[1]-x*0.5]],color);
}
// Reveal a polyline by geometric distance, irrespective of how densely it was sampled.
export function trace(points,fraction) {
  if(fraction<=0 || !points.length) return [];
  if(fraction>=1) return points;
  const lengths=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]));
  let left=lengths.reduce((sum,n)=>sum+n,0)*fraction;
  const shown=[points[0]];
  for(let i=0;i<lengths.length;i++){
    const len=lengths[i];
    if(left<len){
      const [x,y]=points[i], [u,v]=points[i+1];
      shown.push([x+(u-x)*left/len,y+(v-y)*left/len]);
      break;
    }
    shown.push(points[i+1]);
    left-=len;
  }
  return shown;
}
export function brace(ctx,x1,x2,y,h,color,width=2) {
  const m=(x1+x2)/2;
  ctx.save();
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.beginPath();
  ctx.moveTo(x1,y);
  ctx.bezierCurveTo(x1,y+h,m-6,y,m,y+h);
  ctx.bezierCurveTo(m+6,y,x2,y+h,x2,y);
  ctx.stroke();
  ctx.restore();
}
