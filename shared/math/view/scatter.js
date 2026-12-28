import { label,box,dot,group,line,arrow } from "./draw.js";
import { clamp } from "../core/numbers.js";
import { decimal } from "./plot.js";

// Trace the two coordinates in order, or project a finished point back
// onto both scales. The travelling guides are never marked as observations.
// The graph origin need not be the lower left of the observation window.
export function pairGuides(ctx,p,g,[x,y],{progress=1,reverse=false,origin=[g.x0,g.y0]}={}){
  const [a,b]=g.point(...origin),[X,Y]=g.point(x,y);
  const u=clamp(progress);
  if(reverse){
    if(u>0){
      line(ctx,[[X,Y],[X,Y+(b-Y)*u]],p.other,2.7,[5,6]);
      line(ctx,[[X,Y],[X+(a-X)*u,Y]],p.mark,2.7,[5,6]);
    }
    return;
  }
  const along=clamp(u*3),up=clamp(u*3-1),across=clamp(u*3-2);
  if(along>0)line(ctx,[[a,b],[a+(X-a)*along,b]],p.other,4.4);
  if(up>0)line(ctx,[[X,b],[X,b+(Y-b)*up]],p.other,2.7,[5,6]);
  if(across>0)line(ctx,[[X,Y],[X+(a-X)*across,Y]],p.mark,2.7,[5,6]);
}

// Per-point shape supplements the palette. The offset is measured in
// data coordinates, the animation origin can be a row in a printed table.
export function scatter(ctx,p,g,pairs,{origin,shift=()=>[0,0],active=-1,phase=()=>1,
  category=()=>0,r=10,letter,opacity=()=>1}={}){
  for(const [i,[x,y]] of pairs.entries()){
    const [dx,dy]=shift(i);
    const target=g.point(x+dx,y+dy);
    const [a,b]=origin?.(i)??target,t=phase(i);
    const X=a+(target[0]-a)*t,Y=b+(target[1]-b)*t;
    const c=category(i),ink=c?p.mark:p.other;
    group(ctx,{opacity:opacity(i)},()=>{
      if(active===i)dot(ctx,X,Y,1.77*r,null,p.ink,2.4);
      if(c)box(ctx,X-r,Y-r,2*r,2*r,ink,2,p.paper);
      else dot(ctx,X,Y,r,ink,p.paper,2);
      if(letter)label(ctx,letter(i),X+18,Y-15,{size:21,color:p.ink});
    });
  }
}
export function errors(ctx,p,g,records,{progress=1,text=true,ink=p.mark,side=()=>1}={}){
  for(const {x,y,expected,error} of records){
    const from=g.point(x,expected),to=g.point(x,expected+error*progress);
    if(error!==0){
      line(ctx,[from,to],p.paper,8);
      arrow(ctx,from,to,ink,4,12);
    }else dot(ctx,...from,12,null,ink,3);
    if(text&&progress===1){
      const left=side(error,x)<0;
      const X=from[0]+(left?-23:23),Y=(to[1]+from[1])/2+(error?0:12);
      label(ctx,(error>0?"+":"")+decimal(error),X,Y,{size:23,color:ink,align:left?"right":"left",halo:p.paper});
    }
  }
}
