import { arrange } from "./arrange.js";
import { chain } from "../models/chain.js";
import { notation } from "../view/notation.js";
import { decimal } from "../view/plot.js";
import { gradient } from "../view/surface.js";
import { line,arrow,dot,box,label,group } from "../view/draw.js";

// A read-only start token enters from the left. The output of one stamped
// operation is the input of the next. Reveal intermediate values only after
// the order and all separate answers have been confirmed together.
export function chainOrder({stages,initial,expected,input,wrong,paper="night"}){
  const n=initial.length;
  if(n<2||n>4||[...initial].sort().join("|")!==[...expected].sort().join("|")||
    initial.some(k=>!Object.hasOwn(stages,k)))throw Error("Zwei bis vier Operationen angeben");
  const dx=652/n;
  const name=k=>stages[k].label;
  const list=a=>a.map(name).join(" → ");
  const positions=initial.map((_,i)=>({x:54+dx*(i+.5),y:147,w:Math.min(177,dx*.73),h:134}));
  const output=chain(expected.map(k=>stages[k]),input);
  const widget=arrange({items:initial,positions,name,label:"Reihenfolge der Abbildungen",paper,h:329,
    alt:order=>"Start bei "+decimal(input)+". "+list(order),
    paint({ctx,p,model}){
      for(const [i,[x,y]] of model.positions.entries()){
        const {w,h}=positions[i];
        const s=stages[model.order[i]];
        group(ctx,{x,y},()=>{
          const copper=gradient(ctx.createLinearGradient(-90,-65,80,40),"#f3d9a1","#b97935","#eebc78","#864824");
          box(ctx,-w/2,-h/2+6,w,h,"#281b18",20);
          box(ctx,-w/2,-h/2,w,h,copper,20,"#452315");
          box(ctx,-w/2+8,-h/2+8,w-16,h-16,model.selected===i?"#ffe09e":"#faebcb",13,"#56341c");
          for(const j of [-1,1])dot(ctx,j*(w/2-21),-43,4,"#864525","#fdefbb");
          label(ctx,s.label,0,-25,{color:"#3f3423",size:21,max:w-30});
          notation(ctx,p,s.stamp,0,20,{size:35,width:w-23,height:60,ink:"#173f2d"});
          if(model.selected===i)box(ctx,-w/2-5,-h/2-5,w+10,h+10,null,23,p.mark);
        });
      }
      for(let i=0;i<n;i++){
        const x=54+dx*i;
        line(ctx,[[x+25,268],[x+dx-43,268]],p.ink,2.1);
        arrow(ctx,[x+dx-53,268],[x+dx-35,268],p.ink,2.5);
      }
      for(let i=0;i<=n;i++){
        const x=54+dx*i;
        box(ctx,x-31,242,62,52,p.paper,17,p.other);
        label(ctx,i>0&&!model.done?"?":decimal(output.values[i],4),x,268,{color:p.ink,size:25,weight:600,max:52});
      }
    }});
  return {widget,output,validate:values=>(values.order??initial).every((k,i)=>k===expected[i])?null:wrong};
}
