import { ticks } from "../models/plane.js";
import { move3 } from "../models/space-frame.js";
import { polygon,line } from "./draw.js";
import { vector3,spot3 } from "./space.js";

// A patch in parameter space can pass outside the triangle formed by
// the three original pegs. Lines of constant s and t are projected from
// 3D, so their directions need not meet at right angles on the screen.
export function affineNet(ctx,p,c,A,u,v,{s=[0,1],t=[0,1],step=.25,ink=p.grid,
  fill=p.grid,edge=p.other,stroke=2,width=1.3}={}){
  const at=(a,b)=>move3(move3(A,u,a),v,b);
  const point=(a,b)=>c.project(at(a,b));
  const [l,r]=s,[d,h]=t;
  const path=[point(l,d),point(r,d),point(r,h),point(l,h)];
  polygon(ctx,path,fill,edge,stroke);
  if(step&&ink){
    for(const a of ticks(l,r,step))line(ctx,[point(a,d),point(a,h)],ink,width);
    for(const b of ticks(d,h,step))line(ctx,[point(l,b),point(r,b)],ink,width);
  }
  function walk(a,b,{reverse=false,tip=true,name="",offset,arrow=4.8,head=14}={}){
    const P=reverse?at(0,b):at(a,0),Q=at(a,b);
    vector3(ctx,p,c,A,P,{ink:reverse?p.other:p.mark,width:arrow,head});
    vector3(ctx,p,c,P,Q,{ink:reverse?p.mark:p.other,width:arrow,head});
    if(tip)spot3(ctx,p,c,Q,{name,offset,ink:p.ink});
    return Q;
  }
  return {at,point,path,walk};
}
