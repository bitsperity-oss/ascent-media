import { juiceGlass } from "../material/juice.js";
import { bench } from "../material/bench.js";
import { mix } from "../core/numbers.js";
import { group,label,box,line } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// Same cross section in the jug and in every cup. A flying tile is one
// common subunit. At all times: source + in transit + settled = stock.
export function measuringShelf(q,{mode="autumn",seed=361,juice="apple"}={}){
  const scene=bench(mode,seed,{foreground:false});
  const height=260,bottom=317,jug=126;
  const unit=height/q.pair.n,rim=bottom-unit*q.steps;
  const cups=Math.max(1,Math.ceil(q.fills.number()));
  if(cups>4||q.stock.number()>1||rim<144||!q.total)throw RangeError("Maßstab und Anzahl prüfen");
  const w=Math.min(152,420/cups-14),ink="#173b36",ivory="#fff6d8";
  const glass=(i,n)=>272+456*(i+.5)/n;
  const sign=(ctx,x,y,width,text,dark=true,size=30)=>{
    box(ctx,x-width/2,y-22,width,44,dark?ink:ivory,8,ink);
    label(ctx,text,x,y,{size,color:dark?ivory:ink,max:width-12,weight:580});
  };
  return (ctx,{count=1,fine=0,passed=0,header,caption,tags=[],mark=0}={})=>{
    if(!Number.isInteger(count)||count<=0||passed>count*q.steps||passed>q.total||passed<0||count>cups)throw RangeError("Zu viele Streifen");
    scene(ctx,()=>{
      const settled=Math.floor(passed),removed=Math.ceil(passed),flight=passed-settled;
      const left=q.total-removed;
      juiceGlass(ctx,jug,bottom,{w,h:height,handle:true,juice,steps:q.pair.given[0].parts,
        sub:q.pair.n/q.pair.given[0].parts,reveal:fine,amount:left/q.pair.n});
      sign(ctx,jug,28,133,"1 l",false);
      sign(ctx,491,60,441,header,true,32);
      for(let i=0;i<count;i++){
        const x=glass(i,count),amount=Math.max(0,Math.min(q.steps,settled-i*q.steps))/q.steps;
        juiceGlass(ctx,x,bottom,{w,h:unit*q.steps,amount,juice,steps:1,sub:q.steps,
          reveal:fine});
        if(tags[i])sign(ctx,x,rim-35,Math.min(w+27,456/count-9),tags[i],false,28);
        if(amount<1&&i===count-1)group(ctx,{opacity:mark},()=>{
          const y=bottom-amount*q.steps*unit;
          box(ctx,x-w/2+3,rim+3,w-6,y-rim-6,"#fff4c9e6",1);
          for(let k=0;k<6;k++){
            const a=x-w/2+(k+.5)*w/6;
            line(ctx,[[a-4,y-4],[a+4,rim+4]],ink,2.4);
          }
        });
      }
      if(flight>0){
        const i=Math.floor(settled/q.steps),x=mix(jug,glass(i,count),flight);
        const y=mix(bottom-left*unit,bottom-(settled%q.steps)*unit,flight)-4*flight*(1-flight)*44;
        box(ctx,x-w/2,y-unit,w,unit,gradient(ctx.createLinearGradient(x-w/2,0,x+w/2,0),
          "#df902c","#ffe488","#ffa640"),1,ink);
      }
      sign(ctx,380,368,654,caption,true,30);
    });
  };
}
