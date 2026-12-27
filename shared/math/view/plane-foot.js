import { footOnPlane } from "../models/space-plane.js";
import { float3 } from "../models/triple.js";
import { unit3,move3,basis } from "../models/space-frame.js";
import { cross,dotProduct } from "../models/plane.js";
import { affineNet } from "./affine-net.js";
import { spot3 } from "./space.js";
import { line,group } from "./draw.js";
import { rightCorner3 } from "./angle-space.js";

// Fix the view at the actual foot. Both tangent directions have unit
// length in space. The equal ticks belong to the perpendicular, so a
// camera turn cannot shift them away from either half of the segment.
export function planeFoot(E,point,{along}={}){
  const solution=footOnPlane(point,E),P=float3(point),F=float3(solution.foot),R=float3(solution.image);
  const n=unit3(float3(E.n)),d=solution.signedDistance;
  const seed=basis.find(v=>Math.abs(dotProduct(v,n))<.8);
  const u=unit3(along??cross(seed,n)),v=cross(n,u);
  if(Math.abs(dotProduct(n,u))>1e-8)throw RangeError("Richtung muss parallel zur Ebene liegen");
  const pointAt=(a,b=0)=>move3(move3(F,u,a),v,b);
  const onNormal=t=>move3(F,n,t);
  function paint(ctx,p,c,{s=[-3,3],t=[-2,2],step=1,fill=p.grid,edge=p.other,mirror=0,
    drop=1,mark=.45,showCorner=true,names=["P","F","P′"],offsets=[[19,-15],[-25,12],[-21,18]],
    tip=true,width=4.2,r=6.9}={}){
    const patch=affineNet(ctx,p,c,F,u,v,{s,t,step,fill,edge});
    if(mirror&&d){
      const X=onNormal(-d*mirror);
      line(ctx,[F,X].map(c.project),p.other,width,[8,6]);
      if(mirror===1){
        spot3(ctx,p,c,R,{name:names[2],offset:offsets[2],ink:p.other,r});
        for(const z of [-d/2,d/2])line(ctx,[-1,1].map(k=>c.project(move3(onNormal(z),u,k*mark*.53))),p.ink,2.7);
      }
    }
    if(d&&drop)line(ctx,[P,onNormal(d*(1-drop))].map(c.project),p.mark,width);
    if(drop===1&&d&&showCorner)rightCorner3(ctx,p,c,P,F,pointAt(1),{mark,ink:p.ink});
    if(tip)spot3(ctx,p,c,P,{name:names[0],offset:offsets[0],ink:p.mark,r});
    if(drop)group(ctx,{opacity:drop},()=>spot3(ctx,p,c,F,{name:names[1],offset:offsets[1],ink:p.ink,r}));
    return patch;
  }
  return {P,F,R,n,u,v,d,pointAt,onNormal,paint,solution};
}
