import { handles } from "./handles.js";
import { scale,baseline,boxDiagram,swarm } from "../view/boxplot.js";
import { boxplot } from "../models/boxplot.js";
import { decimal } from "../view/plot.js";

export function boxEditor(values,{min,max,start,step=1,tick=1,paper="tide",whiskers="range"}){
  const summary=boxplot(values,{whiskers});
  const names=[whiskers==="range"?"Minimum":"Linkes Ende","Unteres Quartil","Median","Oberes Quartil",whiskers==="range"?"Maximum":"Rechtes Ende"];
  const s=scale(min,max);
  const controls=names.map((label,i)=>({key:"q"+i,label,min:min/step,max:max/step,start:start[i]/step,format:v=>decimal(v*step)}));
  const read=v=>controls.map(c=>(v[c.key]??c.start)*step);
  const y=193,h=88;
  const widget=handles({paper,controls,axes:"x",alt:"Messwerte "+values.join(", ")+". Ziehe fünf Marken am Boxplot.",
    describe:v=>read(v).map((x,i)=>names[i]+" "+decimal(x)).join(". "),
    points:v=>read(v).map((n,i)=>({at:[s.x(n),y+(i%2?-h/2:h*(i===2?.5:.33))],pick:x=>({["q"+i]:s.value(x)/step})})),
    paint({ctx,p,model}){
      baseline(ctx,p,s,317,{step:tick,grid:294});
      swarm(ctx,p,s,values,91,{r:11,ink:p.ink});
      boxDiagram(ctx,p,s,read(model.positions),y,{h,handles:true,labels:[whiskers==="range"?"Min":"L","Q₁","M","Q₃",whiskers==="range"?"Max":"R"]});
    }});
  function validate(v){
    const marks=read(v);
    if(!marks.every((n,i)=>!i||marks[i-1]<=n))return "Ordne die fünf Marken von links nach rechts. Bei gleichen Werten dürfen Marken zusammenfallen.";
    const i=marks.findIndex((a,i)=>a!==summary.marks[i]);
    if(i===-1)return;
    const hint=i===2?"Nimm die Mitte der ganzen sortierten Reihe.":i%2?"Suche die Mitte der "+(i===1?"unteren":"oberen")+" Hälfte.":"Prüfe, welche Werte die beiden Enden festlegen.";
    return names[i]+" prüfen. "+hint;
  }
  return {widget,validate};
}
