import { group,dot,line } from "./draw.js";
import { paperFold } from "./fold.js";

// Fold the horizontal line and *all* its hits together. Seeing two
// points at a single abscissa makes non-injectivity visible.
export function testLine(ctx,p,g,height,inputs,{phase=0,ink=p.other,copy=false,r=7}={}){
  if(height<g.y0||height>g.y1||inputs.some(x=>x<g.x0||x>g.x1))
    throw RangeError("Testlinie und Punkte im Fenster halten");
  const hits=inputs.map(x=>g.point(x,height));
  const draw=()=>{
    line(ctx,[g.point(g.x0,height),g.point(g.x1,height)],ink,3,[10,7]);
    for(const q of hits)dot(ctx,...q,r,p.glow,ink,3.2);
  };
  if(!phase){draw();return hits;}
  if(g.x0!==g.y0||g.x1!==g.y1||Math.abs(g.sx-g.sy)>1e-8)
    throw RangeError("Gleiche Skalen zum Spiegeln verwenden");
  if(copy)group(ctx,{opacity:.43},draw);
  const project=paperFold(ctx,g.point(g.x0,g.x0),g.point(g.x1,g.y1),phase,draw,{lift:[.035,-.19]});
  return hits.map(project);
}
