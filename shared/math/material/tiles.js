import { features } from "../models/shape-features.js";
import { group,line,polygon } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { wood } from "../material/wood.js";
import { rightMark,parallelMark,wedge } from "../view/angles.js";
import { segmentMarks } from "../view/geometry.js";

// One veneer for a tray of tiles. The marks are derived from the vertices,
// including shared sides and opposite pairs of the same quadrilateral.
export function tiles(){
  const grain=layer(760,400,ctx=>wood(ctx,760,400,318),1.25);
  return function tile(ctx,p,pts,{sides=1,right=1,parallel=0,angles=0,small=false}={}){
    const f=features(pts),ink="#193331",cream="#fff7d4",n=pts.length;
    const ring=[...pts,pts[0]];
    const count=f.sides.map((d,i)=>f.sides.findIndex(x=>Math.abs(x-d)<1e-8*Math.max(x,d)));
    const kinds=[...new Set(count)].filter(j=>count.filter(i=>i===j).length>=2);
    group(ctx,{x:4,y:9},()=>polygon(ctx,pts,"#041b18a8","#071d1a96",6));
    group(ctx,{y:5},()=>polygon(ctx,pts,"#683114","#66391c",4));
    group(ctx,{},()=>{
      polygon(ctx,pts);
      ctx.clip();
      ctx.drawImage(grain,0,0,760,400);
      polygon(ctx,pts,"#ffea9c41");
      line(ctx,ring,"#69360e96",13);
    });
    line(ctx,ring,cream,3.8);
    pts.forEach((v,i)=>{
      const b=ring[i+1],a=pts[(i+n-1)%n];
      const marks=kinds.indexOf(count[i])+1;
      if(marks)group(ctx,{opacity:sides},()=>{
        line(ctx,[v,b],"#ffedb9",5);
        segmentMarks(ctx,v,b,ink,marks,small?8:13);
      });
      if(f.opposite?.[i%2])group(ctx,{opacity:parallel},()=>{
        ctx.shadowColor=cream;
        ctx.shadowBlur=3;
        const t=sides ? .3 : .5;
        parallelMark(ctx,...(i<2?[v,b]:[b,v]),ink,{count:i%2+1,t:i<2?t:1-t,size:small?8:13});
      });
      if(f.right[i])group(ctx,{opacity:right},()=>rightMark(ctx,p,a,v,b,{ink,size:small?13:24,weight:3.3}));
      else if(angles)wedge(ctx,p,a,v,b,{ink,r:37,opacity:angles,weight:3.6});
    });
    return f;
  };
}
