import { massFlow } from "../models/probability-flow.js";
import { box,label,group } from "./draw.js";
import { gradient } from "./surface.js";

// The two boundaries share their controls up to a vertical translation.
// A band therefore has constant vertical thickness across the diagram.
export function flow(ctx,p,table,{rows,columns,top=61,height=301,space=26,
  left=156,right=604,focus,phase=1,size=27,counts=true}={}){
  const {links,source,destination}=massFlow(table);
  const unit=(height-space)/table.total;
  const pos=(counts,index)=>top+(index?counts[0]*unit+space:0);
  const color=i=>i?p.other:p.mark;
  const gap=right-left;
  const a=left+gap*.56,b=right-gap*.56;
  for(const link of links.sort((a,b)=>Number(!!focus?.(a))-Number(!!focus?.(b)))){
    if(!link.count)continue;
    const {i,j,count}=link;
    const y=pos(source,i)+unit*link.left,z=pos(destination,j)+unit*link.right,h=count*unit;
    const selected=!focus||focus(link);
    group(ctx,{opacity:selected ? .9 : .12},()=>{
      ctx.beginPath();ctx.rect(left-1,0,gap*phase+1,400);ctx.clip();
      ctx.beginPath();ctx.moveTo(left,y);ctx.bezierCurveTo(a,y,b,z,right,z);
      ctx.lineTo(right,z+h);ctx.bezierCurveTo(b,z+h,a,y+h,left,y+h);ctx.closePath();
      ctx.fillStyle=gradient(ctx.createLinearGradient(left,0,right,0),color(i),color(j));
      ctx.fill();ctx.strokeStyle=p.paper;ctx.lineWidth=1.6;ctx.stroke();
    });
    if(counts&&phase>.2&&h>=size+6){
      const t=.1,d=t*t*(3-2*t);
      const x=left*(1-t)**3+3*a*(1-t)**2*t+3*b*t*t*(1-t)+right*t**3;
      group(ctx,{opacity:selected?1:.35},()=>{
        label(ctx,count,x,y+(z-y)*d+h/2,{color:p.paper,size,weight:600});
      });
    }
  }
  for(const [j,totals] of [source,destination].entries())for(const i of [0,1]){
    const x=j?right:left,y=pos(totals,i),h=totals[i]*unit;
    if(h)box(ctx,x-5,y,10,h,color(i),3);
    const mid=y+h/2;
    label(ctx,(j?columns:rows)[i],x+(j?77:-77),mid-16,{color:p.ink,size,max:132});
    label(ctx,totals[i],x+(j?77:-77),mid+18,{color:color(i),size,weight:600});
  }
}
