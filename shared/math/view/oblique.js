import { group,label,line,dot,polygon } from "./draw.js";
import { rightMark,wedge } from "./angles.js";
import { distance } from "../models/plane.js";

// The foot F belongs to the entire line AB. The signed projection AF
// changes sign when the moving angle passes 90 degrees.
export function oblique(ctx,p,{A,B,C,F},{altitude=0,angles=true,side=true,showFoot=true,shade,
  names=["A","B","C"],fill=p.soft+"92",alpha="α",beta="β",edge=p.ink}={}){
  polygon(ctx,[A,B,C],fill,edge,3.8);
  const mark=(a,b,t,ink,s)=>{
    const u=b[0]-a[0],v=b[1]-a[1],d=distance(a,b);
    label(ctx,t,a[0]+u/2+s*24*v/d,a[1]+v/2-s*24*u/d,{size:31,color:ink,face:"Fraunces"});
  };
  if(side){
    mark(A,C,"b",edge,1);
    mark(C,B,"a",edge,1);
    mark(B,A,"c",edge,1);
  }
  if(angles){
    wedge(ctx,p,B,A,C,{text:alpha,r:43,offset:21,ink:p.mark});
    wedge(ctx,p,A,B,C,{text:beta,r:58,offset:24,ink:p.other});
  }
  group(ctx,{opacity:altitude},()=>{
    if(F[0]<A[0])line(ctx,[F,A],edge,2.4,[7,6]);
    if(F[0]>B[0])line(ctx,[F,B],edge,2.4,[7,6]);
    const q=distance(A,F)>distance(F,B)?A:B;
    if(shade)polygon(ctx,[q,F,C],shade);
    line(ctx,[C,F],p.mark,3.3,[7,5]);
    rightMark(ctx,p,C,F,q,{size:17});
    dot(ctx,...F,4.7,p.mark);
    label(ctx,"h",F[0]+(F[0]<=A[0]?-24:F[0]>=B[0]?24:q===B?22:-22),(F[1]+C[1])/2,{size:28,color:p.mark,face:"Fraunces"});
    if(showFoot&&Math.min(distance(A,F),distance(B,F))>41)
      label(ctx,"F",F[0],F[1]+24,{size:25,color:p.mark});
  });
  for(const [i,[x,y]] of [A,B,C].entries()){
    dot(ctx,x,y,5.5,edge,p.paper,1.7);
    if(names[i])label(ctx,names[i],x+(i===0?-14:i===1?14:0),y+(i===2?-24:24),{size:25,color:edge});
  }
}
