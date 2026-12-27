import { spaceFrame,origin,scale3 } from "../models/space-frame.js";
import { glassPlanes } from "./plane-window.js";
import { angleSpace,rightCorner3 } from "./angle-space.js";
import { vector3 } from "./space.js";
import { group,line } from "./draw.js";

// Adapted coordinates. The intersection is the y axis, the two traces
// lie in the xz section. Tilting both trace directions by 90° in the
// same sense gives a consistent pair of normals, even for an obtuse fold.
export function dihedral(ctx,p,a,{turn=0,normals=1,arcs=[1,1],center=[361,200],
  unit=77,labels=["α","α"]}={}){
  const c=spaceFrame({target:origin,center,box:[[-2.63,2.63],[-1.42,1.42],[-2.13,2.13]],
    yaw:.52*(1-turn),pitch:.33*(1-turn),unit});
  const O=origin,u=[1,0,0],v=[Math.cos(a),0,Math.sin(a)],n=[0,0,1],m=[-v[2],0,v[0]];
  glassPlanes(ctx,c,[{row:[0,0,1,0],ink:p.other},{row:[...m,0],ink:p.mark}],{shine:true});
  if(turn<1)line(ctx,[[0,-1.42,0],[0,1.42,0]].map(c.project),p.ink,5);
  for(const [i,w] of [u,v].entries()){
    const color=i?p.mark:p.other;
    const r=Math.min(2.63/Math.abs(w[0]),2.13/Math.abs(w[2]));
    line(ctx,[-r,r].map(k=>c.project(scale3(w,k))),color,4);
    group(ctx,{opacity:normals},()=>{
      const N=scale3(i?m:n,2);
      vector3(ctx,p,c,O,N,{ink:p.ink,width:3.9,head:14,dash:i?[6,6]:[]});
      rightCorner3(ctx,p,c,w,O,N,{mark:.28+.12*i,ink:color});
    });
  }
  for(const [i,[start,end]] of [[u,v],[n,m]].entries()){
    angleSpace(ctx,p,c,start,O,end,{r:i?1.36:.97,t:arcs[i],ink:i?p.ink:p.mark,text:labels[i],
      offset:.28,size:25,weight:3.2});
  }
}
