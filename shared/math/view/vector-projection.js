import { unit3,origin,move3,delta3 } from "../models/space-frame.js";
import { dotProduct } from "../models/plane.js";
import { line,group,dot,label,polygon } from "./draw.js";
import { vector3 } from "./space.js";
import { rightCorner3,angleSpace } from "./angle-space.js";

// Return the screen-independent foot and signed length for the moving
// diagram. For evidence use projectOnto on the original exact inputs.
export function vectorProjection(ctx,p,c,u,v,{O=origin,axis=[-4.9,5],drop=1,show=1,angle=0,
  ink=p.mark,target=p.other,fill=.22,r=.9,angleText="α",names=["u","v"],mark=.27,
  uOffset=[-7,-23],vOffset=[17,22]}={}){
  const e=unit3(v),length=dotProduct(u,e);
  const A=move3(O,u),B=move3(O,v),foot=move3(O,e,length);
  const height=Math.hypot(...delta3(foot,A));
  const P=c.project(O),Q=c.project(A),F=c.project(foot);
  if(axis)line(ctx,axis.map(t=>c.project(move3(O,e,t))),p.ink,1.9,[7,6]);
  if(fill)group(ctx,{opacity:fill*drop},()=>polygon(ctx,[P,F,Q],p.glow));
  vector3(ctx,p,c,O,B,{ink:target,width:4.7});
  if(angle&&Math.hypot(...u)>1e-10)
    angleSpace(ctx,p,c,B,O,A,{r,t:angle,ink:target,text:angleText,towards:Math.abs(e[2])<.9?[0,0,1]:[0,1,0]});
  vector3(ctx,p,c,O,A,{ink,width:5.5});
  if(drop){
    line(ctx,[Q,c.project(move3(A,delta3(A,foot),drop))],p.ink,2.4,[6,6]);
    if(drop===1&&height>.05){
      const size=Math.min(height*.52,mark);
      rightCorner3(ctx,p,c,A,foot,move3(foot,e,length>0?-1:1),{mark:size});
    }
  }
  if(show){
    const R=c.project(move3(O,e,length*show));
    line(ctx,[P,R],p.ink,10);
    line(ctx,[P,R],p.glow,5.1,[7,5]);
    dot(ctx,...R,7,p.glow,p.ink,2.4);
  }
  dot(ctx,...P,5.8,p.ink,p.paper,2);
  if(names[0])label(ctx,names[0],...move3(Q,uOffset),{size:25,color:ink,weight:600});
  if(names[1])label(ctx,names[1],...move3(c.project(B),vOffset),{size:25,color:target,weight:600});
  return {foot,signedLength:length,height};
}
