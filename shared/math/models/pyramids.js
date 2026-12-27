import { cross,dotProduct,interpolate } from "./plane.js";
import { delta,normalized,offset3,faceArea,plate } from "./hinges.js";

// Build a planar polygon's local material coordinates. The bounding
// rectangle only supplies the texture frame, never the area of the face.
export function face(name,vertices){
  const first=vertices[0],u=normalized(delta(vertices[1],first));
  const n=normalized(cross(u,delta(vertices[2],first))),v=cross(n,u);
  const local=vertices.map(q=>{
    const d=delta(q,first);
    if(Math.abs(dotProduct(d,n))>1e-8)throw RangeError("Alle Ecken müssen in einer Ebene liegen");
    return [dotProduct(d,u),dotProduct(d,v)];
  });
  const lo=[0,1].map(i=>Math.min(...local.map(q=>q[i]))),hi=[0,1].map(i=>Math.max(...local.map(q=>q[i])));
  return plate(name,offset3(offset3(first,u,lo[0]),v,lo[1]),u,v,hi[0]-lo[0],hi[1]-lo[1],local.map(q=>delta(q,lo)));
}
export function pyramid(base,tip,prefix=""){
  const floor=face(prefix+"base",base),G=faceArea(base);
  const h=Math.abs(dotProduct(floor.normal,delta(tip,base[0])));
  if(!(h>0))throw RangeError("Spitze muss außerhalb der Grundebene liegen");
  const sides=base.map((v,i)=>face(prefix+"side"+i,[v,base[(i+1)%base.length],tip]));
  const M=sides.reduce((sum,f)=>sum+faceArea(f.vertices),0);
  function slice(u){
    if(!(u>=0&&u<=1))throw RangeError("Höhenanteil prüfen");
    return {area:G*u*u,distance:h*u,vertices:base.map(q=>interpolate(tip,q,u)),center:interpolate(tip,center,u)};
  }
  const center=tip.map((_,i)=>base.reduce((x,v)=>x+v[i],0)/base.length);
  return {G,M,h,V:G*h/3,O:G+M,panels:[floor,...sides],base,tip,center,slice};
}
export function squarePeak(a,h,{x=0,y=0,lift=0}={}){
  if(!(a>0&&h>0))throw RangeError("Längen prüfen");
  const b=a/2;
  return pyramid([[-b,-b,lift],[b,-b,lift],[b,b,lift],[-b,b,lift]],[x,y,lift+h]);
}
// The common apex is the upper near corner. Each pyramid extends
// towards one of the opposite faces, not a face through that corner.
export function splitCube(side=1,gap=0){
  if(!(side>0&&gap>=0))throw RangeError("Kantenlänge und Abstand prüfen");
  const origin=[0,0,side],axes=[[side,0,0],[0,side,0],[0,0,-side]];
  return axes.map((axis,i)=>{
    const tip=offset3(origin,axis,gap);
    const start=offset3(tip,axis);
    const u=axes[(i+1)%3],v=axes[(i+2)%3];
    return pyramid([start,offset3(start,u),offset3(offset3(start,u),v),offset3(start,v)],tip,"p"+i);
  });
}
