import { chart } from "./chart.js";
import { clipped,curve } from "./plot.js";
import { line,box,dot,group } from "./draw.js";
import { haloLabel } from "./halo.js";
import { plane } from "../models/plane.js";

// Keep the zero level visible in the interior, even if x = 0 is
// outside the window. Out-of-domain points must never join two arcs.
export function zeroWindow(f,xRange,yRange,{view=[75,53,598,274],exclude=[],axes={}}={}){
  const g=plane(xRange,yRange,view);
  if(g.y0>=0||g.y1<=0)throw RangeError("Nulllinie im Inneren nötig.");
  const value=x=>exclude.includes(x)?NaN:f(x);
  function paint(ctx,p,{span,start=g.x0,end=g.x1,ink=p.other,draw=true}={}){
    if(span){
      const [a,b]=span;
      clipped(ctx,g,()=>{
        if(b>a)box(ctx,g.x(a),g.y(g.y1),g.sx*(b-a),g.sy*(g.y1-g.y0),p.other+"26");
        for(const z of span)line(ctx,[g.point(z,g.y0),g.point(z,g.y1)],p.ink,2.1,[7,6]);
      });
    }
    chart(ctx,p,g,{xTitle:"x",yTitle:"f(x)",size:22,...axes});
    line(ctx,[g.point(g.x0,0),g.point(g.x1,0)],p.ink,2.9);
    if(draw&&end>start)curve(ctx,g,value,ink,{width:4.7,start,end,exclude});
  }
  function mark(ctx,p,x,{name="",offset=[0,-26],drop=1,ink=p.mark,r=7.6,ring=false,alpha=1}={}){
    const y=value(x);
    if(!Number.isFinite(y)||x<g.x0||x>g.x1||y<g.y0||y>g.y1)return null;
    const [u,v]=g.point(x,y);
    group(ctx,{opacity:alpha},()=>{
      if(drop)line(ctx,[[u,g.y(0)],[u,g.y(y*drop)]],ink,2.6,[6,6]);
      if(ring)dot(ctx,u,v,r+7,null,ink,2);
      dot(ctx,u,v,r,ink,p.paper,2.3);
      if(name)haloLabel(ctx,p,name,u+offset[0],v+offset[1],{color:ink,size:25});
    });
    return {x,y,u,v};
  }
  return {g,value,paint,mark};
}
