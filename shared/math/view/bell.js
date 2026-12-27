import { densityRegion } from "./density-chart.js";
import { clipped,curve } from "./plot.js";
import { group,line,dot } from "./draw.js";
import { pow,frac,parens,root,notation,tint } from "./notation.js";

export function bell(ctx,p,g,X,{lo,hi,center=0,turns=0,ink=p.other,accent=p.mark,
  hatch=true,width=4.5,edge=true,points=true,dash}={}){
  if(lo!=null&&hi!=null)densityRegion(ctx,p,g,X,lo,hi,{ink,accent,width,edge,hatch});
  else curve(ctx,g,X.height,ink,{width,dash});
  clipped(ctx,g,()=>{
    for(const k of [-1,0,1]){
      const x=X.raw(k),y=X.height(x);
      group(ctx,{opacity:k?turns:center},()=>{
        line(ctx,[g.point(x,0),g.point(x,y)],k?p.ink:accent,k?2.1:2.9,k?[6,6]:[9,6]);
        if(points)dot(ctx,...g.point(x,y),k?6.6:8,k?p.paper:accent,k?p.ink:p.paper,2.4);
      });
    }
  });
}

// Render as an exponential of a square of a dimensionless ratio.
// A single normalizing factor carries the reciprocal measurement unit.
export function normalFormula(ctx,p,{mean="μ",sd="σ",standard=false,focus,
  size=42,x=380,y=194,width=698,height=256,symbol=standard?"φ(z)":"f(x)"}={}){
  const numerator=standard?"z":parens(frac(["x −",mean],sd));
  const twoPi=root("2π");
  const factor=frac(1,standard?twoPi:[sd,twoPi]);
  const exponent=["−",frac(1,2),pow(numerator,2)];
  const highlight=(node,part)=>focus===part?tint(node,p.mark):node;
  return notation(ctx,p,[symbol,"=",highlight(factor,"factor"),"·","exp",parens(highlight(exponent,"exponent"))],
    x,y,{width,height,size});
}
