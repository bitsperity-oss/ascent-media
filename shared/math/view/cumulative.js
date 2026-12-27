import { label,line,box,dot,group } from "./draw.js";
import { decimal } from "./plot.js";
import { unitBins } from "../models/histogram.js";
import { histScale,histogram } from "./histogram.js";

// The same disjoint events drive both the coloured unit-width bars and
// the lengths of parts in the probability strip.
export function massView(law,options={}){
  const grid=histScale(law.n,{max:.4,view:[85,65,620,194],...options});
  const bars=unitBins(law.groups.map(r=>r.mass));
  function paint(ctx,p,{pick=()=>true,total=true,title,step=.1,dx=1,
    phase=()=>1,active,ink=p.other,accent=p.mark,strip=1}={}){
    const focus=b=>pick(b.i),X=grid.x(grid.x0),W=grid.x(grid.x1)-X;
    histogram(ctx,p,grid,bars,{step,dx,focus,active,phase,ink,accent});
    const sum=law.groups.filter(b=>pick(b.k)).reduce((acc,b)=>acc.add(b.mass),law.through(-1));
    group(ctx,{opacity:strip},()=>{
      for(const row of bars){
        const x=X+law.through(row.i-1).number()*W,w=W*row.mass;
        if(w<=0)continue;
        box(ctx,x,324,w,35,focus(row)?accent:ink+"42");
        if(w>=2)line(ctx,[[x,324],[x,359]],p.paper,1.3);
      }
      for(const i of [0,1])label(ctx,i,X+i*W,379,{size:20,color:p.ink});
    });
    if(title)label(ctx,title,grid.x(grid.x1),34,{size:27,color:p.ink,weight:600,align:"right",max:430});
    if(total)label(ctx,"Summe ≈ "+decimal(sum.number(),4),380,380,{size:25,color:accent});
    return sum;
  }
  return {grid,bars,paint};
}

// F is right-continuous. Leave an open circle on the lower step.
// No diagonal interpolation and no vertical segment joining the values.
export function stepCDF(ctx,p,g,law,{through=law.n,mark,pointSize=4.8,stroke=3.1}={}){
  const {x,y,x0,x1}=g;
  const start=Math.floor(x0),end=Math.min(through,Math.floor(x1));
  for(let k=start;k<=end;k++){
    const a=law.through(k-1).number(),b=law.through(k).number();
    const ink=k===mark?p.mark:p.other;
    const X=x(Math.max(k,x0)),Y=y(b);
    line(ctx,[[X,Y],[x(Math.min(k+1,x1)),Y]],ink,stroke);
    if(k<x0||a===b)continue;
    const r=Math.min(pointSize,Math.abs(y(a)-Y)*.37);
    if(r>1.3){
      dot(ctx,X,y(a),r,p.paper,ink,1.9);
      dot(ctx,X,Y,r,ink);
    }
  }
}
