import { unfold } from "./unfold.js";
import { equalParts } from "../models/equal-parts.js";
import { wovenScale } from "../view/woven-scale.js";
import { label,box,line,group } from "../view/draw.js";
import { frac,notation } from "../view/notation.js";

export function compareLengths(a,b,explain,{half=false}={}){
  const first=equalParts(...a),second=equalParts(...b);
  const delta=first.ratio.sub(second.ratio).n;
  const symbol=delta===0n?"=":delta>0n?">":"<";
  const text=[frac(...a),symbol,frac(...b)];
  const alt="A steht für "+a.join("/")+ ", B für "+b.join("/")+". Beide Bänder sind gleich lang.";
  return unfold({alt,explain,body:266,foot:113,start:[frac(...a),"?",frac(...b)],finish:text,
    draw({ctx,p,progress,done}){
      const x=162,w=550;
      for(const [j,[count,parts]] of [a,b].entries()){
        const y=68+130*j;
        const ink=j?"#a44b2e":"#226b57";
        label(ctx,j?"B":"A",40,y,{size:35,color:ink,weight:580});
        notation(ctx,p,frac(count,parts),102,y,{size:41,width:75});
        box(ctx,x,y-29,w,58,"#f7eaca",2,p.ink);
        group(ctx,{opacity:progress},()=>wovenScale(ctx,p,x,y-29,w,58,{parts,count,ink}));
      }
      if(half){
        line(ctx,[[x+w/2,19],[x+w/2,248]],p.ink,3.8,[7,6]);
        box(ctx,372,111,130,44,"#fff9e6",9);
        label(ctx,"Hälfte",437,133,{size:32,color:p.ink});
      }else if(done){
        for(const q of [first,second]){
          const end=x+w*q.ratio.number();
          line(ctx,[[end,27],[end,241]],p.ink,2.8,[6,6]);
        }
      }
    }});
}
