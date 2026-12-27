import { dilation } from "../models/similarity.js";
import { group,line,polygon,trace } from "./draw.js";
import { vertex,straight } from "./construction.js";
import { wedge,parallelMark } from "./angles.js";

// Draw the intercept configuration on either half of the two lines.
// Lengths for negative k still use |k|, orientation is a separate choice.
export function intercept(ctx,p,S,A,B,k,{rays=1,near=1,far=1,angles=0,paths=0,bands=0,marks=1,names=1}={}){
  const f=dilation(S,k),C=f(A),D=f(B);
  const end=dilation(S,k*1.14);
  for(const q of [A,B]){
    line(ctx,trace([k<0?dilation(S,1.15)(q):S,end(q)],rays),p.ink,3.8);
  }
  for(const [u,v,t,ink] of [[C,D,far,p.other],[A,B,near,p.mark]]){
    group(ctx,{opacity:t},()=>{
      polygon(ctx,[S,u,v],ink+"14");
      group(ctx,{},()=>{
        ctx.beginPath();ctx.rect(-60,0,880,331);ctx.clip();
        straight(ctx,u,v,ink,{width:2.5,dash:[7,7]});
      });
      line(ctx,[u,v],ink,4+3*bands);
      const short=Math.hypot(u[0]-v[0],u[1]-v[1])<120;
      if(marks)parallelMark(ctx,u,v,ink,{size:short?8:11,count:2});
      group(ctx,{opacity:angles},()=>{
        wedge(ctx,p,S,u,v,{r:short?22:30,ink:p.ink});
        wedge(ctx,p,u,v,S,{r:short?26:34,arcs:2,ink:p.ink});
      });
    });
  }
  group(ctx,{opacity:paths},()=>{
    for(const [a,b] of [[C,D],[A,B]]){
      const large=a===C;
      for(const q of [a,b])line(ctx,[S,q],large?p.other:p.mark,large?6.6:5,large?[]:[10,5]);
    }
  });
  group(ctx,{opacity:names},()=>{
    vertex(ctx,p,S,"S",{offset:k<0?[0,32]:[-24,0]});
    for(const [q,n,t] of [[A,"A",near],[B,"B",near],[C,"C",far],[D,"D",far]]){
      const orient=q[1]<S[1]?-1:1;
      group(ctx,{opacity:t},()=>vertex(ctx,p,q,n,{offset:[q[0]>S[0]?-19:19,orient*22]}));
    }
  });
  return {C,D};
}
