import { surface } from "./surface.js";
import { palette } from "../material/editions.js";
import { motion } from "../core/motion.js";

// Use figure units independent of pixels and DPR. Fixed artwork is letterboxed with its own paper.
export function picture(canvas, frame) {
  function draw(ctx,w,h,time,ratio){
    const shot=frame(time);
    const {paint,paper="linen",t=0,reduced=false,model,width=760,height=400}=shot;
    const p=palette(paper);
    ctx.fillStyle=p.paper;
    ctx.fillRect(0,0,w,h);
    const scale=Math.min(w/width,h/height);
    ctx.translate((w-width*scale)/2,(h-height*scale)/2);
    ctx.scale(scale,scale);
    ctx.beginPath();
    ctx.rect(0,0,width,height);
    ctx.clip();
    ctx.lineJoin="round";
    ctx.lineCap="round";
    paint({ctx,w:width,h:height,p,m:motion(t,reduced),model,ratio:ratio*scale});
    return !!shot.playing;
  }
  return surface(canvas,draw);
}
