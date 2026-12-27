import { landscape } from "../material/valley.js";
import { lilyPond } from "../material/jetty.js";
import { spaceFrame } from "../models/space-frame.js";
import { group } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// North is +y. An orthographic turn around the x axis carries the
// horizontal plane with it. Water and axes use the very same projection.
export function airspace({target=[0,0,3.3],unit=42,center=[380,204],seed=123}={}){
  const sky=landscape(),water=lilyPond(seed);
  return (ctx,pitch,time)=>{
    const c=spaceFrame({target,unit,center,pitch,yaw:0});
    const [x,y]=c.project([0,0,0]),sy=Math.sin(pitch);
    const top=y-213*sy;
    sky(ctx,760,400,"dawn",seed);
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,top,0,400),"#4c8078","#183f4e");
    ctx.fillRect(0,top,760,400-top);
    if(sy>.001)group(ctx,{x:x-387.6,y:top,sx:1.02,sy:sy*1.065},()=>{
      water(ctx,time);
    });
    return c;
  };
}
