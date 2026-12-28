import { unfold } from "./unfold.js";
import { sharedUnit } from "../models/shared-unit.js";
import { frac } from "../view/notation.js";
import { label,line,box,group } from "../view/draw.js";
import { spanMark } from "../view/marks.js";
import { wovenScale } from "../view/woven-scale.js";
import { clamp } from "../core/numbers.js";

export function trimmedBand(a,b){
  const {n,counts:[first,last]}=sharedUnit([a,b]);
  const keep=n-first-last;
  if(keep<1)throw RangeError("Stücke passen nicht zum Band");
  const x=75,w=610,step=w/n;
  const left=x+first*step,right=x+(n-last)*step;
  return {requireAnswer:true,...unfold({body:263,
    alt:"Ein ganzes Band von einem Meter. Von den beiden Enden gehen "+a.join("/")+" m und "+b.join("/")+" m ab.",
    explain:"Das Band hat "+n+" gleiche Abschnitte. Links gehen "+first+" ab, rechts "+last+". In der Mitte bleiben "+keep+".",
    start:[1,"−",frac(...a),"−",frac(...b),"=","?"],
    finish:[frac(n,n),"−",frac(first,n),"−",frac(last,n),"=",frac(keep,n)],
    draw({ctx,p,progress,done}){
      const cut=clamp(2*progress),lift=clamp(2*progress-1);
      const y=114;
      spanMark(ctx,p,x,x+w,86,"1 m",{above:true});
      wovenScale(ctx,p,x,y,w,51,{extra:n,progress:cut});
      group(ctx,{opacity:lift},()=>{
        for(const [u,k] of [[x,first],[right,last]]){
          box(ctx,u,y-2,k*step,59,"#f7f0dc");
          wovenScale(ctx,p,u,y+55*lift,k*step,51,{parts:k,ink:"#a84a26"});
        }
      });
      if(done){
        for(const [m,k] of [[left,first],[right,last]]){
          line(ctx,[[m,98],[m,220]],p.ink,2.4,[4,6]);
          const cx=m===left?(x+left)/2:(right+x+w)/2;
          label(ctx,k,cx,138,{size:31,color:p.mark});
        }
        spanMark(ctx,p,left,right,177,keep+" übrig",{size:31});
      }
    }})};
}
