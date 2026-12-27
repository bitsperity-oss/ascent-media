import { paperFold } from "./fold.js";
import { group,dot,line } from "./draw.js";
import { glow } from "../material/fireflies.js";

// A rigid sheet on the diagonal of a square coordinate window.
// The marked point is projected by the very same fold as the curve.
export function reflectGraph(ctx,p,g,path,point,{phase=1,axis=true,faint=.55,ink=p.other,halo=true}={}){
  if(g.x0!==g.y0||g.x1!==g.y1||Math.abs(g.sx-g.sy)>1e-8)
    throw Error("Zum Spiegeln gleiche Skalen und Ausschnitte verwenden");
  const a=g.point(g.x0,g.x0),b=g.point(g.x1,g.x1);
  if(axis)line(ctx,[a,b],p.ink,2.4,[9,8]);
  const xy=g.point(...point);
  group(ctx,{opacity:faint},()=>{
    line(ctx,path,p.mark,4.4);
    dot(ctx,...xy,7,p.glow,p.ink,2);
  });
  const project=paperFold(ctx,a,b,phase,()=>{
    line(ctx,path,ink,4.6);
  },{lift:[.035,-.19]});
  const image=project(xy);
  if(halo)glow(ctx,...image,28,ink);
  dot(ctx,...image,7,ink,p.ink,2.3);
  return image;
}
