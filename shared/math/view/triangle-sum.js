import { line,group,label,polygon,dot,box } from "./draw.js";
import { wedge,parallelMark } from "./angles.js";
import { mix } from "../core/numbers.js";
import { corner,deg } from "../models/geometry.js";

// A horizontal base and its parallel. Redraw transferred angles from the
// actual rays, including when a foot falls outside the base segment.
export function angleSum(ctx,p,{A=[139,323],B=[622,323],C=[351,82],marks=[1,1,1],
  transfer=[0,0],rail=0,labels=["α","β","γ"],dim=1,showSum=false,measures=false}={}){
  if(A[1]!==B[1]||A[0]>=B[0]||C[1]>=A[1])throw Error("Waagerechte Basis und Spitze oberhalb erwartet");
  const y=mix(A[1],C[1],rail);
  const a=[42,y],b=[718,y];
  group(ctx,{opacity:dim},()=>polygon(ctx,[A,B,C],p.soft,p.ink,3));
  if(rail>0){
    box(ctx,a[0],y-7,b[0]-a[0],14,p.mark+"29",4);
    line(ctx,[a,b],p.ink,2.4);
    if(rail===1){
      parallelMark(ctx,a,b,p.ink,{size:11,t:.86});
      parallelMark(ctx,A,B,p.ink,{size:11,t:.55});
    }
  }
  const styles=[p.mark,p.other,p.ink];
  const angles=[[B,A,C],[C,B,A],[A,C,B]];
  const amount=angles.map(([u,o,v])=>deg(corner(u,o,v).size));
  const draw=(pair,i,t,r,opacity=1)=>{
    if(t===0)return;
    const text=measures?Math.round(amount[i])+"°":labels[i];
    wedge(ctx,p,...pair,{ink:styles[i],arcs:i+1,r,t,text,size:26,offset:21,opacity});
  };
  if(rail===1){
    draw([a,C,A],0,transfer[0],57);
    draw([B,C,b],1,transfer[1],57);
  }
  angles.forEach((v,i)=>draw(v,i,marks[i],i===2?57:48,i===2?1:dim));
  for(const [i,[x,y]] of [A,B,C].entries()){
    dot(ctx,x,y,5,p.ink);
    label(ctx,"ABC"[i],x,y+(i===2?-28:32),{color:p.ink,size:26});
  }
  if(showSum){
    const from=C[1]-16;
    line(ctx,[[C[0]-140,from],[C[0]-140,C[1]],[C[0]+140,C[1]],[C[0]+140,from]],p.ink,3);
  }
  return amount;
}
