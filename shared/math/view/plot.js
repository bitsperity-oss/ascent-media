import { clamp } from "../core/numbers.js";
import { ticks,pieces } from "../models/plane.js";
import { line, dot, label, arrow, polygon } from "./draw.js";

export function decimal(value, digits = 4) {
  return String(Number(value.toFixed(digits))).replace(".",",").replace("-", "−");
}
export function axes(ctx,grid,p,{dx=1,dy=1,xTitle="x",yTitle="y",size=15,noGrid=false,showZero=true}={}) {
  const {x,y,x0,x1,y0,y1} = grid;
  const X=x(clamp(0,x0,x1)),Y=y(clamp(0,y0,y1));
  const color=p.ink;
  const xticks=ticks(x0,x1,dx),yticks=ticks(y0,y1,dy);
  for(const a of xticks){
    if(!noGrid) line(ctx,[[x(a),y(y0)],[x(a),y(y1)]],p.grid,1);
    line(ctx,[[x(a),Y-3],[x(a),Y+3]],color,1.3);
    if(Math.abs(x(a)-X)>9) label(ctx,decimal(a),x(a),Y+size+2,{size,color});
  }
  for(const b of yticks){
    if(!noGrid) line(ctx,[[x(x0),y(b)],[x(x1),y(b)]],p.grid,1);
    line(ctx,[[X-3,y(b)],[X+3,y(b)]],color,1.3);
    if(Math.abs(y(b)-Y)>9) label(ctx,decimal(b),X-9,y(b),{size,color,align:"right"});
  }
  if(showZero && x0<=0 && x1>=0 && y0<=0 && y1>=0) label(ctx,"0",X-9,Y+size,{size,color,align:"right"});
  arrow(ctx,[x(x0)-3,Y],[x(x1)+10,Y],color,1.7);
  arrow(ctx,[X,y(y0)+3],[X,y(y1)-10],color,1.7);
  label(ctx,xTitle,x(x1)+6,Y-size,{size,color,align:"right"});
  label(ctx,yTitle,X+10,y(y1)-10,{size,color,align:"left"});
}
export function clipped(ctx,g,draw) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x(g.x0),g.y(g.y1),g.x(g.x1)-g.x(g.x0),g.y(g.y0)-g.y(g.y1));
  ctx.clip();
  try {draw();} finally {ctx.restore();}
}
export function curve(ctx,g,f,color,options={}) {
  clipped(ctx,g,()=>{
    for(const points of pieces(g,f,options)) line(ctx,points,color,options.width??3,options.dash);
  });
  for (const x of options.holes??[]) dot(ctx,...g.point(...x),4,options.paper??"#fff",color,2);
}
export function shade(ctx,g,f,from,to,color,base=x=>0){
  if(!(to>from)) return;
  const upper=pieces(g,f,{start:from,end:to});
  const lower=pieces(g,base,{start:from,end:to});
  if(upper.length!==1||lower.length!==1) throw new RangeError("Integral an Lücken aufteilen");
  clipped(ctx,g,()=>polygon(ctx,[...upper[0],...lower[0].reverse()],color));
}
export function numberLine(ctx,from,to,x,y,w,p,{step=1,size=18,offset=0}={}) {
  const locate=n=>x+(n-from)/(to-from)*w;
  arrow(ctx,[x-9,y],[x+w+12,y],p.ink,2.1);
  for(const n of ticks(from,to,step)){
    line(ctx,[[locate(n),y-6],[locate(n),y+7]],p.ink,1.8);
    label(ctx,decimal(n+offset),locate(n),y+size+6,{size,color:p.ink});
  }
  return locate;
}
