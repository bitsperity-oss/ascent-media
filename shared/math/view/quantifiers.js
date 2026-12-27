import { label,dot,line,group,box } from "./draw.js";
import { numberLine } from "./plot.js";

// A finite domain is explicit. Disabled positions are outside the
// domain, as distinct from false instances inside it.
export function truthLine(ctx,p,{lo=-3,hi=3,domain=()=>true,predicate,value,phase=()=>1,
    focus=null,heading,footer}){
  const locate=numberLine(ctx,lo,hi,70,211,620,p,{size:27});
  label(ctx,heading,380,46,{size:34,color:p.ink,max:688});
  for(let n=lo;n<=hi;n++){
    const x=locate(n);
    if(!domain(n)){
      line(ctx,[[x-11,183],[x+11,159]],p.ink,2.1);
      continue;
    }
    const hit=predicate(n),ink=hit?p.other:p.mark;
    group(ctx,{opacity:phase(n)},()=>{
      if(focus===n)box(ctx,x-39,84,78,185,null,15,p.ink);
      label(ctx,value(n),x,117,{size:27,color:ink,max:70});
      dot(ctx,x,171,18,hit?ink:p.paper,ink,3);
      if(hit)line(ctx,[[x-9,171],[x-3,178],[x+10,163]],p.paper,4);
      else for(const sign of [-1,1])line(ctx,[[x-8,171-sign*8],[x+8,171+sign*8]],ink,3.8);
    });
  }
  if(footer)label(ctx,footer,380,329,{size:33,color:p.ink,max:690});
}
