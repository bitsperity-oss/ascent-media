import { boxplot } from "../models/boxplot.js";
import { scale,baseline,swarm,boxDiagram } from "../view/boxplot.js";
import { group,label } from "../view/draw.js";
import { unfold } from "./unfold.js";

// Comparing two samples needs one common scale. Repetitions remain
// separate dots. A reversible reveal converts each set to its own box.
export function twoSamples(a,b,{xmin=0,xmax,step=1,names=["A","B"],start,finish,paper,alt,explain}){
  const stats=[boxplot(a),boxplot(b)],s=scale(xmin,xmax,{left:122,right:701});
  if(stats.some(q=>q.min<xmin||q.max>xmax)||step<=0)throw Error("Stichproben und Skala prüfen");
  return unfold({start,finish,paper,alt,explain,body:334,draw({ctx,p,progress}){
    baseline(ctx,p,s,272,{step,size:25,grid:253});
    for(const [i,data] of [a,b].entries()){
      const y=81+121*i,ink=i?p.mark:p.other;
      label(ctx,names[i],58,y,{color:ink,size:34,max:87});
      group(ctx,{opacity:1-progress},()=>swarm(ctx,p,s,data,y+20,{r:11,gap:4,ink}));
      if(progress>0)group(ctx,{opacity:progress},()=>boxDiagram(ctx,p,s,stats[i].marks,y,{h:62,ink}));
    }
  }});
}
