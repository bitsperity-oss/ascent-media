import { circleBounds } from "../models/circle-bounds.js";
import { group,dot,line,trace } from "./draw.js";
import { ellipse } from "./surface.js";

export function ringPaths(ctx,p,center,r,n,{start=-Math.PI/2,inner=1,outer=1,
    circle=1,circleInk=p.ink,innerInk=p.mark,outerInk=p.other,fill=null,
    width=4,pins=true,pinInk=p.paper,spokes=false}={}){
  const shape=circleBounds(n,r);
  const pts=shape.points(center,r,start);
  const loop=vs=>[...vs,vs[0]];
  if(fill&&inner===1&&outer===1){
    ctx.beginPath();
    for(const points of [pts.inner,pts.outer]){
      ctx.moveTo(...points[0]);for(const pt of points.slice(1))ctx.lineTo(...pt);
      ctx.closePath();
    }
    ctx.fillStyle=fill;ctx.fill("evenodd");
  }
  if(spokes)for(const pt of pts.inner)line(ctx,[center,pt],p.grid,1.8);
  if(circle>0){
    ctx.beginPath();ctx.arc(...center,r,start,start+circle*2*Math.PI);
    ctx.strokeStyle=circleInk;ctx.lineWidth=width*.75;ctx.stroke();
  }
  for(const [points,t,ink] of [[pts.outer,outer,outerInk],[pts.inner,inner,innerInk]]){
    if(t<=0)continue;
    line(ctx,trace(loop(points),t),ink,width);
    if(pins)for(const [i,pt] of points.entries())if(i/n<=t)
      dot(ctx,...pt,width*1.25,pinInk,ink,width*.64);
  }
  return pts;
}

// Resample the actual paths around a side midpoint through a fixed
// optical aperture. A line's width stays in screen pixels under zoom.
export function ringLoupe(ctx,p,at,size,r,n,zoom,options={}){
  group(ctx,{x:at[0],y:at[1]},()=>{
    dot(ctx,0,0,size,p.paper,p.ink,4);
    ellipse(ctx,0,0,size-3);ctx.clip();
    const half=Math.PI/n;
    const h=(Math.cos(half)+1/Math.cos(half))*r/2;
    ringPaths(ctx,p,[0,h*zoom],r*zoom,n,{...options,pins:false,start:-Math.PI/2-half,width:3.1});
  });
}
