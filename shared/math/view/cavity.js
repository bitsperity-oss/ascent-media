import { hemisphereComparison } from "../models/cavity.js";
import { turned,clay } from "./turned.js";
import { orbit } from "./solid.js";
import { dot,line,label } from "./draw.js";

const bodies=hemisphereComparison(1);
export function carvedCylinder(mesh,z,{origin=[0,0,0],opening=Math.PI/2,
  exterior=clay([82,160,143]),interior=clay([185,105,64]),color=[250,197,92]}={}){
  const start=-Math.PI/2+opening/2,sweep=2*Math.PI-opening;
  const options={start,sweep,upper:false,lower:false,walls:false};
  turned(mesh,bodies.cylinder,{...options,origin,material:exterior,lower:true,high:z,rings:1});
  // Reverse the cone so its apex sits on the floor, then turn the
  // surface normals inwards, toward the empty cavity.
  const shift=([x,y,h])=>[x+origin[0],y+origin[1],h+origin[2]];
  const flipped={...mesh,vertex:([x,y,h],rgb)=>mesh.vertex(shift([x,y,1-h]),rgb)};
  turned(flipped,bodies.cone,{...options,low:1-z,rings:1,
    material:(q,[x,y,h],part,eye)=>interior(q,[-x,-y,h],part,eye)});
  const point=(a,r,h,ink=color)=>mesh.vertex(shift([Math.cos(a)*r,Math.sin(a)*r,h]),ink);
  for(let i=0;i<80;i++){
    const a=start+sweep*i/80,b=start+sweep*(i+1)/80;
    mesh.quad(point(a,1,z),point(b,1,z),point(b,z,z),point(a,z,z));
  }
  if(opening>0)for(const a of [start,start+sweep]){
    const ink=a===start?[102,172,140]:[51,127,116];
    mesh.quad(point(a,0,0,ink),point(a,1,0,ink),point(a,1,z,ink),point(a,z,z,ink));
  }
}
export function solids(ctx,p,render,z,{opening=0,pitch=.51,scale=133,cy=253,names=true}={}){
  const c=orbit({yaw:0,pitch,scale,center:[380,cy]});
  const red=clay([226,132,88]),top=[250,197,92];
  const d=186/scale;
  render(ctx,c,mesh=>{
    turned(mesh,bodies.half,{origin:[-d,0,0],high:z,
      material:(q,n,part,eye)=>part==="top"?top:red(q,n,part,eye)});
    carvedCylinder(mesh,z,{opening,origin:[d,0,0],color:top});
  });
  const a=c.project([-d,0,z]),b=c.project([d,0,z]);
  if(z<1){
    line(ctx,[[a[0]+scale*Math.sqrt(1-z*z),a[1]],[b[0]-scale,b[1]]],p.ink,1.8,[6,6]);
    dot(ctx,...a,4,p.ink);
  }
  if(names){
    label(ctx,"Halbkugel",194,355,{size:27,color:p.ink});
    label(ctx,"Zylinder ohne Kegel",566,355,{size:27,color:p.ink});
  }
  return {c,a,b};
}
