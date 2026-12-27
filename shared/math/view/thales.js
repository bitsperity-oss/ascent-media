import { arc,segmentMarks } from "./geometry.js";
import { group,polygon,line,trace,dot } from "./draw.js";
import { rightMark,wedge } from "./angles.js";
import { vertex } from "./construction.js";

// The base angles are measured on the actual rays, independently of
// the moving point. Both arcs have the same proof with reflected offsets.
export function thales(ctx,p,{A,B,O,C,r,endpoint},{half=true,helper=0,ticks=0,alpha=0,beta=0,right=0,
  light=1,names=true,fill=true}={}){
  const upper=C[1]<=O[1],dir=upper?-1:1;
  if(half&&A[1]!==B[1])throw new Error("Für schräge Durchmesser bitte den ganzen Kreis zeigen");
  if(half)arc(ctx,O,r,Math.PI,upper?2*Math.PI:0,p.ink+"98",2.5);
  else dot(ctx,...O,r,null,p.ink+"98",2.5);
  if(!endpoint){
    if(fill){
      polygon(ctx,[A,C,O],p.other+"15");polygon(ctx,[B,C,O],p.mark+"13");
    }
    line(ctx,trace([A,C],light),p.other,4.2);
    line(ctx,trace([B,C],light),p.mark,4.2);
    line(ctx,trace([C,O],helper),p.ink,3.3);
    group(ctx,{opacity:ticks},()=>segmentMarks(ctx,O,C,p.ink,2,8));
    for(const [a,b,c,t,ink,s,arcs] of [
      [C,A,O,alpha,p.other,"α",1],[A,C,O,alpha,p.other,"α",1],
      [O,B,C,beta,p.mark,"β",2],[O,C,B,beta,p.mark,"β",2]
    ])wedge(ctx,p,a,b,c,{r:39,ink,arcs,t,text:s,offset:28,size:26});
    group(ctx,{opacity:right},()=>rightMark(ctx,p,A,C,B,{size:26,weight:3.3}));
  }
  line(ctx,[A,B],p.ink,3.3);
  group(ctx,{opacity:ticks},()=>{
    segmentMarks(ctx,A,O,p.ink,2,8);segmentMarks(ctx,O,B,p.ink,2,8);
  });
  if(names){
    for(const [point,text,offset] of [[A,"A",[-21,-dir*18]],[B,"B",[21,-dir*18]],[O,"M",[0,-dir*26]]])
      vertex(ctx,p,point,text,{offset});
    if(!endpoint)vertex(ctx,p,C,"C",{offset:[0,dir*27]});
  }
}
