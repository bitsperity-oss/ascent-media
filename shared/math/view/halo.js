import { group } from "./draw.js";

// Mask only the strokes immediately under a short point or length name.
// Long captions belong outside the construction.
export function haloLabel(ctx,p,text,x,y,{size=24,color=p.ink,weight=600,width=5,halo=p.paper}={}){
  group(ctx,{},()=>{
    ctx.font=weight+" "+size+"px Plex,system-ui,sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.lineJoin="round";ctx.lineWidth=width;ctx.strokeStyle=halo;
    ctx.strokeText(text,x,y);
    ctx.fillStyle=color;ctx.fillText(text,x,y);
  });
}
