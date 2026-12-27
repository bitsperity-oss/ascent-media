import { scaleBars,barAxes,column } from "./bars.js";
import { group,label,line,box,dot } from "./draw.js";
import { statistics } from "../models/chance.js";
import { decimal } from "./plot.js";
import { mix } from "../core/numbers.js";

// Stable rank positions let duplicate observations keep distinct identities.
export function ranked(values){
  const indices=values.map((_,i)=>i).sort((a,b)=>values[a]-values[b]||a-b);
  const mid=(values.length-1)/2;
  return values.map((value,i)=>{
    const rank=indices.indexOf(i);
    return {i,value,rank,middle:Math.abs(rank-mid)<=.5};
  });
}
export function orderedBars(ctx,p,values,{max,step,sort=1,highlight=0,equalize=0,average=0,
  x=85,y=52,w=590,h=240,size=23,unit="mm",tag=true}={}){
  const stats=statistics(values);
  const n=values.length;
  const s=scaleBars({x,y,w,h,count:n,max,step});
  barAxes(ctx,p,s,{unit,size});
  const gaps=[];
  for(const {i,value,rank,middle} of ranked(values)){
    const at=mix(i,rank,sort),v=mix(value,stats.mean,equalize);
    const ink=middle&&highlight>0?p.mark:p.other;
    const pos=s.X(at);
    if(Math.abs(s.Y(stats.mean)-s.Y(v)+20)<size*.65)gaps.push(pos);
    group(ctx,{opacity:middle?highlight:0},()=>{
      box(ctx,pos-s.slot*.43,s.y-4,s.slot*.86,s.h+58,p.glow+"55",12);
    });
    column(ctx,p,s,at,v,{text:decimal(v,1),ink,size,weight:.51});
    if(tag){
      const height=s.baseline+35+Math.sin(Math.PI*sort)*Math.sign(rank-i)*24;
      dot(ctx,pos,height,21,ink);
      label(ctx,String.fromCharCode(65+i),pos,height,{size:23,color:p.paper});
    }
  }
  if(average>0)group(ctx,{opacity:average},()=>{
    const lineY=s.Y(stats.mean);
    let start=s.x;
    for(const pos of gaps.sort((a,b)=>a-b)){
      if(start<pos-size)line(ctx,[[start,lineY],[pos-size,lineY]],p.ink,3,[10,7]);
      start=pos+size;
    }
    if(start<s.x+s.w)line(ctx,[[start,lineY],[s.x+s.w,lineY]],p.ink,3,[10,7]);
  });
  return {s,...stats};
}
