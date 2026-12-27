import { planeWindow } from "../models/plane-window.js";
import { lineWindow } from "../models/line-window.js";
import { spaceFrame } from "../models/space-frame.js";
import { float3 } from "../models/triple.js";
import { meetLine } from "../models/space-plane.js";
import { planeLine } from "../view/plane-line.js";
import { spot3,planeGrid } from "../view/space.js";
import { line,polygon,group } from "../view/draw.js";
import { landscape } from "../material/valley.js";
import { slate } from "../material/slate.js";

// Use the exact equations to decide crossing. The camera only decides
// which part of the survey line is occluded by this particular outcrop.
export function rockWall(E,box,world,{seed=350}={}){
  const sky=landscape(),stone=slate(seed),section=planeWindow(E.row.map(q=>q.number()),box);
  const target=box.map(([a,b])=>(a+b)/2),extent=Math.hypot(...box.map(([a,b])=>b-a));
  return (ctx,p,g,{yaw=2.68,pitch=.28,unit=51,center=[380,204],texture=1,
    point=true,progress=1,opacity=1,level=0,grid=true}={})=>{
    const c=spaceFrame({target,center,pitch,yaw,unit,box:world});
    const path=lineWindow(g,world),result=meetLine(E,g);
    group(ctx,{opacity:texture},()=>sky(ctx,760,400,"lake",seed));
    if(grid)planeGrid(ctx,p,c,2,{level,ink:"#fff7c43c",fill:"#0f33345d"});
    const outline=section.points.map(c.project);
    polygon(ctx,outline,p.other+"48",p.other,2);
    stone(ctx,c,section,target,extent,{opacity:texture});
    if(outline.length)line(ctx,[...outline,outline[0]],"#fdedc3",2);
    if(path)group(ctx,{opacity},()=>planeLine(ctx,c,path,section,{box,ink:"#ffcc61",halo:"#312024",width:5.7,
      to:path.from+progress*(path.to-path.from)}));
    if(point&&result.kind==="point"&&path&&result.t.number()>=path.from&&result.t.number()<=path.to)
      spot3(ctx,p,c,float3(result.point),{ink:"#cc5520",r:8.3,edge:"#fff6c9"});
    return {c,result,path};
  };
}
