import { scaleBars,barAxes,column } from "./bars.js";
import { group,label,line,box,dot } from "./draw.js";
import { statistics } from "../models/chance.js";
import { decimal } from "./plot.js";
import { rankPaths } from "../core/lanes.js";
import { mix,clamp,ease } from "../core/numbers.js";

// Stable rank positions let duplicate observations keep distinct identities.
export function ranked(values){
  const indices=values.map((_,i)=>i).sort((a,b)=>values[a]-values[b]||a-b);
  const mid=(values.length-1)/2;
  return values.map((value,i)=>{
    const rank=indices.indexOf(i);
    return {i,value,rank,middle:Math.abs(rank-mid)<=.5};
  });
}
// A labelled bar cannot pass through another bar on the same baseline.
// Hide the scale first. Pair each value with its day, move intact pairs
// on disjoint arcs, then restore the scale and the true measured heights.
export function rankTransit(values,s,sort){
  const reach=Math.min(sort,1-sort);
  const chart=ease(1-reach/.05),join=ease((reach-.05)/.1),badge=ease((reach-.15)/.04);
  const at=rankPaths(values),travel=clamp((sort-.19)/.62);
  const span=Math.min(s.slot,s.h*.47),r=span*.445;
  const items=values.map((value,i)=>{
    const [slot,rise]=at(i,travel);
    const x=s.X(slot),y=s.y+s.h/2+span*rise;
    return {i,value,slot,x,y,r,number:mix(s.Y(value)-20,y-.395*r,join),
      tag:mix(s.baseline+35,y+.385*r,join)};
  });
  return {chart,join,badge,items};
}

function arrange(ctx,p,s,values,sort,{size,unit,tag}){
  const {chart,join,badge,items}=rankTransit(values,s,sort);
  const ink=p.other;
  group(ctx,{opacity:chart},()=>{
    barAxes(ctx,p,s,{unit,size});
    for(const {slot,value} of items)column(ctx,p,s,slot,value,{ink,size,weight:.51});
  });
  if(unit)group(ctx,{opacity:join},()=>{
    label(ctx,"Messwerte in "+unit,s.x+s.w/2,s.y-18,{color:p.ink,size:25,weight:600});
  });
  for(const item of items){
    const {x,y,r,value,i}=item;
    group(ctx,{opacity:badge},()=>{
      dot(ctx,x+2,y+5,r,p.grid);
      dot(ctx,x,y,r,p.paper,ink,2.4);
      dot(ctx,x,y,r-4,null,ink+"85",1.3);
    });
    label(ctx,decimal(value,1),x,item.number,{color:ink,size:mix(size,.65*r,join),max:1.55*r});
    if(tag){
      const a=mix(21,.41*r,join);
      dot(ctx,x,item.tag,a,ink);
      label(ctx,String.fromCharCode(65+i),x,item.tag,{size:mix(23,.47*r,join),color:p.paper});
    }
  }
}

export function orderedBars(ctx,p,values,{max,step,sort=1,highlight=0,equalize=0,average=0,
  x=85,y=52,w=590,h=240,size=23,unit="mm",tag=true}={}){
  const stats=statistics(values);
  const n=values.length;
  const s=scaleBars({x,y,w,h,count:n,max,step});
  if(sort>0&&sort<1){
    arrange(ctx,p,s,values,sort,{size,unit,tag});
    return {s,...stats};
  }
  barAxes(ctx,p,s,{unit,size});
  const gaps=[];
  for(const {i,value,rank,middle} of ranked(values)){
    const at=sort>=1?rank:i,v=mix(value,stats.mean,equalize);
    const ink=middle&&highlight>0?p.mark:p.other;
    const pos=s.X(at);
    if(Math.abs(s.Y(stats.mean)-s.Y(v)+20)<size*.65)gaps.push(pos);
    group(ctx,{opacity:middle?highlight:0},()=>{
      box(ctx,pos-s.slot*.43,s.y-4,s.slot*.86,s.h+58,p.glow+"55",12);
    });
    column(ctx,p,s,at,v,{text:decimal(v,1),ink,size,weight:.51});
    if(tag){
      const height=s.baseline+35;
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
