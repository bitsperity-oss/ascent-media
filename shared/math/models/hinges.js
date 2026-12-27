import { cross,dotProduct,interpolate } from "./plane.js";
import { clamp,ease } from "../core/numbers.js";
export const delta=(a,b)=>a.map((v,i)=>v-b[i]);
export const offset3=(a,b,t=1)=>a.map((v,i)=>v+t*b[i]);
export const norm3=a=>Math.hypot(...a);
export function normalized(a){
  const n=norm3(a);
  if(!Number.isFinite(n)||!n)throw new RangeError("Richtung prüfen");
  return a.map(x=>x/n);
}

// Each plate has a world-space frame that moves rigidly with its material.
// Its local polygon, measured in actual length units, never changes.
export function plate(name,origin,u,v,w,h,shape=[[0,0],[w,0],[w,h],[0,h]]){
  if(!(w>0&&h>0)||Math.abs(dotProduct(u,v))>1e-8)throw new RangeError("Rechtwinkliges Materialraster erwartet");
  u=normalized(u);v=normalized(v);
  const at=([x,y])=>offset3(offset3(origin,u,x),v,y);
  const vertices=shape.map(at);
  return {name,origin,u,v,w,h,at,shape,vertices,normal:cross(u,v)};
}
export function faceArea(points){
  const a=points[0];
  return points.slice(2).reduce((s,c,i)=>s+norm3(cross(delta(points[i+1],a),delta(c,a)))/2,0);
}
export function house(net,{width=3,length=4,height=2.1,rise=1.15}={}){
  if(![width,length,height,rise].every(v=>v>0&&Number.isFinite(v)))throw new RangeError("Hausmaße prüfen");
  const x=width/2,y=length/2,slope=Math.hypot(rise,x);
  const turn=ease(clamp(net/.7))*Math.PI/2;
  const tip=turn+ease(clamp((net-.7)/.3))*Math.atan2(x,rise);
  const floor=plate("floor",[-x,-y,0],[1,0,0],[0,1,0],width,length);
  const panels=[floor];
  for(const sign of [-1,1]){
    const axis=t=>[sign*Math.cos(t),0,Math.sin(t)];
    const wall=plate("wall"+sign,[x*sign,-y,0],[0,1,0],axis(turn),length,height);
    const roof=plate("roof"+sign,wall.at([0,height]),[0,1,0],axis(tip),length,slope);
    const end=plate("gable"+sign,[-x,y*sign,0],[1,0,0],[0,sign*Math.cos(turn),Math.sin(turn)],width,height+rise,
      [[0,0],[width,0],[width,height],[x,height+rise],[0,height]]);
    panels.push(wall,roof,end);
  }
  return panels;
}

// Split complete polygons on the supporting plane of a face. In particular
// an upright side can pass the centre of a longer side while a net unfolds.
// Sorting only the centres would put part of a near face behind a far one.
export function painterOrder(plates,eye){
  const out=[],eps=1e-8;
  function split(list){
    if(!list.length)return;
    const {plate:plane}=list[0];
    const sign=dotProduct(eye,plane.normal)<0?-1:1;
    const near=[],far=[],on=[];
    for(const entry of list){
      const {vertices}=entry;
      const d=vertices.map(q=>sign*dotProduct(plane.normal,delta(q,plane.origin)));
      const plus=d.some(v=>v>eps),minus=d.some(v=>v< -eps);
      if(!plus||!minus){
        (plus?near:minus?far:on).push(entry);
        continue;
      }
      const left=[],right=[];
      for(let i=0;i<vertices.length;i++){
        const j=(i+1)%vertices.length;
        if(d[i]>=-eps)left.push(vertices[i]);
        if(d[i]<=eps)right.push(vertices[i]);
        if((d[i]>eps&&d[j]< -eps)||(d[i]< -eps&&d[j]>eps)){
          const q=interpolate(vertices[i],vertices[j],d[i]/(d[i]-d[j]));
          left.push(q);right.push(q);
        }
      }
      near.push({...entry,vertices:left});far.push({...entry,vertices:right});
    }
    split(far);out.push(...on);split(near);
  }
  split(plates.map(plate=>({plate,vertices:plate.vertices})));
  return out;
}
