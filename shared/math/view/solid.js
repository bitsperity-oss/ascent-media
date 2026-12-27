import { camera,interpolate } from "../models/plane.js";
import { arrow,label,line,polygon } from "./draw.js";

// Center any world point under a given screen point. This allows a continuous
// dolly from a whole array to a single tile without changing the model scale.
export function orbit({target=[0,0,0],center=[380,200],...options}){
  const c=camera({...options,center:[0,0]});
  const base=c.project(target);
  return {...c,project:point=>c.project(point).map((v,i)=>v-base[i]+center[i])};
}
export function brick(ctx,c,corner,dimensions,{colors=["#347f88","#63a6a4","#b5e5cf"],edge="#114848",width=1.6}={}){
  const point=bits=>c.project(corner.map((v,i)=>v+dimensions[i]*bits[i]));
  for(let i=0;i<3;i++){
    if(Math.abs(c.normal[i])<1e-10)continue;
    const face=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>{
      const bits=[0,0,0];
      bits[i]=Number(c.normal[i]>0);
      bits[(i+1)%3]=u;bits[(i+2)%3]=v;
      return point(bits);
    });
    polygon(ctx,face,colors[i],edge,width);
  }
  return point;
}
export function bricks(ctx,c,list){
  const layers=list.map(tile=>({tile,depth:c.depth(tile.at.map((v,i)=>v+tile.size[i]/2))}));
  for(const {tile} of layers.sort((a,b)=>a.depth-b.depth)){
    brick(ctx,c,tile.at,tile.size,tile);
  }
}
export function dimension(ctx,p,a,b,text,{dx=0,dy=25,tx=0,ty=20,ink=p.ink,size=24}={}){
  const A=[a[0]+dx,a[1]+dy],B=[b[0]+dx,b[1]+dy];
  const mid=interpolate(A,B,.5);
  line(ctx,[a,A],ink,1.3,[4,4]);line(ctx,[b,B],ink,1.3,[4,4]);
  arrow(ctx,mid,A,ink,1.8);arrow(ctx,mid,B,ink,1.8);
  label(ctx,text,mid[0]+tx,mid[1]+ty,{color:ink,size});
}
