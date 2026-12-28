import { bench } from "../material/bench.js";
import { basket } from "../material/orchard.js";
import { gradient } from "../view/surface.js";
import { label,box,line,group } from "../view/draw.js";
import { span } from "../view/interval.js";
import { commonRange } from "../models/interval.js";
import { mix } from "../core/numbers.js";

const ink="#163b34",ivory="#fff4cc";
function scale(ctx,x,y,q){
  box(ctx,x-124,y-13,248,23,gradient(ctx.createLinearGradient(0,y-13,0,y+10),
    "#eeffe9","#7aa29b","#30564e"),9,ink);
  box(ctx,x-109,y+8,218,122,gradient(ctx.createLinearGradient(x-105,0,x+107,0),
    "#824011","#ffda86","#ebb35f","#ab581d"),14,ink);
  box(ctx,x-100,y+22,200,51,ink,9);
  label(ctx,q.shown+" g",x,y+48,{size:35,color:ivory,weight:580,max:183});
  box(ctx,x-99,y+79,198,45,ivory,7);
  label(ctx,q.step+" g je Schritt",x,y+101,{size:29,color:ink,max:186});
}

// One basket is weighed successively. Both indicators retain their
// last reading. The same projection carries all intervals in the inset.
export function twinScales(fine,large,{focus="both",min=730,max=760,stride=5,alt,explain}){
  const scene=bench("autumn",326,{foreground:false}),range=commonRange(fine.band,large.band);
  const x=v=>170+(v-min)*528/(max-min);
  if(![min,max,stride].every(Number.isFinite)||min>=max||stride<=0||(max-min)/stride>8)
    throw RangeError("Skala prüfen");
  const isBoth=focus==="both";
  return {alt,explain,duration:5.25,requireAnswer:true,
    paint({ctx,p,m,model}){
      const on=model.show,t=on&&isBoth&&!range.empty?m.range(.3,1.9):focus==="large"?1:0;
      scene(ctx,()=>group(ctx,{opacity:on?1-m.range(1.95,2.2):1},()=>{
        scale(ctx,207,186,fine);scale(ctx,553,186,large);
        basket(ctx,mix(207,553,t),172-126*t*(1-t),154);
        box(ctx,65,338,630,49,ink,11);
        label(ctx,"Derselbe Korb, zwei Rundungen?",380,363,{size:32,color:ivory});
      }));
      if(!on)return;
      group(ctx,{opacity:m.range(2.2,2.45)},()=>{
        box(ctx,14,13,732,374,p.paper,12,ink);
        label(ctx,"Mögliche Massen in Gramm",380,49,{size:35,color:ink,weight:580});
        for(let v=min;v<=max;v+=stride){
          const u=x(v);
          line(ctx,[[u,113],[u,285]],p.grid,2);
          label(ctx,v,u,93,{size:28,color:p.ink});
        }
        const row=(heading,band,y,color,opacity)=>{
          group(ctx,{opacity},()=>{
            label(ctx,heading,84,y,{size:31,max:114,color,weight:590});
            span(ctx,p,band,{at:x,y,min,max,color,thick:8,size:9,empty:false});
          });
        };
        if(isBoth||focus==="fine")row(fine.shown+" g",fine.band,isBoth?151:200,p.other,m.range(2.4,2.85));
        if(isBoth||focus==="large")row(large.shown+" g",large.band,isBoth?211:200,ink,m.range(2.6,3));
        if(isBoth&&!range.empty)row("beide",range,273,p.mark,m.range(3.35,3.8));
        const interval=isBoth?range:focus==="fine"?fine.band:large.band;
        const text=interval.empty?"kein gemeinsamer Wert":interval.lo+" g ≤ Masse < "+interval.hi+" g";
        group(ctx,{opacity:m.range(3.8,4.2)},()=>label(ctx,text,380,337,{size:37,max:646,color:p.mark}));
      });
    }};
}
