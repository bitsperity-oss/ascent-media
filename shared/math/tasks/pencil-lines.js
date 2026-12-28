import { coordinates } from "./coordinates.js";
import { onLine } from "./on-line.js";
import { line } from "../view/draw.js";
import { clipped } from "../view/plot.js";

// Each second point defines a full candidate through a common anchor.
// Unit directions handle verticals, arbitrary rational points and both
// orientations. Exact incidence, never the displayed angle, is graded.
export function pencilLines({anchor,targets,grid,axes,step=1,alt,paper,background,foreground}){
  const [x,y]=anchor;
  const fields=targets.map(({id,name,coeffs,wrong})=>onLine(id,"Zweiter Punkt auf "+name,coeffs,
    {apart:anchor,grid,wrong}));
  const landmarks=[{at:anchor,name:"P",r:8,tone:"ink",fill:"glow",offset:[-25,-22]}];
  const widget=coordinates({grid,targets,axes,step,alt,paper,landmarks,underlay(frame,coords){
    background?.(frame,coords);
    const {ctx,p}=frame;
    const length=Math.hypot(grid.x1-grid.x0,grid.y1-grid.y0)*1.1;
    clipped(ctx,grid,()=>{
      for(const [i,q] of coords.entries()){
        if(!q||q[0]<grid.x0||q[0]>grid.x1||q[1]<grid.y0||q[1]>grid.y1)continue;
        const u=q[0]-x,v=q[1]-y,d=Math.hypot(u,v);
        if(!d)continue;
        const at=t=>grid.point(x+t*u/d,y+t*v/d);
        line(ctx,[at(-length),at(length)],i%2?p.mark:p.other,4.2,i%2?[9,5]:[]);
      }
    });
  },overlay:foreground});
  return {widget,fields};
}
