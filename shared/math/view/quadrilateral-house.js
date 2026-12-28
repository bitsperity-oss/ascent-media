import { features } from "../models/shape-features.js";
import { arrow,box,group,label,polygon } from "../view/draw.js";
import { interpolate } from "../models/plane.js";

export const families={
  square:["Quadrat",[[-111,-111],[111,-111],[111,111],[-111,111]]],
  rectangle:["Rechteck",[[-150,-85],[150,-85],[150,85],[-150,85]]],
  rhombus:["Raute",[[0,-114],[166,0],[0,114],[-166,0]]],
  parallelogram:["Parallelogramm",[[-165,-93],[77,-93],[165,93],[-77,93]]],
  trapezoid:["Trapez",[[-108,-95],[47,-95],[166,95],[-162,95]]],
  kite:["Drachen",[[0,-148],[125,-42],[0,148],[-125,-42]]],
  all:["Viereck",[[-117,-96],[98,-108],[143,94],[-131,51]]]
};
const nodes={
  all:[380,42,204],trapezoid:[216,118,190],kite:[556,118,206],
  parallelogram:[216,198,308],rectangle:[216,278,226],rhombus:[556,278,193],square:[380,358,203]
};
const links=[["square","rectangle"],["square","rhombus"],["rectangle","parallelogram"],
  ["rhombus","parallelogram"],["rhombus","kite"],["parallelogram","trapezoid"],
  ["trapezoid","all"],["kite","all"]];

// An arrow means every member of the source also belongs to the target.
// Trace from any example. In particular a non-square rectangle must
// not light up the path to the kite.
export function house(ctx,example,levels=4){
  const cream="#fff3c9",gold="#ffcb64",green="#0b3834";
  const f=features(families[example][1]);
  const active=new Set([example]);
  for(let i=0;i<levels;i++)for(const [a,b] of links.filter(([s])=>active.has(s))){
    if(f[b]||b==="all")active.add(b);
  }
  for(const [a,b] of links){
    const from=nodes[a].slice(0,2),to=nodes[b].slice(0,2);
    const lit=active.has(a)&&active.has(b);
    const d=Math.min(.38,25/Math.abs(from[1]-to[1]));
    const drift=Math.sign(to[0]-from[0])*63;
    const source=[from[0]+drift,from[1]-24];
    const target=[to[0]-drift*(a==="rhombus"?1.9:1),to[1]+24];
    const edge=drift===0?[interpolate(from,to,d),interpolate(to,from,d)]:[source,target];
    arrow(ctx,...edge,lit?gold:"#a5c4ad",lit?5.4:3.3,15);
  }
  for(const [k,[x,y,w]] of Object.entries(nodes)){
    const [name,pts]=families[k],lit=active.has(k);
    box(ctx,x-w/2,y-23,w,46,lit?gold:green,7,lit?gold:cream);
    group(ctx,{x:x-w/2+31,y},()=>{
      polygon(ctx,pts.map(([a,b])=>[a*.118,b*.118]),lit?green:cream);
    });
    label(ctx,name,x+22,y+1,{color:lit?green:cream,size:28,max:w-65,weight:600});
  }
}
