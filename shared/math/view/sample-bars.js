import { dot,label } from "./draw.js";
import { fixedBar } from "./fixed-bar.js";
import { clipped,decimal } from "./plot.js";

// Draw each signed contribution from the zero line. Endpoint samples
// can be co-located on x while representing different adjacent steps.
export function sampleBars(ctx,p,g,cells,{active=-1,ink=p.other,negative=p.mark,mark=false,
  phase=()=>1,alpha=.27,values=false,format=c=>decimal(c.amount,3),width=2.4}={}){
  const base=g.y(0);
  clipped(ctx,g,()=>{
    for(const c of cells){
      const on=typeof active==="function"?active(c):active===c.i;
      const color=c.height>=0?ink:negative;
      const a=g.x(c.a),b=g.x(c.b),y=g.y(c.height),u=phase(c);
      fixedBar(ctx,a,b,base,y,color,{phase:u,opacity:on?alpha*2:alpha,outline:Math.min(b-a,width),cap:on?5:3});
      if(values&&u>=1&&Math.abs(y-base)>34){
        label(ctx,format(c),.5*(a+b),.5*(base+y),{size:29,color:p.ink,max:b-a-8,halo:p.paper});
      }
    }
  });
  if(mark)for(const c of cells)dot(ctx,g.x(c.x),g.y(c.height),5,p.glow,p.ink,1.9);
}
