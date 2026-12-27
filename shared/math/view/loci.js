import { group,dot } from "./draw.js";
import { arc } from "./geometry.js";
import { rightMark } from "./angles.js";
import { foot,minus } from "../models/geometry.js";
import { measure,straight } from "./construction.js";
import { bisector } from "../models/loci.js";
import { distance } from "../models/plane.js";

// A length to a line is always drawn on the normal. The mark is chosen
// on the longer of the two remaining pieces so it never reverses by accident.
export function normal(ctx,p,q,a,b,{ink=p.mark,t=1,n=1,text,size=16}={}){
  const f=foot(q,a,b);
  if(distance(f,q)<1e-8)return f;
  measure(ctx,p,q,f,text,{t,n,ink});
  group(ctx,{opacity:t},()=>{
    rightMark(ctx,p,q,f,distance(f,a)>distance(f,b)?a:b,{ink,size});
    dot(ctx,...f,4.7,ink);
  });
  return f;
}
export function midline(ctx,p,a,b,{t=1,ink=p.other,marks=true}={}){
  const [u,v]=bisector(a,b);
  straight(ctx,u,v,ink,{length:750,t});
  if(marks)group(ctx,{opacity:t},()=>{
    rightMark(ctx,p,a,u,minus(u,minus(v,u)),{ink,size:15});
    dot(ctx,...u,4,ink);
  });
  return u;
}
export function spokes(ctx,p,center,vertices,{t=1,ink=p.mark,disk=0}={}){
  vertices.forEach((v,i)=>measure(ctx,p,center,v,"",{t:typeof t==="function"?t(i):t,n:1,ink}));
  dot(ctx,...center,6,ink);
  if(disk>0){
    const v=minus(vertices[0],center),a=Math.atan2(v[1],v[0]);
    arc(ctx,center,distance(center,vertices[0]),a,a+disk*Math.PI*2,ink,3);
  }
}
