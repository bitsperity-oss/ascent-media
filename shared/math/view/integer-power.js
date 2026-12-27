import { line,trace,dot,group } from "./draw.js";
import { clipped } from "./plot.js";
import { paperFold } from "./fold.js";
import { generatedBy,apply } from "../models/square-symmetry.js";

export function powerPlot(ctx,p,g,f,{side=0,ink=p.mark,width=4.5,dash=[],progress=1}={}){
  clipped(ctx,g,()=>{
    for(const {sign,points} of f.branches(g)){
      if(side&&sign!==side)continue;
      line(ctx,trace(points.map(q=>g.point(...q)),progress),ink,width,dash);
    }
  });
}

// Move the positive half of the curve as a single piece, including the
// chosen point. Uniform scales prevent a half-turn from distorting angles.
export function oppositeBranch(ctx,p,g,f,x,phase){
  if(g.x0!==-g.x1||Math.abs(g.sx-g.sy)>1e-8||(!f.even&&g.y0!==-g.y1)||x<=0)
    throw Error("Gleiche Einheiten und gespiegeltes Fenster erwartet");
  const point=[x,f.value(x)],image=apply(generatedBy([f.even?"y":"half"])[1],point);
  const draw=(ink)=>{
    powerPlot(ctx,p,g,f,{ink,side:1});
    dot(ctx,...g.point(...point),8,p.glow,ink,3.8);
  };
  draw(p.mark);
  if(f.even){
    paperFold(ctx,g.point(0,g.y0),g.point(0,g.y1),phase,()=>draw(p.other),{lift:[-.055,-.15]});
  }else{
    group(ctx,{x:g.x(0),y:g.y(0),angle:-Math.PI*phase},()=>{
      ctx.translate(-g.x(0),-g.y(0));
      draw(p.other);
    });
  }
  return image;
}
