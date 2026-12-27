import { delta3,move3,unit3 } from "../models/space-frame.js";
import { dotProduct } from "../models/plane.js";
import { group,dot,line,label,polygon } from "./draw.js";

// The square at the right angle is constructed in space. Under an
// oblique view it must foreshorten along with the sides of the triangle.
export function rightSpace(ctx,p,c,a,b,d,{names=[],ink=p.mark,fill=p.glow+"77",opacity=1,
  legs=p.ink,outline=3.5,mark=.42,font=26,offset=22,showSquare=true}={}){
  const u=unit3(delta3(b,a)),v=unit3(delta3(b,d));
  if(Math.abs(dotProduct(u,v))>1e-8)throw RangeError("Kein rechter Winkel im Raum");
  const along=t=>move3(b,u,t);
  const pts=[a,b,d].map(c.project);
  group(ctx,{opacity},()=>{
    if(fill)polygon(ctx,pts,fill);
    line(ctx,pts,legs,outline);
    line(ctx,[pts[0],pts[2]],ink,outline+1.6);
    if(showSquare)line(ctx,[along(mark),move3(along(mark),v,mark),move3(b,v,mark)].map(c.project),legs,2.4);
    for(const [i,t] of names.entries()){
      if(!t)continue;
      const A=pts[i],B=pts[(i+1)%3],C=pts[(i+2)%3];
      const [x,y]=delta3(A,B);
      const n=Math.hypot(x,y);
      if(n<1e-6)continue;
      const side=Math.sign((C[0]-A[0])*y-(C[1]-A[1])*x)||1;
      const mid=move3(A,[x,y],.5);
      const z=move3(mid,[-y/n,x/n],side*offset);
      label(ctx,t,...z,{size:font,color:i===2?ink:legs,weight:600});
    }
    for(const P of pts)dot(ctx,...P,5.5,p.glow,p.ink,2.2);
  });
}
