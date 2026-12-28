import { plane } from "../models/plane.js";
import { chart } from "./chart.js";
import { readout } from "./readout.js";
import { overflowValues } from "./overflow-values.js";
import { curve,shade } from "./plot.js";
import { line,label,dot,group } from "./draw.js";

// Two synchronised axes. The upper one is registered to spillBench's
// physical waterline: 12 litres occupy exactly 130 units above the base.
// The dotted line answers the counterfactual, never the actual stock.
export function overflowTrace(run,{x=86,right=663,rateRange=[-2,4]}={}){
  const end=run.T.number(),limit=run.C.number(),turn=run.A.number();
  const g=plane([0,end],[0,15],[x,74.5,right-x,162.5]);
  const q=plane([0,end],rateRange,[x,273,right-x,75]);
  const free=t=>run.at(t).free,stock=t=>run.at(t).volume,rate=t=>turn-t;
  function paint(ctx,p,t,{compare=false,actual=true,showRate=1,spill=false,head=true,level=true,focus=true}={}){
    const r=run.at(t);
    chart(ctx,p,g,{dx:1,dy:3,yTitle:"Bestand in l",xLabel:()=>"",size:22});
    if(head){
      const values=overflowValues(run,t);
      label(ctx,readout(t,3,{unit:"min"})+"   ·   "+(actual?values.volume:values.free),right,44,
        {size:25,color:p.ink,align:"right",max:right-x-165});
    }
    if(level)line(ctx,[g.point(0,limit),g.point(end,limit)],p.ink,2.4,[11,6]);
    if(compare&&run.first!=null&&actual&&t>run.first){
      shade(ctx,g,free,run.first,t,p.glow+"87",stock);
    }
    if(compare||!actual)curve(ctx,g,free,p.mark,{width:3.9,end:t,dash:actual?[7,6]:[]});
    if(actual){
      const cuts=[0,...[run.first,turn].filter(a=>a!=null&&a>0&&a<t),t];
      for(let i=1;i<cuts.length;i++)curve(ctx,g,stock,p.other,{width:4.7,start:cuts[i-1],end:cuts[i]});
    }
    if(focus)dot(ctx,...g.point(t,actual?r.volume:r.free),7,p.glow,p.ink,2.5);
    group(ctx,{opacity:showRate},()=>{
      const b=Math.min(turn,t);
      shade(ctx,q,rate,0,b,p.other+"3b");
      if(t>b)shade(ctx,q,rate,b,t,p.mark+"3b");
      if(spill&&run.first!=null&&b>run.first)shade(ctx,q,rate,run.first,b,p.glow+"ce");
      chart(ctx,p,q,{dx:1,dy:2,yTitle:"Rate in l/min",size:21});
      line(ctx,[q.point(0,0),q.point(end,0)],p.ink,2.3);
      curve(ctx,q,rate,p.ink,{width:3.5,end:t});
      label(ctx,"min",right+24,372,{size:21,color:p.ink,align:"left"});
      if(focus){
        line(ctx,[g.point(t,actual?r.volume:r.free),q.point(t,r.q)],p.ink+"a8",1.9,[5,6]);
        dot(ctx,...q.point(t,r.q),6.7,p.glow,p.ink,2.4);
      }
    });
  }
  return {g,q,paint};
}
