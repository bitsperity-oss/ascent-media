import { group,line,polygon } from "../view/draw.js";
import { layer,ellipse,gradient } from "../view/surface.js";
import { landscape } from "./valley.js";
import { wood } from "./wood.js";
import { frond } from "./botany.js";

// Still life at a window. The board and the two near sprays are independently
// cached, so a pan need only resample the vessels and the light.
export function bench(mode="autumn",seed=171,{foreground=true}={}){
  const sky=landscape();
  const back=layer(760,400,ctx=>{
    sky(ctx,760,400,mode,seed);
    group(ctx,{y:299},()=>wood(ctx,760,101,seed+7));
    line(ctx,[[0,300],[760,300]],"#ffe6b7",3.3);
    polygon(ctx,[[516,300],[720,300],[632,400],[274,400]],"#fff2ac41");
    line(ctx,[[0,368],[760,368]],"#4c31259e",3.7);
    line(ctx,[[0,371],[760,371]],"#ffe4ab",1.3);
  },1.8);
  const front=layer(760,400,ctx=>{
    for(const [x,y,a,l,s] of [[-19,412,-.94,224,1],[-29,404,-.28,172,9],[767,437,-2.62,238,8],[772,405,-1.92,191,25]])
      frond(ctx,x,y,l,a,s+seed);
  },1.45);
  return (ctx,stage)=>{
    ctx.drawImage(back,0,0,760,400);
    if(foreground)stage();
    ctx.drawImage(front,0,0,760,400);
    if(!foreground)stage();
  };
}
export function shadow(ctx,x,y,rx,ry){
  group(ctx,{x,y,sx:rx,sy:ry},()=>{
    ellipse(ctx,0,0,1);
    ctx.fillStyle=gradient(ctx.createRadialGradient(0,0,0,0,0,1),"#2a170ea6","#37180d87","#431b0600");
    ctx.fill();
  });
}
