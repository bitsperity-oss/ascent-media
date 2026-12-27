import { label,box,line,group,arrow } from "./draw.js";
import { decimal } from "./plot.js";

const dec=x=>decimal(x.number(),4);
const signed=x=>x.n>0n?"+"+dec(x):dec(x).replace("-","−");
// One shared scale for the squares. A fraction p of a square of side
// |x−μ| has area p·(x−μ)², including for probability zero and x=μ.
export function deviationSquares(ctx,p,law,{x=14,w=732,y=252,height=155,grow=1,weight=1,
  contributions=true,focus=-1,partition=0}={}){
  const n=law.atoms.length,cell=w/n;
  const span=Math.max(...law.atoms.map(a=>Math.abs(a.x.sub(law.mean).number())));
  const step=Math.min(height,cell*.76)/Math.max(span,1e-12);
  for(const [i,{x:value,p:pr}] of law.atoms.entries()){
    const d=value.sub(law.mean),side=Math.abs(d.number())*step;
    const cx=x+(i+.5)*cell,ink=i===focus||d.n<0n?p.mark:p.other;
    const left=cx-side/2;
    label(ctx,"x = "+dec(value),cx,y-height-62,{color:p.ink,size:27,max:cell-10});
    label(ctx,"x − μ = "+signed(d),cx,y-height-25,{color:ink,size:24,max:cell-6});
    line(ctx,[[cx-.41*cell,y],[cx+.41*cell,y]],p.grid,2);
    if(side>0){
      const size=grow*side,share=weight*pr.number()*size;
      box(ctx,left,y-size,side,size,p.soft,0,ink);
      box(ctx,left,y-share,side,share,ink);
      if(partition)for(let k=1;k<partition;k++){
        line(ctx,[[left,y-k*size/partition],[left+side,y-k*size/partition]],p.paper,1.4);
      }
    }
    label(ctx,dec(pr)+" · "+dec(d.mul(d)),cx,y+38,{size:25,color:p.ink,max:cell-8});
    if(contributions)label(ctx,"= "+dec(d.mul(d).mul(pr)),cx,y+82,{size:30,color:ink,max:cell-9});
  }
}

export function deviations(ctx,p,law,{from=0,to=2,spread=1,active=-1,products=false}={}){
  const X=value=>85+590*(value-from)/(to-from);
  const x0=X(law.mean.number());
  line(ctx,[[85,310],[675,310]],p.ink,3);
  line(ctx,[[x0,57],[x0,319]],p.mark,3,[7,6]);
  label(ctx,"μ = "+dec(law.mean),x0,30,{size:26,color:p.mark});
  for(const [i,row] of law.atoms.entries()){
    const x=X(row.x.number()),d=row.x.sub(law.mean),y=100+i*70;
    line(ctx,[[x,302],[x,320]],p.ink,2.4);
    label(ctx,dec(row.x),x,350,{color:p.ink,size:31});
    group(ctx,{opacity:active<0||active===i?1:.4},()=>{
      const ink=d.n<0n?p.mark:p.other;
      line(ctx,[[x,y],[x,303]],p.grid,2);
      arrow(ctx,[x0,y],[x0+(x-x0)*spread,y],ink,5,14);
      const text=products?dec(row.p)+" · ("+signed(d)+") = "+signed(d.mul(row.p)):signed(d);
      const tx=products?(x<x0?222:562):Math.max(80,Math.min(680,(x0+x)/2));
      label(ctx,text,tx,y-23,{size:25,color:ink,max:products?316:164});
    });
  }
}
