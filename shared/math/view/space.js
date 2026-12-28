import { basis,origin,scale3,shadow3,move3,unit3,delta3 } from "../models/space-frame.js";
import { ticks } from "../models/plane.js";
import { line,arrow,dot,label,polygon } from "./draw.js";
import { decimal } from "./plot.js";

// Coordinates supplied to these routines are always model coordinates.
// Even arrows and right angles use projections of 3D endpoints.
export function planeGrid(ctx,p,c,axis,{level=0,steps=[1,1,1],fill=p.grid,ink=p.grid,
  edge,frame=c.box,stroke=1.2}={}){
  const i=(axis+1)%3,j=(axis+2)%3,[a,b]=frame[i],[d,e]=frame[j];
  const q=(x,y)=>{
    const v=[0,0,0];v[i]=x;v[j]=y;v[axis]=level;
    return c.project(v);
  };
  if(fill||edge)polygon(ctx,[q(a,d),q(b,d),q(b,e),q(a,e)],fill,edge,stroke);
  if(!ink)return;
  for(const x of ticks(a,b,steps[i]))line(ctx,[q(x,d),q(x,e)],ink,stroke);
  for(const y of ticks(d,e,steps[j]))line(ctx,[q(a,y),q(b,y)],ink,stroke);
}
export function axes3(ctx,p,c,{steps=[1,1,1],inks=[p.ink,p.ink,p.ink],names=["x","y","z"],originName="O",
  size=24,labels=false,tickSize=17,numberEvery=1,axisWidth=2.6,heads=11,ends=27,shifts=[],offset=[-14,22],nameOffsets=[]}={}){
  const P=c.project(origin);
  for(let i=0;i<3;i++){
    const [a,b]=c.box[i],col=inks[i]??p.ink;
    const at=v=>c.project(scale3(basis[i],v));
    if(Math.hypot(...c.directions[i])<1e-5)continue;
    const [u,v]=unit3(c.directions[i]);
    const normal=shifts[i]??(i===2?[-1,0]:[u<0?v:-v,Math.abs(u)]);
    const to=move3(at(b),[u,v],heads*.92);
    arrow(ctx,at(a),to,col,axisWidth,heads);
    if(steps)for(const x of ticks(a,b,steps[i])){
      if(!x)continue;
      const A=at(x);
      line(ctx,[move3(A,normal,-4),move3(A,normal,4)],col,1.8);
      if(labels&&Math.abs(Math.round(x/steps[i]))%numberEvery===0)
        label(ctx,decimal(x),...move3(A,normal,tickSize*.96),{size:tickSize,color:col});
    }
    const end=move3(at(b),[u,v],ends);
    label(ctx,names[i],...(nameOffsets[i]?move3(end,nameOffsets[i]):end),{size,weight:600,color:col});
  }
  dot(ctx,...P,4,p.ink);
  if(originName)label(ctx,originName,...move3(P,offset),{size:size*.85,color:p.ink});
}
export function spot3(ctx,p,c,point,{name="",ink=p.mark,r=7.5,edge=p.paper,offset=[17,-20],size=25,halo=edge}={}){
  const q=c.project(point);
  dot(ctx,...q,r,ink,edge,2.1);
  if(name)label(ctx,name,...move3(q,offset),{size,color:ink,weight:600,halo});
}
export function vector3(ctx,p,c,a,b,{ink=p.mark,width=4.8,head=14,name="",offset=[0,-25],size=26,t=1,dash=[],halo=p.paper}={}){
  const from=c.project(a),to=c.project(move3(a,delta3(a,b),t));
  arrow(ctx,from,to,ink,width,head,dash);
  if(name)label(ctx,name,...move3(move3(from,delta3(from,to),.5),offset),{size,color:ink,weight:600,halo});
}
export function shadows3(ctx,p,c,v,{inks=[p.other,p.other,p.other],which=[0,1,2],dash=[5,6],r=5,width=1.9}={}){
  for(const i of which){
    const q=shadow3(v,i),z=c.project(q),ink=inks[i];
    line(ctx,[c.project(v),z],ink,width,dash);
    dot(ctx,...z,r,p.paper,ink,2.4);
  }
}
export function components3(ctx,p,c,a,v,{inks=[p.other,p.mark,p.ink],order=[0,1,2],progress=[1,1,1],
  width=4,head=12,dash=[]}={}){
  let q=a;
  for(const i of order){
    const b=move3(q,basis[i],v[i]*progress[i]);
    if(v[i])vector3(ctx,p,c,q,b,{ink:inks[i],width,head,dash});
    q=b;
  }
  return q;
}
