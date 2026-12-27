import { arrow,group,label,box,dot } from "./draw.js";
import { interpolate } from "../models/plane.js";

// A finite part of a relation. Several inputs can end in one value.
// A backwards arrow always follows the authored pair in reverse.
export function mapping(ctx,p,{left,right,pairs,x=131,u=626,top=82,bottom=349,
  reverse=false,time=1,ink=p.other,accent=[],inactive=[],w=112,r=29}){
  const pos=(list,i,a)=>[a,list.length===1?(top+bottom)/2:top+(bottom-top)*i/(list.length-1)];
  for(const [i,[a,b]] of pairs.entries()){
    if(a<0||b<0||a>=left.length||b>=right.length)throw Error("Ungültiges Wertepaar");
    const start=pos(left,a,x),end=pos(right,b,u);
    const v=[start[0]+w/2+6,start[1]],z=[end[0]-w/2-6,end[1]];
    const [from,to]=reverse?[z,v]:[v,z];
    const t=Array.isArray(time)?time[i]:time;
    group(ctx,{opacity:inactive.includes(i)?.27:1},()=>{
      arrow(ctx,from,interpolate(from,to,t),accent.includes(i)?p.mark:ink,4,14,reverse?[10,6]:[]);
    });
  }
  for(const [j,list] of [left,right].entries()){
    for(const [i,text] of list.entries()){
      const [a,b]=pos(list,i,j?u:x);
      const color=accent.some(k=>pairs[k][j]===i)?p.mark:ink;
      if(text===null){dot(ctx,a,b,6,color);continue;}
      box(ctx,a-w/2,b-r,w,2*r,p.soft,r,color);
      label(ctx,text,a,b,{color:p.ink,size:32,max:w-13,face:"Fraunces"});
    }
  }
}
