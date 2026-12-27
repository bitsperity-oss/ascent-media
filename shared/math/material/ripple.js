import { ellipse,gradient } from "../view/surface.js";
import { group,dot } from "../view/draw.js";
import { clamp } from "../core/numbers.js";

// Draw in the coordinate system of the instantaneous water surface.
export function rings(ctx,x,y,r,t,{aspect=.26,color="#fffadd",duration=3}={}){
  for(let i=0;i<4;i++){
    const u=clamp((t-.42*i)/duration);
    if(u<=0||u>=1)continue;
    group(ctx,{opacity:Math.sin(Math.PI*u)**.65},()=>{
      ellipse(ctx,x,y,r*u,r*u*aspect);
      ctx.lineWidth=2.3;ctx.strokeStyle=color;ctx.stroke();
      ellipse(ctx,x,y+1.6,r*u,r*u*aspect);
      ctx.lineWidth=1.2;ctx.strokeStyle="#17414388";ctx.stroke();
    });
  }
}
export function drop(ctx,x,y,r,{sky,stretch=1}={}){
  group(ctx,{x,y,sx:r/60,sy:stretch*r/60},()=>{
    ctx.beginPath();
    ctx.moveTo(0,-95);
    ctx.bezierCurveTo(-14,-49,-56,-35,-56,4);
    ctx.bezierCurveTo(-57,79,56,79,56,4);
    ctx.bezierCurveTo(56,-35,15,-52,0,-95);
    ctx.clip();
    if(sky)group(ctx,{angle:Math.PI},()=>group(ctx,{x:-90,y:-59},()=>sky(ctx,180,167,"dawn")));
    ctx.fillStyle=gradient(ctx.createRadialGradient(-15,-18,8,2,2,62),"#c3efee1c","#62b4b988","#fff2bda6","#194348");
    ctx.fillRect(-75,-96,150,160);
    dot(ctx,-30,-16,10,"#fffde5ed");
    dot(ctx,-20,-34,3,"#fffde5eb");
    ctx.beginPath();ctx.arc(4,6,40,.38,1.52);
    ctx.lineWidth=4;ctx.strokeStyle="#fffbeebb";ctx.stroke();
  });
}
