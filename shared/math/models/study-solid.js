import { face,squarePeak } from "./pyramids.js";
import { delta } from "./hinges.js";
import { dotProduct } from "./plane.js";

export const forms=["Würfel","Quader","Dreiecksprisma","Pyramide","Zylinder","Kegel","Kugel"];

// All solids stand on z=0. Prism ridges run in the y direction.
// Width means diameter for a round body. The visible outline is never
// used to count edges of the original three-dimensional object.
export function studySolid(kind,w,d=w,h=w){
  if(!Number.isInteger(kind)||!forms[kind]||![w,d,h].every(n=>Number.isFinite(n)&&n>0)||
    kind===0&&(w!==d||w!==h)||kind>=3&&w!==d||kind===6&&w!==h)
    throw RangeError("Körper und Abmessungen prüfen");
  const x=w/2,y=d/2;
  const centre=[0,0,h/(kind===3?4:kind===2?3:2)];
  const shape={kind,name:forms[kind],w,d,h,centre};
  if(kind>=4)return {...shape,r:x};
  const base=[[-x,-y,0],[x,-y,0],[x,y,0],[-x,y,0]];
  const prism=kind===2;
  const faces=kind===3?squarePeak(w,h).panels.map(f=>f.vertices):(()=>{
    const [A,B,C,D]=base,E=[prism?0:-x,-y,h],F=[prism?0:x,-y,h],G=[prism?0:x,y,h],H=[prism?0:-x,y,h];
    return [base,prism?[A,B,E]:[A,B,F,E],[B,C,G,F],prism?[C,D,H]:[C,D,H,G],[D,A,E,H],
      ...prism?[]:[[E,F,G,H]]];
  })();
  const vertices=[],segments=new Map();
  const find=v=>{
    const j=vertices.findIndex(u=>Math.hypot(...delta(v,u))<1e-8);
    if(j>=0)return j;
    vertices.push(v);return vertices.length-1;
  };
  const panels=faces.map((points,i)=>{
    const f=face("surface"+i,points);
    if(dotProduct(f.normal,delta(centre,points[0]))>0)f.normal=f.normal.map(k=>-k);
    const ids=points.map(find);
    ids.forEach((v,j)=>{
      const u=ids[(j+1)%ids.length],key=Math.min(u,v)+"-"+Math.max(u,v);
      if(!segments.has(key))segments.set(key,{a:vertices[u],b:vertices[v],sides:[]});
      segments.get(key).sides.push(i);
    });
    return f;
  });
  return {...shape,panels,vertices,edges:[...segments.values()]};
}

export const cabinet=[
  studySolid(0,2.1),studySolid(1,2.8,1.6,2.1),studySolid(2,2.8,2,1.65),
  studySolid(3,2.4,2.4,2.1),studySolid(4,2.8,2.8,2.1),studySolid(5,2.8,2.8,2.1),studySolid(6,2.4)
];

// Orthographic projection, vertical on screen. The radius parallel to
// the picture plane stays unchanged. A cone side meets the projected
// rim tangentially. At steep elevation the tip lies inside the ellipse.
export function roundProfile(shape,pitch){
  if(!shape.r||!(pitch>=0&&pitch<=Math.PI/2))throw RangeError("Ansicht eines runden Körpers prüfen");
  const {h,r}=shape,depth=r*Math.sin(pitch),rise=h*Math.cos(pitch);
  const tangent=rise>depth?-Math.asin(depth/rise):null;
  return {r,depth,rise,tangent};
}
export function faceSigns(shape,c){
  return shape.panels.map(f=>dotProduct(c.normal,f.normal));
}
