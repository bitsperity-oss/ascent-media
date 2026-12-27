import { line,dot,label,box } from "./draw.js";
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
      const a=g.x(c.a),b=g.x(c.b),y=g.y(c.height*phase(c));
      ctx.save();
      ctx.globalAlpha=on?Math.min(1,alpha*2):alpha;
      box(ctx,a,Math.min(base,y),b-a,Math.abs(y-base),color);
      ctx.restore();
      line(ctx,[[a,base],[a,y],[b,y],[b,base]],color,Math.min(b-a,width));
      line(ctx,[[a,y],[b,y]],color,on?5:3);
      if(values&&phase(c)===1&&Math.abs(y-base)>34){
        label(ctx,format(c),.5*(a+b),.5*(base+y),{size:29,color:p.ink,max:b-a-8});
      }
    }
  });
  if(mark)for(const c of cells)dot(ctx,g.x(c.x),g.y(c.height*phase(c)),5,p.glow,p.ink,1.9);
}
