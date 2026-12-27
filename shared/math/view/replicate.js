import { label,box,line,group } from "./draw.js";
import { decimal } from "./plot.js";

// Each square stands for E[(Xi−μ)(Xj−μ)], including both off-diagonal
// orders. A full grid and a diagonal therefore use the same denominator.
export function pairGrid(ctx,p,model,{view=[68,73,286],reveal=()=>1,
  cell=i=>decimal(i),zero="0",show=true}={}){
  const [x,y,w]=view,d=w/model.n,n=model.n;
  for(let i=0;i<n;i++){
    const a=x+i*d,b=y+i*d;
    if(n<=8||i===0||(i+1)%4===0){
      label(ctx,i+1+"",a+d/2,y-21,{size:21,color:p.ink});
      label(ctx,i+1+"",x-21,b+d/2,{size:21,color:p.ink});
    }
    for(let j=0;j<n;j++){
      const c=model.covariance(i,j),ink=i===j?p.mark:p.other;
      const left=x+j*d;
      box(ctx,left+1,b+1,d-2,d-2,p.grid,Math.min(7,d*.1));
      group(ctx,{opacity:reveal(i,j)},()=>{
        if(c)box(ctx,left+1,b+1,d-2,d-2,ink,Math.min(7,d*.1));
        if(d>34&&show)label(ctx,c?cell(c,i,j):zero,left+d/2,b+d/2,
          {size:d*.42,max:d*.86,color:c?p.paper:p.ink,weight:600});
        if(c&&i===j&&d<34)line(ctx,[[left+5,b+5],[left+d-5,b+d-5]],p.paper,1.7);
      });
    }
  }
}
