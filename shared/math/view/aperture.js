import { group } from "./draw.js";

// A copy can emerge under an existing row or a sliding lid. The support
// may be partly visible. Its notation is supplied only once the entire
// text box clears the edge, including the tilt of the moving piece.
// All coordinates refer to the current local drawing space.
export function aperture(ctx,[x,y,w,h],draw){
  if(![x,y,w,h].every(Number.isFinite)||w<=0||h<=0)throw RangeError("Sichtfenster prüfen");
  const fits=(cx,cy,width,height,angle=0)=>{
    if(![cx,cy,width,height,angle].every(Number.isFinite)||width<0||height<0)
      throw RangeError("Beschriftung prüfen");
    const c=Math.abs(Math.cos(angle)),s=Math.abs(Math.sin(angle));
    const dx=(c*width+s*height)/2,dy=(s*width+c*height)/2;
    return cx-dx>=x&&cx+dx<=x+w&&cy-dy>=y&&cy+dy<=y+h;
  };
  return group(ctx,{},()=>{
    ctx.beginPath();
    ctx.rect(x,y,w,h);
    ctx.clip();
    draw(fits);
  });
}
