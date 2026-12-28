import { bean } from "../material/bean.js";
import { clamp } from "../core/numbers.js";
import { box,label,group,line } from "../view/draw.js";
import { spanMark } from "../view/marks.js";

// Retain each bean, the column spacing and the two boundary positions.
// The bracket above is the base of the second fraction. The three
// categories below are disjoint, even when both days share a base.
export function beanDays(ctx,p,q,y,{progress=1,captions=["heute","morgen","übrig"],name}={}){
  const {total,first,base,next,used}=q,rows=2;
  if(total%rows||first%rows||used%rows||total>30||!first||!next||!q.rest)
    throw RangeError("Zwei volle Reihen pro Gruppe erforderlich");
  const x=75,w=610,pitch=w*rows/total,r=Math.min(pitch*.48,22);
  const at=i=>x+i*w/total;
  const edges=[0,first,used,total];
  const shift=clamp(2*progress-1);
  box(ctx,x-8,y-51,w+16,102,"#f2dfb6",10,p.ink);
  for(let k=0;k<3;k++){
    const left=at(edges[k]),right=at(edges[k+1]);
    const phase=k===0?clamp(progress*3):shift;
    group(ctx,{opacity:phase},()=>{
      box(ctx,left,y-46,right-left,92,["#a3c388","#f1b779","#f7eece"][k],4,p.ink);
      const text=progress===1?captions[k]+" "+(edges[k+1]-edges[k]):captions[k];
      label(ctx,text,(left+right)/2,y+78,{size:31,color:p.ink,max:right-left+2,weight:570});
    });
  }
  for(let i=0;i<total;i++){
    const cx=x+pitch*(.5+Math.floor(i/2)),cy=y+(i%2?.5:-.5)*43;
    bean(ctx,cx,cy,r,{id:i});
  }
  if(name)label(ctx,name,380,y-89,{size:32,color:p.ink,weight:580});
  else{
    const a=at(total-base);
    spanMark(ctx,p,a,x+w,y-61,"Bezug für morgen · "+base,{above:true,size:30,max:Math.min(592,w*base/total)});
    if(q.fromRest)line(ctx,[[a,y-67],[a,y+47]],p.ink,3,[4,6]);
  }
}
