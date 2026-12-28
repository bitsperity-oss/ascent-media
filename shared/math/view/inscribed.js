import { corner,rad,minus,unit,plus,times } from "../models/geometry.js";
import { arc,segmentMarks } from "./geometry.js";
import { wedge } from "./angles.js";
import { dot,label,line,group,polygon } from "./draw.js";

function outward(ctx,p,v,q,text){
  const u=unit(minus(q,v.O)),pos=plus(v.O,times(u,v.r+25));
  label(ctx,text,...pos,{size:25,color:p.ink});
}
export function oppositeArc(ctx,p,v,t=1,{r=v.r,ink=p.mark,width=7}={}){
  const start=-rad(v.start+(v.short?v.angle:0));
  arc(ctx,v.O,r,start,start-rad(v.opposite*t),ink,width);
}
// Each of the two arcs is drawn about the SAME diameter CD. When O is
// outside the sight angle the smaller angle is nested in the larger one.
// Different radii show that the shared sector is subtracted, not added.
export function splitDiagram(ctx,p,v,{a=1,b=1,diameter=1,center=1,angles=1,opposite=1,marks=false,names=true}={}){
  const {C,O,D,r,hits}=v;
  dot(ctx,...O,r,null,p.ink,2.4);
  if(opposite)oppositeArc(ctx,p,v,opposite);
  group(ctx,{opacity:diameter},()=>line(ctx,[C,D],p.ink,2.6,[9,5]));
  for(const [j,item] of [v.a,v.b].entries()){
    const {E,zero,name}=item,ink=j?p.other:p.mark;
    group(ctx,{opacity:j?b:a},()=>{
      if(!zero){
        line(ctx,[C,E],ink,3.8);
        group(ctx,{opacity:center},()=>{
          line(ctx,[O,E],ink,2.9);
          if(marks)segmentMarks(ctx,O,E,p.ink,1,7);
          wedge(ctx,p,D,O,E,{r:j?49:33,ink,fill:.18,t:angles});
        });
        wedge(ctx,p,D,C,E,{r:Math.min(j?65:45,v.nearest*.71),ink,t:angles});
      }
      dot(ctx,...E,6,ink,p.ink,2);
      if(names)outward(ctx,p,v,E,hits===name?name+"=D":name);
    });
  }
  dot(ctx,...O,4.7,p.ink);
  if(marks)segmentMarks(ctx,O,C,p.ink,1,7);
  group(ctx,{opacity:diameter},()=>{
    if(!hits){dot(ctx,...D,5,p.ink);if(names)outward(ctx,p,v,D,"D");}
  });
  const dir=unit(minus(C,O));
  const shift=v.kind==="outside"?v.a.sign:1;
  const textPoint=plus(plus(O,times(dir,20)),times([-dir[1],dir[0]],shift*21));
  label(ctx,"O",...textPoint,{size:22,color:p.ink,halo:p.paper});
  dot(ctx,...C,8,p.glow,p.ink,2);
  if(names)outward(ctx,p,v,C,"C");
}
export function inscribedTriangle(ctx,p,v,{diameter=1,side=1,arcs=1,bases=1,central=1,showA=true}={}){
  const {C,O,A,D,r}=v;
  dot(ctx,...O,r,null,p.ink,2.2);
  polygon(ctx,[O,C,A],p.other+"15");
  line(ctx,[C,A],p.other,4.2);
  line(ctx,[C,O],p.ink,3);
  group(ctx,{opacity:diameter},()=>{
    line(ctx,[O,D],p.ink,2.8,[7,6]);
    dot(ctx,...D,5,p.ink);
    outward(ctx,p,v,D,"D");
  });
  group(ctx,{opacity:side},()=>{
    line(ctx,[A,O],p.ink,3);
    segmentMarks(ctx,O,A,p.mark,1,8);segmentMarks(ctx,O,C,p.mark,1,8);
  });
  wedge(ctx,p,O,C,A,{r:47,t:bases,text:"α",distance:75,ink:p.other,size:24});
  wedge(ctx,p,C,A,O,{r:47,t:bases,text:"α",distance:74,ink:p.other,size:24});
  wedge(ctx,p,A,O,D,{r:45,t:central,text:"2α",distance:74,ink:p.mark,size:24});
  if(arcs){
    const c=corner(A,O,D);
    arc(ctx,O,r,c.start,c.start+c.sweep*arcs,p.mark,6);
  }
  dot(ctx,...A,6,p.mark);dot(ctx,...C,7,p.glow,p.ink,2);
  dot(ctx,...O,5,p.ink);
  label(ctx,"O",O[0]-22,O[1],{color:p.ink,size:25});
  if(showA)outward(ctx,p,v,A,"A");
  outward(ctx,p,v,C,"C");
}
