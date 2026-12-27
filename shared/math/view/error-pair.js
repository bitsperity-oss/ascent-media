import { label,line,box,group } from "./draw.js";
import { percentage } from "./percentage.js";
import { ticks } from "../models/plane.js";

// One count axis for two laws. Each row has its own normalization to
// probability one, but both use the same height per unit probability.
export function errorPair(rule,first,second,{dx=2}={}){
  const n=rule.n;
  const alpha=rule.exact(first).reject,beta=rule.exact(second).keep;
  const laws=[first,second],height=Math.max(...laws.flatMap(q=>q.groups.map(g=>g.mass.number())));
  const step=642/(n+1),x=k=>60+step*(k+.5);
  function paint(ctx,p,{progress=1,numbers=false}={}){
    for(const [i,law] of laws.entries()){
      const y=170+181*i;
      label(ctx,"p "+percentage(law.p),59,y-133,{align:"left",size:26,color:p.ink,weight:600});
      const title=numbers?(i?"β ":"α ")+percentage(i?beta:alpha):i?"Modell H₁":"Modell H₀";
      label(ctx,title,700,y-133,{align:"right",size:25,color:p.mark,weight:600});
      for(const row of law.groups){
        const h=row.mass.number()/height*100,fail=rule.rejects(row.k)!==Boolean(i);
        const left=x(row.k-.5);
        box(ctx,left,y-h,step,h,p.other+"88");
        if(fail)group(ctx,{opacity:progress},()=>{
          box(ctx,left,y-h,step,h,p.mark);
          box(ctx,left,y-4,step,4,p.mark);
        });
        if(step>=10)line(ctx,[[left,y-h],[left,y]],p.paper,1.3);
      }
      line(ctx,[[x(-.5),y],[x(n+.5),y]],p.ink,1.7);
      if(rule.right<=n)line(ctx,[[x(rule.right-.5),y-109],[x(rule.right-.5),y+5]],p.ink,2.4,[4,6]);
    }
    for(const k of ticks(0,n,dx))label(ctx,k+"",x(k),376,{size:21,color:p.ink});
    label(ctx,"X",730,376,{size:23,color:p.ink});
  }
  return {alpha,beta,paint};
}
