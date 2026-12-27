import { duckweed } from "../material/duckweed.js";
import { group,label,line } from "../view/draw.js";
import { decimal } from "../view/plot.js";

// Both lakes have the same physical capacity and are drawn with the
// same scale. Coverage must come from the functions behind the graphs.
export function pairedPonds(a,b,capacity){
  const basins=[duckweed(541),duckweed(356)];
  return (ctx,p,t,{title="Tag "+decimal(t,2),moving=0,digits=2}={})=>{
    label(ctx,title,380,43,{color:p.ink,size:36,face:"Fraunces"});
    for(const [i,f] of [a,b].entries()){
      const x=12+379*i,q=f.value(t);
      group(ctx,{x,y:99,sx:.47},()=>basins[i](ctx,q/capacity,moving));
      const ink=i?p.other:p.mark;
      line(ctx,[[x+22,329],[x+85,329]],ink,5,i?[8,7]:[]);
      label(ctx,(i?"B":"A")+"   "+decimal(q,digits)+" m²",x+215,330,{size:31,color:ink,max:228});
    }
  };
}
