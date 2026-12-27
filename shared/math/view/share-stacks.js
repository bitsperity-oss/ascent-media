import { line,box,dot,group,label } from "./draw.js";
import { toss } from "../core/motion.js";

// Empirical dot plot of X/n. Scale x by the proportion, even for
// different n. The bottom row is rank 0. Keep vertical steps uniform
// across panels via maxStack. Narrow stacks become unit-height strips.
export function shareStacks(ctx,p,data,{view=[60,64,640,261],maxStack=Math.max(...data.bins),
  axis="share",counts=false,progress=()=>1,source,pick=()=>false,
  ink=p.other,accent=p.mark,top=p.ink,showMean=false,radius=14,stepLimit=32,
  scale=1,axisSize=22,showTicks=true,guide=true}={}){
  const [x0,y0,w,h]=view,step=Math.min(stepLimit,h/Math.max(1,maxStack)),dx=w/data.n;
  const r=Math.min(radius,step*.43,dx*.42),x=k=>x0+k*dx,y=i=>y0+h-(i+.5)*step;
  const anchor=k=>x0+w*k;
  const position=row=>[x(row.k),y(row.rank)];
  const bottom=y0+h;
  if(showTicks){
    line(ctx,[[x0-Math.min(16,dx/2),bottom],[x0+w+Math.min(16,dx/2),bottom]],p.ink,2.1);
    const ticks=axis==="share"?[0,.25,.5,.75,1]:data.bins.map((_,k)=>k/data.n);
    for(const z of ticks){
      const X=anchor(z);
      line(ctx,[[X,bottom],[X,bottom+6]],p.ink,2);
      label(ctx,axis==="share"?Math.round(z*100)+" %":String(Math.round(z*data.n)),X,bottom+23,
        {size:axisSize,color:top});
    }
  }
  if(guide)for(const z of data.bins.keys())line(ctx,[[x(z),y0],[x(z),bottom]],p.grid,1.3,[4,6]);
  if(showMean)line(ctx,[[anchor(data.p),y0-9],[anchor(data.p),bottom]],p.mark,2.8,[7,6]);
  const totals=Array(data.n+1).fill(0);
  for(const row of data.rows){
    const t=progress(row);
    if(t<=0)continue;
    const dest=position(row);
    const [u,v]=source&&t<1?toss(source(row),dest,63,t):dest;
    const active=pick(row),c=active?accent:ink;
    group(ctx,{opacity:scale*Math.min(1,t*3)},()=>{
      if(r<3.6){
        const width=Math.min(13,Math.max(2,dx*.64));
        box(ctx,u-width/2,v-step/2,width,step*.94,c,.1);
        if(active&&dx>width+12)line(ctx,[[u-width/2-4,v],[u+width/2+4,v]],accent,Math.max(2.5,step*.85));
      }else{
        dot(ctx,u,v,r,c);
        if(active)dot(ctx,u,v,r*.51,p.paper);
      }
    });
    if(t===1)totals[row.k]++;
  }
  if(counts)for(const [k,total] of totals.entries())if(total)
    label(ctx,String(total),x(k),bottom-total*step-16,{size:axisSize,color:top,weight:600});
  return {x,y,position,anchor,step,r};
}
