import { circleSqueeze } from "../models/squeeze.js";
import { arc } from "./geometry.js";
import { slice } from "./sector.js";
import { group,dot,line,label,polygon } from "./draw.js";

// Zoom in on the first quadrant. The three areas all have the
// same base and the outside vertex lies on the tangent at (1,0).
export function sectorSandwich(ctx,p,h,{inner=1,sector=1,outer=1,letters=1}={}){
  const u=circleSqueeze(h),r=261,O=[59,329],A=[320,329];
  const pixel=([x,y])=>[O[0]+x*r,O[1]-y*r],B=pixel(u.tip),T=pixel(u.tangent);
  group(ctx,{opacity:outer},()=>{
    polygon(ctx,[O,A,T],p.other+"3b",p.other,3);
    line(ctx,[[A[0],36],[A[0],354]],p.other,2.4,[4,6]);
    line(ctx,[[305,329],[305,314],[320,314]],p.other,2);
  });
  group(ctx,{opacity:sector},()=>slice(ctx,p,O,r,Math.abs(h),{outline:false,opacity:.5,angle:false,fill:p.glow}));
  group(ctx,{opacity:inner},()=>{
    polygon(ctx,[O,A,B],p.mark+"56",p.mark,2.8);
    line(ctx,[B,[B[0],A[1]]],p.ink,2,[5,6]);
  });
  arc(ctx,O,r,.14,-1.34,p.ink,2.8);
  line(ctx,[B,O,A],p.ink,3.2);
  arc(ctx,O,56,0,-Math.abs(h),p.ink,3.4);
  for(const [name,q,dx,dy,k] of [["O",O,-18,17,1],["A",A,23,26,1],["B",B,-34,-2,1],["T",T,20,-7,outer]]){
    group(ctx,{opacity:k},()=>{
      dot(ctx,...q,5.6,p.ink);
      group(ctx,{opacity:letters},()=>label(ctx,name,q[0]+dx,q[1]+dy,{size:25,color:p.ink}));
    });
  }
  label(ctx,"1",182,357,{size:27,color:p.ink});
  group(ctx,{opacity:letters},()=>label(ctx,"h",140,329-81*Math.tan(Math.abs(h)/2),{size:26,color:p.ink}));
  return u;
}
