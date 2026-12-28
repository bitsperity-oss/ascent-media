import { bend } from "../models/bend.js";
import { hemp } from "../material/hemp.js";
import { rightMark } from "../view/angles.js";
import { dot,line,label } from "../view/draw.js";
import { unfold } from "./unfold.js";

export function bentWire(total,first,{paper="tide",start=total+" cm"}={}){
  const {remaining}=bend(total,first,0);
  const k=Math.min(482/total,235/remaining),x=347+(first-remaining)*k/2,y=270;
  const map=([a,b])=>[x+a*k,y+b*k];
  const initial=map(bend(total,first,0).end);
  return unfold({paper,body:341,develop:2.8,
    start,finish:total+" cm − "+first+" cm = "+remaining+" cm",
    alt:"Die Biegestelle teilt den Draht bei "+first+" cm.",
    explain:"Hinter der Ecke dreht sich ein Stück von "+remaining+" cm. Der Draht ist insgesamt immer noch "+total+" cm lang.",
    draw({ctx,p,progress,done}){
      const shape=bend(total,first,progress),A=map(shape.start),B=[x,y],C=map(shape.end);
      if(progress>0)line(ctx,[B,initial],p.ink,2,[7,9]);
      if(done)rightMark(ctx,p,A,B,C,{size:35,ink:p.mark,weight:3});
      hemp(ctx,t=>map(shape.point(first*t)),{width:13,count:Math.max(3,Math.floor(first*k/6))});
      hemp(ctx,t=>map(shape.point(Math.min(total,first+remaining*t))),{width:13,count:Math.max(3,Math.floor(remaining*k/6))});
      for(const q of [A,C,B])dot(ctx,...q,9,p.glow,p.ink,2);
      label(ctx,first+" cm",(x+A[0])/2,y+39,{size:35,color:p.ink,max:Math.max(122,first*k),read:true});
      const [u,v]=shape.normal;
      label(ctx,done?remaining+" cm":"?",(x+C[0])/2+91*u,(y+C[1])/2+39*v,
        {size:35,color:p.mark,max:160,read:true,halo:p.paper,haloWidth:8});
    }});
}
