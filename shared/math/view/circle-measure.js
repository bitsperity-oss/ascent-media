import { circleBounds } from "../models/circle-bounds.js";
import { wedge,rightMark } from "./angles.js";
import { arc } from "./geometry.js";
import { group,label,dot,line,polygon } from "./draw.js";
import { notation,frac } from "./notation.js";
import { decimal } from "./plot.js";

// Both right triangles have the same angular half-step. Inside, r is
// the hypotenuse. Outside, r is the segment to the point of contact.
export function halfSide(ctx,p,{n=6,outer=false,angle=1,answer=1,formula=true,
    center=[61,204],r=257,opposite=true}={}){
  const [x,y]=center;
  const {inside,outside,half}=circleBounds(n,r),m=outer?outside:inside;
  const H=[x+m.height,y],A=[H[0],y-m.side/2],B=[H[0],y+m.side/2];
  const ink=outer?p.other:p.mark;
  arc(ctx,center,r,-.68,.68,p.grid,3.8);
  line(ctx,[center,B,H],p.ink,2.1,[7,6]);
  polygon(ctx,[center,H,A],ink+"20",ink,3.2);
  line(ctx,[A,H],ink,5);
  rightMark(ctx,p,center,H,A,{size:Math.min(17,m.side/5)});
  wedge(ctx,p,A,center,H,{r:57,ink,t:angle,weight:3});
  if(half>.34)label(ctx,"α",x+88,y-24,{color:ink,size:27});
  label(ctx,"M",x-20,y+4,{size:25,color:p.ink});
  label(ctx,"r",(x+H[0])/2,outer?y+21:(A[1]+y)/2-24,{size:30,color:p.ink});
  dot(ctx,...H,5,ink);
  dot(ctx,...A,6,ink);
  if(opposite)notation(ctx,p,frac(outer?"t":"s",2),A[0]+37,(A[1]+y)/2,{size:30,ink});
  if(!outer&&half>.28)label(ctx,"h",(x+H[0])/2,y+22,{size:25,color:p.ink});
  if(formula){
    label(ctx,outer?"außen":"innen",576,49,{size:30,color:ink});
    notation(ctx,p,["α","=",frac("180°",n),"=",decimal(180/n,3)+"°"],576,134,{size:31,width:307});
    group(ctx,{opacity:answer},()=>{
      notation(ctx,p,[outer?"tan α":"sin α","=",frac(outer?"t":"s","2r")],576,232,{size:36,width:285,ink});
      notation(ctx,p,[outer?"t":"s","=","2r",outer?"tan α":"sin α"],576,333,{size:34,width:307});
    });
  }
}
export function boundDisplay(ctx,p,n,{radius=1,area=false,x=578,y=74,span=294,digits=4}={}){
  const b=circleBounds(n,radius);
  const a=area?"area":"perimeter";
  label(ctx,n+" Seiten",x,y,{color:p.ink,size:31});
  for(const [i,t] of ["innen","außen"].entries()){
    const color=i?p.other:p.mark;
    const value=(i?b.outside:b.inside)[a];
    label(ctx,t+"  ≈ "+decimal(value,digits),x,y+74+83*i,{color,size:29,max:span});
  }
  label(ctx,"Differenz  ≈ "+decimal(b.outside[a]-b.inside[a],digits),x,y+233,{color:p.ink,size:27,max:span});
}
