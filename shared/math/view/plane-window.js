import { planeWindow,paneOrder } from "../models/plane-window.js";
import { polygon,line,group,dot } from "./draw.js";
import { gradient } from "./surface.js";

// All surface shading is sampled in one screen coordinate system,
// including when a pane has been cut into several depth-ordered pieces.
export function glassPlanes(ctx,c,items,{shine=false,edges=true}={}){
  const planes=items.filter(a=>a.opacity!==0).map(item=>({...item,...planeWindow(item.row,item.box??c.box)}));
  for(const pane of paneOrder(planes.filter(r=>r.points.length>=3),c.normal)){
    const {points,ink,opacity=1,alpha=.27}=pane;
    group(ctx,{opacity:opacity*alpha},()=>{
      const path=points.map(c.project);
      const paint=shine?gradient(ctx.createLinearGradient(235,12,513,366),ink,ink+"82",ink,"#ffffff",ink):ink;
      polygon(ctx,path,paint);
    });
  }
  if(edges)for(const {points,ink,stroke=2.2,opacity=1,dash=[]} of planes){
    if(!points.length)continue;
    const path=points.map(c.project);
    group(ctx,{opacity},()=>{
      if(path.length===1)dot(ctx,...path[0],stroke,ink);
      else line(ctx,path.length===2?path:[...path,path[0]],ink,stroke,dash);
    });
  }
  return planes;
}
