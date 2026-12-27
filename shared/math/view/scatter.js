import { label,box,dot,group,line,arrow } from "./draw.js";
import { decimal } from "./plot.js";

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
export function errors(ctx,p,g,records,{progress=1,text=true,ink=p.mark}={}){
  for(const {x,y,expected,error} of records){
    const from=g.point(x,expected),to=g.point(x,expected+error*progress);
    if(error!==0){
      line(ctx,[from,to],p.paper,8);
      arrow(ctx,from,to,ink,4,12);
    }else dot(ctx,...from,12,null,ink,3);
    if(text&&progress===1)label(ctx,(error>0?"+":"")+decimal(error),from[0]+23,(to[1]+from[1])/2,{size:23,color:ink,align:"left"});
  }
}
