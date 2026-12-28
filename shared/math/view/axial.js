import { orbit } from "./solid.js";
import { arrow, dot, label, line } from "./draw.js";
import { revolution } from "../models/revolution.js";
import { turned,clay } from "./turned.js";

// Physical radius, not diameter. Roll the two axes of the camera in its
// image plane. The eye and depth order are unchanged, silhouettes and
// the axis use exactly the same projection as the triangle mesh.
export function axial({length,scale,pitch=.26,roll=Math.PI/2,center=[380,195],focus=length/2}){
  const c=orbit({pitch,yaw:0,scale,target:[0,0,focus],center:[0,0]});
  const cos=Math.cos(roll),sin=Math.sin(roll);
  function project(q){
    const [u,v]=c.project(q);
    return [center[0]+u*cos-v*sin,center[1]+u*sin+v*cos];
  }
  const at=(z,r=0,a=Math.PI)=>project([r*Math.cos(a),r*Math.sin(a),z]);
  const ring=(z,r,start=0,end=2*Math.PI)=>Array.from({length:97},(_,i)=>at(z,r,start+(end-start)*i/96));
  const trace=(body,a=Math.PI)=>Array.from({length:121},(_,i)=>project(body.point(body.level(i/120),a)));
  return {...c,project,at,ring,trace,length,scale,roll};
}

export function axisThrough(ctx,p,c,{before=.46,after=.79,origin=true,offset=[0,-23],ink=p.ink,halo=p.paper}={}){
  const a=c.at(-before),b=c.at(c.length+after);
  line(ctx,[a,b],halo,5.4,[9,7]);
  line(ctx,[a,b],ink,2.4,[9,7]);
  arrow(ctx,c.at(c.length+after*.56),b,ink,3.2,13);
  if(origin)dot(ctx,...c.at(0),4.6,ink,halo,1.8);
  label(ctx,"x",b[0]+offset[0],b[1]+offset[1],{size:27,color:ink,halo,haloWidth:6});
}

// Blocks occupy their full intervals. Their radius is sampled from an
// endpoint or an interior point. A zero bottom radius contributes no mesh.
export function diskStack(mesh,sum,{sweep=Math.PI*2,start=0,columns=60,paint,select=()=>true}={}){
  const mint=clay([103,225,199]),sea=clay([77,171,178]);
  for(const s of sum.slices){
    if(s.r===0||!select(s))continue;
    const body=revolution("cylinder",s.r,s.b-s.a);
    turned(mesh,body,{columns,rings:1,origin:[0,0,s.a],sweep,start,
      material:paint?.(s)??(s.i%2?mint:sea)});
  }
}
