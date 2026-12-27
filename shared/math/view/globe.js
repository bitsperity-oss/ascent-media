import { group,polygon,dot,line } from "./draw.js";
import { globeProjection } from "../models/globe-projection.js";

// Screen-space coordinates returned to callers use the same camera as
// the two rim arcs and the cap mask. No hand-fitted ellipse radii.
export function globeView(x,y,R,h,{unit=1,pitch=.3,yaw=0}={}){
  const view=globeProjection(R,h,pitch),s=Math.sin(pitch),c=Math.cos(pitch);
  const a=Math.cos(yaw),b=Math.sin(yaw);
  const pix=([u,v])=>[x+unit*u,y+unit*v];
  const project=([u,v,z])=>pix([u*a+v*b,(u*b-v*a)*s-z*c]);
  const level=(u,v)=>project([u,v,h]);
  const center=pix(view.center),origin=[x,y],radius=R*unit;
  const near=view.near.map(pix),far=view.far.map(pix),cap=view.cap.map(pix);
  function paintPlate(ctx,draw,{transmission=.31}={}){
    // Occluded parts are visible through glass, with lower contrast.
    if(!cap.length){draw();return;}
    for(const front of [true,false]){
      group(ctx,{opacity:front?1:transmission},()=>{
        ctx.beginPath();
        if(front)ctx.rect(-10000,-10000,20000,20000);
        ctx.moveTo(...cap[0]);
        for(let i=1;i<cap.length;i++)ctx.lineTo(...cap[i]);
        ctx.closePath();
        ctx.clip("evenodd");draw();
      });
    }
  }
  function rim(ctx,{ink="#ffee98",back=ink,weight=4.2,halo,fill,hidden=.65,dash=[7,6],r=6}={}){
    if(view.section.kind==="empty")return;
    if(view.section.kind==="tangent"){dot(ctx,...center,r,ink);return;}
    if(fill)polygon(ctx,[...near,...far],fill);
    group(ctx,{opacity:hidden},()=>line(ctx,far,back,weight*.79,dash));
    if(halo)line(ctx,near,halo,weight*3.1);
    line(ctx,near,ink,weight);
  }
  return {x,y,R,h,unit,radius,project,level,center,origin,near,far,cap,section:view.section,paintPlate,rim};
}
