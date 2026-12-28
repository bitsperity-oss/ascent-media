import { blade } from "../material/leaf.js";
import { unfold } from "./unfold.js";
import { dot } from "../view/draw.js";

// The silhouette grows about the stalk. Scales are relative to the
// largest leaf, so a change of area never doubles both side lengths.
export function leafChange(factor,{paper="meadow",start,finish,alt,explain,seed=161}){
  if(!Number.isFinite(factor)||factor<=0)throw RangeError("Positiven Flächenfaktor angeben");
  const a=1.18/Math.max(1,factor),b=a*factor;
  let leaf;
  return unfold({paper,start,finish,alt,explain,body:306,draw({ctx,p,progress}){
    leaf??=blade(seed);
    const origin={x:156,y:195,angle:-.22};
    leaf(ctx,{...origin,area:progress===1?b:a+(b-a)*progress});
    if(progress>0){
      leaf(ctx,{...origin,area:a,paint:false,edge:"#fff8ce"});
      leaf(ctx,{...origin,area:a,paint:false,edge:"#742d15",dash:[8,6]});
    }
    dot(ctx,origin.x,origin.y,6,p.ink,p.paper,2.1);
  }});
}
