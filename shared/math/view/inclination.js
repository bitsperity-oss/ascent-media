import { unit3,move3,basis } from "../models/space-frame.js";
import { orientedView } from "../models/oriented-view.js";
import { cross,dotProduct } from "../models/plane.js";
import { float3 } from "../models/triple.js";
import { linePlaneAngle } from "../models/space-angles.js";
import { affineNet } from "./affine-net.js";
import { line,dot,label,arrow } from "./draw.js";
import { angleSpace,rightCorner3 } from "./angle-space.js";

// Plane coordinates u,v and oriented normal n. A camera with yaw and
// pitch both zero sees the orthogonal section through ray and normal.
export function inclination(g,E,S){
  const q=linePlaneAngle(g,E),A=float3(S),n=unit3(float3(q.orientedNormal));
  const u=q.normal?unit3(cross(basis.find(e=>Math.abs(dotProduct(e,n))<.8),n)):unit3(float3(q.along));
  const v=cross(n,u),ray=unit3(float3(g.u));
  const anglePoint=(r,a)=>move3(move3(A,u,r*Math.cos(a)),n,r*Math.sin(a));
  const view=(options={})=>orientedView(A,{u,v,n},{center:[226,285],yaw:0,pitch:0,unit:83,...options});
  function paint(ctx,p,c,{r=3.12,height=2.8,behind=.92,marks=true,drop=0,
    alpha=q.angle,beta=q.complement,showA=1,showB=1,text=["α","β"],radii=[1.49,1.14],
    offset=.36,net=true,ink=p.ink,weights=[4,4],plate=3.92}={}){
    const U=move3(A,u,r),N=move3(A,n,height),B=move3(A,ray,r),foot=move3(A,u,r*Math.cos(q.angle));
    const at=c.project(A);
    if(net)affineNet(ctx,p,c,A,u,v,{s:[-1.6,plate],t:[-1.03,1.03],step:.5,edge:p.grid,fill:p.grid});
    line(ctx,[move3(A,u,-1.45),move3(A,u,plate)].map(c.project),p.other,4.4);
    if(drop&&!q.normal&&!q.parallel){
      const X=move3(B,n,-drop*r*Math.sin(q.angle));
      line(ctx,[B,X].map(c.project),p.ink,2.4,[6,6]);
      if(drop===1)rightCorner3(ctx,p,c,B,foot,A,{mark:.19});
    }
    const a=anglePoint(1,alpha),b=anglePoint(1,Math.PI/2-beta);
    if(marks){
      if(showA)angleSpace(ctx,p,c,U,A,a,{t:showA,ink:p.mark,r:radii[0],offset,text:text[0],weight:weights[0]});
      if(showB)angleSpace(ctx,p,c,N,A,b,{t:showB,ink:p.other,r:radii[1],offset,text:text[1],weight:weights[1]});
    }
    arrow(ctx,at,c.project(N),p.ink,3.8,13,[7,6]);
    arrow(ctx,c.project(move3(A,ray,-behind)),c.project(B),ink,5.3,17);
    dot(ctx,...at,6.1,p.ink,p.paper,1.8);
    label(ctx,"n",...move3(c.project(N),[-24,0]),{color:p.ink,size:25,weight:600});
    label(ctx,"E",...move3(c.project(move3(A,u,plate)),[-6,25]),{color:p.other,size:25,weight:600,halo:p.paper});
    return {start:at,tip:c.project(B),marks:[c.project(anglePoint(radii[0],alpha)),c.project(anglePoint(radii[1],Math.PI/2-beta))]};
  }
  return {q,A,n,u,v,ray,anglePoint,view,paint};
}
