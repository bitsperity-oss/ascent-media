import { wedge,rightMark } from "./angles.js";
import { group,label,line,polygon } from "./draw.js";
import { interpolate } from "../models/plane.js";
import { incline } from "../models/trig.js";

// Default order A (foot of slope), C (right angle), B (head).
// A change of viewpoint exchanges roles but never moves a vertex.
export function ramp(x,y,run,rise,scale=1){
  const values=incline(run,rise);
  if(!(rise>0&&scale>0&&Number.isFinite(scale)))throw RangeError("Steigendes rechtwinkliges Dreieck erwartet");
  const A=[x,y],C=[x+run*scale,y],B=[x+run*scale,y-rise*scale];
  return {A,B,C,values};
}
export function slopeTriangle(ctx,p,shape,{top=false,base="",height="",side="",angle=top?"β":"α",
  angleSize=25,otherAngle="",radius=47,colors={},lineWidth=4,fill=p.soft,vertices=false,
  size=25,offset=28,baseOffset=offset,heightOffset=offset,sideOffset=offset,weight=550,
  angleColor=p.ink,opacity=1,selected="",hypDash=[]}={}){
  const {A,B,C,values}=shape;
  const inks={base:top?p.mark:p.other,height:top?p.other:p.mark,side:p.ink,...colors};
  const u=Math.min(C[0]-A[0],C[1]-B[1]);
  const theta=values.angle*Math.PI/180;
  group(ctx,{opacity},()=>{
    if(fill)polygon(ctx,[A,C,B],fill);
    for(const [a,b,key,s,dx,dy] of [
      [A,C,"base",base,0,baseOffset],[C,B,"height",height,heightOffset,0],
      [B,A,"side",side,-sideOffset*Math.sin(theta),-sideOffset*Math.cos(theta)]]){
      const [x,y]=interpolate(a,b,.5);
      if(selected===key)line(ctx,[a,b],p.glow,lineWidth+12);
      line(ctx,[a,b],inks[key],lineWidth,key==="side"?hypDash:[]);
      if(s)label(ctx,s,x+dx,y+dy,{size,weight,color:inks[key],align:key==="height"?"left":"center"});
    }
    rightMark(ctx,p,A,C,B,{ink:p.ink,size:Math.min(18,.17*u),weight:2.5});
    function show(start,s,second){
      if(!s)return;
      const r=Math.min(radius,.39*(start?C[1]-B[1]:C[0]-A[0]));
      wedge(ctx,p,C,start?B:A,start?A:B,{r,ink:angleColor,text:s,arcs:second?2:1,offset:24,size:angleSize,weight:2.5});
    }
    show(top,angle,false);show(!top,otherAngle,true);
    if(vertices){
      for(const [q,n,dx,dy] of [[A,"A",-23,0],[B,"B",0,-25],[C,"C",20,21]])
        label(ctx,n,q[0]+dx,q[1]+dy,{color:p.ink,size:23});
    }
  });
  return {A,B,C,adjacent:top?"height":"base",opposite:top?"base":"height"};
}
