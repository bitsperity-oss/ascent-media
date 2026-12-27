import { group } from "./draw.js";

// Render world layers around a moving focus. The same projection and
// inverse let a diagram or accessible handle follow a camera flight.
export function lens([x,y],zoom,[cx,cy]=[380,200]){
  if(!(zoom>0&&Number.isFinite(zoom)))throw new RangeError("Positive Vergrößerung erwartet");
  const dx=cx-zoom*x,dy=cy-zoom*y;
  return {zoom,
    project:([a,b])=>[a*zoom+dx,b*zoom+dy],
    invert:([a,b])=>[(a-dx)/zoom,(b-dy)/zoom],
    draw:(ctx,render)=>group(ctx,{x:dx,y:dy,sx:zoom},render)};
}
