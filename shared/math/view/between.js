import { pieces } from "../models/plane.js";
import { group,line,polygon,box } from "./draw.js";
import { clipped,curve } from "./plot.js";

// Each component owns its clip, from a to b on f and back along g.
// Pattern, angle and exact boundaries remain visible without color.
export function patchBetween(ctx,g,f,h,{a,b},paint){
  if(!(b>a))return;
  const path=fn=>pieces(g,fn,{start:a,end:b});
  const first=path(f),last=path(h);
  if(first.length!==1||last.length!==1)throw RangeError("Lücke im Flächenstück");
  group(ctx,{},()=>{
    polygon(ctx,[...first[0],...last[0].reverse()]);ctx.clip();
    paint(g.x(a),g.x(b));
  });
}
export function hatching(ctx,[a,b,y,z],color,{pitch=15,angle=.59,width=2}={}){
  if(!(pitch>0&&Number.isFinite(pitch)&&Number.isFinite(angle)))throw RangeError("Schraffur prüfen");
  const shift=Math.tan(angle)*(z-y);
  if(!Number.isFinite(shift)||Math.abs(shift)>1e4||(b-a+Math.abs(shift))/pitch>5000)
    throw RangeError("Schraffur zu dicht");
  for(let x=a-Math.max(0,shift);x<=b-Math.min(0,shift);x+=pitch)
    line(ctx,[[x,y],[x+shift,z]],color,width);
}
export function betweenPlot(ctx,p,g,f,h,parts,{select=()=>true,mark=true,opacity=.19,hatch=true,
  first=p.mark,second=p.other,width=4}={}){
  clipped(ctx,g,()=>{
    const y=g.y(g.y1),z=g.y(g.y0);
    for(const v of parts){
      if(!v.top||!select(v))continue;
      patchBetween(ctx,g,f,h,v,(a,b)=>{
        const ink=v.top===1?first:second;
        group(ctx,{opacity},()=>box(ctx,a,y,b-a,z-y,ink));
        if(hatch)group(ctx,{opacity:.58},()=>hatching(ctx,[a,b,y,z],ink,{angle:v.top*.64}));
      });
    }
    if(mark)for(const v of parts.slice(1))line(ctx,[[g.x(v.a),y],[g.x(v.a),z]],p.ink,1.9,[6,6]);
  });
  curve(ctx,g,f,first,{width});
  curve(ctx,g,h,second,{width,dash:[10,6]});
}
