import { move3,unit3 } from "../models/space-frame.js";
import { group,label,line } from "./draw.js";
import { affineNet } from "./affine-net.js";
import { rightCorner3 } from "./angle-space.js";
import { vector3,spot3 } from "./space.js";

// A normal can be attached at any point in the plane. Keep right-angle
// marks in world space, even when the camera makes a corner look acute.
export function normalPatch(ctx,p,c,A,u,v,n,{net={},through=A,
  base=true,directions=1,normal=1,mark=.51,showMarks=true,opposite=0,
  names=["u","v","n"],offsets=[[10,-19],[-21,0],[24,4]],lineLength=0}={}){
  const grid=affineNet(ctx,p,c,A,u,v,{s:[-.12,1.08],t:[-.1,1.05],...net});
  const U=move3(through,u),V=move3(through,v),N=move3(through,n);
  if(lineLength)line(ctx,[-1,1].map(s=>c.project(move3(through,unit3(n),s*lineLength))),p.ink,2,[6,7]);
  const draw=(point,i,t,ink)=>{
    if(!t)return;
    vector3(ctx,p,c,through,point,{ink,width:5.7,head:15,t});
    if(t===1&&names[i])label(ctx,names[i],...move3(c.project(point),offsets[i]),{size:25,color:ink,weight:600,halo:p.paper});
  };
  if(directions){
    draw(U,0,directions,p.mark);
    draw(V,1,directions,p.other);
  }
  draw(N,2,normal,p.ink);
  if(opposite)vector3(ctx,p,c,through,move3(through,n,-1),{ink:p.ink,width:4,t:opposite,dash:[7,5]});
  if(normal===1&&showMarks)group(ctx,{opacity:directions},()=>{
    rightCorner3(ctx,p,c,U,through,N,{mark,ink:p.mark});
    rightCorner3(ctx,p,c,V,through,N,{mark,ink:p.other});
  });
  if(base)spot3(ctx,p,c,through,{ink:p.ink,r:6});
  return grid;
}
