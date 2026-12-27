import { camera,dotProduct } from "./plane.js";

export const origin=[0,0,0];
export const basis=[[1,0,0],[0,1,0],[0,0,1]];
export const scale3=(v,k)=>v.map(x=>x*k);
export const add3=(a,b)=>a.map((x,i)=>x+b[i]);
export const delta3=(a,b)=>a.map((x,i)=>b[i]-x);
export const move3=(a,v,t=1)=>a.map((x,i)=>x+t*v[i]);
export const shadow3=(v,axis,height=0)=>v.map((x,i)=>i===axis?height:x);
export const unit3=v=>{
  const d=Math.hypot(...v);
  if(!d||!Number.isFinite(d))throw RangeError("Richtung ohne Länge");
  return scale3(v,1/d);
};
export const corners3=box=>Array.from({length:8},(_,k)=>box.map(([a,b],i)=>k&(1<<i)?b:a));

// Fit an orthographic camera to any bounded coordinate box. Projection
// includes foreshortening. Recover a 3D point only on a specified plane.
// A plane seen edge-on has no inverse and must not invent a depth.
export function spaceFrame({box=[[0,6],[0,6],[0,5]],view=[60,43,640,311],
  yaw=3*Math.PI/4,pitch=.5,unit,center,target,oblique=false}={}){
  if(box.length!==3||!box.every(([a,b])=>Number.isFinite(a)&&Number.isFinite(b)&&a<b)
    ||view.length!==4||!view.every(Number.isFinite)||view[2]<=0||view[3]<=0||![yaw,pitch].every(Number.isFinite))
    throw RangeError("Drei Intervalle und eine endliche Ansicht wählen");
  const eye=camera({center:[0,0],scale:1,yaw,pitch});
  const q=Math.SQRT1_2/2;
  const raw=oblique?([x,y,z])=>[y-q*x,q*x-z]:eye.project;
  const normal=oblique?unit3([1,q,q]):eye.normal;
  const corners=corners3(box).map(raw);
  const mid=target??box.map(([a,b])=>(a+b)/2),focus=raw(mid);
  const [l,t,w,h]=view,screen=center??[l+w/2,t+h/2];
  const extent=[0,1].map(i=>2*Math.max(...corners.map(p=>Math.abs(p[i]-focus[i]))));
  const size=unit??Math.min(w/extent[0],h/extent[1]);
  if(!Number.isFinite(size)||size<=0)throw RangeError("Maßstab prüfen");
  const project=v=>raw(v).map((x,i)=>screen[i]+(x-focus[i])*size);
  const depth=point=>dotProduct(normal,point);
  const directions=basis.map(e=>raw(e).map(x=>x*size));
  const coords=(position,axis,height=0)=>{
    if(!basis[axis])throw RangeError("Achse 0, 1 oder 2 wählen");
    const i=(axis+1)%3,j=(axis+2)%3;
    const [u,v]=directions[i],[s,r]=directions[j],det=u*r-v*s;
    if(Math.abs(det)<1e-8*size*size)return null;
    const offset=scale3(basis[axis],height),P=project(offset);
    const x=position[0]-P[0],y=position[1]-P[1];
    offset[i]=(r*x-s*y)/det;offset[j]=(u*y-v*x)/det;
    return offset;
  };
  return {box,view,unit:size,normal,project,depth,coords,directions,oblique};
}
