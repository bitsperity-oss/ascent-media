import { gradient,ellipse } from "./surface.js";
import { group,line } from "./draw.js";
import { clamp } from "../core/numbers.js";

// Orthographic elevation. At height h the cone's radius is exactly R*h/H.
// The meridian is fixed, even when the water moves. The ellipse adds depth only.
export function glass(ctx,{model,x,y,height,volume,color="#2b9ba0",edge="#245356",tick,flat=false}){
  const level=model.level(volume);
  const scale=height/model.height;
  const r=model.radius*scale, bottom=model.section(0)*scale, top=model.section(level)*scale;
  const fillHeight=level*scale;
  const aspect=flat ? 0 : 0.19;
  group(ctx,{x,y},()=>{
    function disc(radius,h,fill,stroke){
      if(flat||radius<0.01) return;
      ellipse(ctx,0,-h,radius,radius*aspect);
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      if(stroke){ctx.lineWidth=1.6;ctx.strokeStyle=stroke;ctx.stroke();}
    }
    function walls(low,high,h,fill){
      ctx.beginPath();
      ctx.moveTo(-low,0);
      if(!flat && low) ctx.ellipse(0,0,low,low*aspect,0,Math.PI,0,true);
      else ctx.lineTo(low,0);
      ctx.lineTo(high,-h);
      if(!flat) ctx.ellipse(0,-h,high,high*aspect,0,0,Math.PI,false);
      else ctx.lineTo(-high,-h);
      ctx.closePath();
      ctx.fillStyle=fill;
      ctx.fill();
    }
    disc(bottom,0,"#e8fafa48",edge);
    walls(bottom,r,height,gradient(ctx.createLinearGradient(-r,0,r,0),"#d6f1f29a","#fffefaad","#fffefa46","#b3d6d798"));
    if(fillHeight>0) {
      walls(bottom,top,fillHeight,gradient(ctx.createLinearGradient(-r,0,r,0),color+"d8",color+"87",color+"d9"));
      disc(top,fillHeight,"#91e5dfac",color);
      if(flat) line(ctx,[[-top,-fillHeight],[top,-fillHeight]],color,2);
    }
    for(const sign of [-1,1]) {
      line(ctx,[[sign*bottom,0],[sign*r,-height]],edge,2.4);
      line(ctx,[[sign*bottom*0.84,-0.05*height],[sign*r*0.84,-0.95*height]],"#ffffff85",r*0.057);
    }
    if(flat&&bottom) line(ctx,[[-bottom,0],[bottom,0]],edge,2);
    if(flat) line(ctx,[[-r,-height],[r,-height]],edge,2);
    disc(r,height,"#f8fffb33",edge);
    if(tick!==undefined) {
      const t=clamp(tick,0,model.height);
      const side=model.section(t)*scale;
      line(ctx,[[-side-7,-t*scale],[side+7,-t*scale]],edge,1.6,[5,4]);
    }
  });
}
