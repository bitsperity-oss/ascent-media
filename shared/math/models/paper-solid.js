import { plate } from "./hinges.js";
import { prism } from "./nets.js";
import { distance } from "./plane.js";

export function squarePyramid(a,h,fold=1){
  if(!(a>0&&h>0&&Number.isFinite(a+h)&&fold>=0&&fold<=1))throw RangeError("Maße der Pyramide prüfen");
  const s=Math.hypot(a/2,h),tilt=(Math.PI/2+Math.atan(a/(2*h)))*fold;
  const base=plate("base",[0,0,0],[1,0,0],[0,1,0],a,a);
  const sides=base.vertices.map((pt,i)=>{
    const [dx,dy]=base.vertices[(i+1)%4].map((x,j)=>(x-pt[j])/a);
    return plate("side"+i,pt,[dx,dy,0],[dy*Math.cos(tilt),-dx*Math.cos(tilt),Math.sin(tilt)],
      a,s,[[0,0],[a,0],[a/2,s]]);
  });
  const G=a*a,M=2*a*s;
  return {a,h,s,G,M,V:G*h/3,O:G+M,panels:[base,...sides]};
}

export const edgeKey=(a,b)=>a<b?a+b:b+a;
const unique=items=>[...new Set(items)];
// Track each printed letter through rigid panel motion. A lasting seam
// is a pair of boundary segments whose TWO ends coincide when closed.
export function paperSolid(fold,names,flat){
  const at=t=>{
    const {panels}=fold(t),points={};
    for(const [i,p] of panels.entries()){
      if(names[i]?.length!==p.vertices.length)throw Error("Eckpunkte des Netzes prüfen");
      for(const [j,key] of [...names[i]].entries()){
        const next=p.vertices[j];
        if(points[key]&&distance(points[key],next)>1e-8)throw Error("Getrennte Falzkante bei "+key);
        points[key]=next;
      }
    }
    return {points,panels};
  };
  const edges=names.flatMap(word=>[...word].map((a,i)=>edgeKey(a,word[(i+1)%word.length])));
  const all=unique(edges),boundary=all.filter(k=>edges.indexOf(k)===edges.lastIndexOf(k));
  const map=Object.fromEntries(Object.entries(at(0).points).map(([k,q])=>[k,flat(q)]));
  const closed=at(1).points;
  function length([a,b]){return distance(map[a],map[b]);}
  function meet(u,v){
    if(u===v||![u,v].every(k=>boundary.includes(k)))return false;
    return [...u].every(a=>[...v].some(b=>distance(closed[a],closed[b])<1e-8));
  }
  const pairs=boundary.flatMap((u,i)=>boundary.slice(i+1).filter(v=>meet(u,v)).map(v=>[u,v]));
  const creases=all.filter(k=>!boundary.includes(k));
  return {at,all,boundary,creases,map,closed,pairs,meet,length};
}
// Oblique chart. Each unit into the page moves right by 1/2 and up by
// 1/2. Obscured faces are classified before projection in the 3D model.
export function oblique(vertices,faces){
  const points=Object.fromEntries(Object.entries(vertices).map(([key,[x,y,z]])=>[key,[x+y/2,z+y/2]]));
  const shown=new Set(),all=new Set();
  for(const [word,normal] of faces){
    const visible=normal[0]-2*normal[1]+normal[2]>0;
    for(const [i,u] of [...word].entries()){
      const edge=edgeKey(u,word[(i+1)%word.length]);
      all.add(edge);if(visible)shown.add(edge);
    }
  }
  return {points,all:[...all],hidden:[...all].filter(k=>!shown.has(k))};
}
export function schoolPrism(){
  const net=paperSolid(t=>prism([[0,0],[4,0],[4,3]],3,t),
    ["ABFE","BCGF","CDHG","ABI","EFJ"],([x,,z])=>[x,z]);
  const {A,B,C,E:D,F:E,G:F}=net.closed;
  const view=oblique({A,B,C,D,E,F},[["ABC",[0,0,-1]],["DEF",[0,0,1]],
    ["ABED",[0,-1,0]],["BCFE",[1,0,0]],["ACFD",[-3,4,0]]]);
  return {net,view};
}
export function schoolPyramid(){
  const net=paperSolid(t=>squarePyramid(6,4,t),["ABCD","ABE","BCF","CDG","DAH"],([x,y])=>[x,y]);
  const {A,B,C,D,E}=net.closed;
  const view=oblique({A,B,C,D,E},[["ABCD",[0,0,-1]],["ABE",[0,-4,3]],
    ["BCE",[4,0,3]],["CDE",[0,4,3]],["DAE",[-4,0,3]]]);
  return {net,view};
}
