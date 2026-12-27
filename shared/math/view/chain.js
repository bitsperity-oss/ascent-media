import { group,label,line,box,arrow } from "./draw.js";
import { decimal } from "./plot.js";
import { notation } from "./notation.js";

// Forward values and local derivatives have separate tracks. The
// k-th derivative label belongs to the transition, not its endpoint.
export function chainView(ctx,p,result,{names,actions,factors,open=()=>1,rates=()=>1,summary=1}){
  const n=result.rates.length;
  if(actions.length!==n||names.length!==n+1||factors.length!==n||n<1||n>4)
    throw Error("Pro Übergang eine Regel und ein lokaler Faktor");
  const dx=616/n,at=i=>72+i*dx;
  for(const [j,value] of result.values.entries()){
    const x=at(j);
    group(ctx,{opacity:j?open(j-1):1},()=>{
      box(ctx,x-61,83,122,82,p.other+"21",17,p.other);
      notation(ctx,p,names[j],x,45,{size:31,width:124,height:57});
      label(ctx,decimal(value,4),x,124,{color:p.ink,size:26,max:110});
    });
    if(j===n)continue;
    const c=at(j+.5);
    group(ctx,{opacity:open(j)},()=>{
      arrow(ctx,[x+65,124],[at(j+1)-66,124],p.other,3,11);
      notation(ctx,p,actions[j],c,86,{size:25,width:dx-125,height:53,ink:p.other});
    });
    group(ctx,{opacity:rates(j)},()=>{
      line(ctx,[[c,141],[c,187]],p.ink,1.8,[4,6]);
      notation(ctx,p,factors[j],c,216,{size:30,width:dx-12,height:49,ink:p.mark});
      label(ctx,"× ("+decimal(result.rates[j],4)+")",c,266,{size:23,color:p.mark,max:dx-10});
    });
  }
  group(ctx,{opacity:summary},()=>{
    box(ctx,63,306,634,68,p.mark+"1d",18);
    label(ctx,"Gesamtsteigung ≈ "+decimal(result.slope,5),380,340,{color:p.mark,size:31,max:600,weight:600});
  });
}
