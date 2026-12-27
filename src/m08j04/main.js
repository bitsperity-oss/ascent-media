import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { boxplot } from "../../shared/math/models/boxplot.js";
import { scale,boxDiagram,baseline } from "../../shared/math/view/boxplot.js";
import { line,label,dot } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";
const s=scale(0,30),data=[1,2,2,3,5,6,6];
const normal=boxplot([...data,28]),trim=boxplot([...data,28],{whiskers:"adjacent"});
exercise({decoration:false,lead:"Die alte Reihe ist 1, 2, 2, 3, 5, 6, 6, 8. Nur die letzte Zahl wird im neuen Versuch durch 28 ersetzt.",
  steps:[{tag:"Vorhersage",title:"Was wandert mit?",question:"Wir nutzen Halbmediane und setzen die Arme auf Minimum und Maximum. Welche der fünf Marken bleiben unverändert?",
    widget:reveal({paper:"linen",alt:"Ursprünglicher Min-Max-Boxplot. Die Marken sind 1, 2, 4, 6 und 8.",
      explain:"Nur die rechte Marke wandert von 8 bis 28. Die Box bleibt zwischen 2 und 6 mit Median 4.",
      paint({ctx,p,m}){
        baseline(ctx,p,s,293,{step:2,grid:220});
        const u=m.range(0,2.7),v=mix(8,28,u);
        boxDiagram(ctx,p,s,[1,2,4,6,v],192,{h:97});
        dot(ctx,s.x(v),192,8,p.mark);
        label(ctx,u===1?"28":u===0?"8":"",s.x(v),122,{color:p.mark,size:31});
        label(ctx,"1   2   2   3      5   6   6   "+(u===1?"28":u===0?"8":"…"),380,53,{color:p.ink,size:30});
      }}),
    fields:[multi("fixed","Unveränderte Marken",{min:"Minimum",q1:"Q₁",mid:"Median",q3:"Q₃",max:"Maximum"},["min","q1","mid","q3"],
      {wrong:"Vergleiche die oberen Hälften 5, 6, 6, 8 und 5, 6, 6, 28. Welche beiden Zahlen bestimmen deren Mitte?"}),
      number("span","Neue Spannweite",27,{wrong:"Ziehe das Minimum vom neuen Maximum ab."})],
    hint:"Welcher der acht Plätze ändert seinen Wert? Geht dieser Platz in einen der drei Mediane ein?",
    solution:"Minimum 1, Q₁ = 2, Median 4 und Q₃ = 6 bleiben. Nur das Maximum steigt von 8 auf 28. Die Spannweite wächst von 7 auf 27."},
   {tag:"Prüfregel",title:"Auffällig oder falsch?",question:"Die obere Prüfgrenze ist Q₃ + 1,5 · (Q₃ − Q₁). Werte strikt darüber gelten hier als auffällig. Prüfe 28 und vergleiche die beiden Zeichnungen.",
    paper:"tide",alt:"Oben reicht der Arm bis 28. Unten endet er beim letzten nicht auffälligen Wert 6. Ein einzelner Ring markiert 28.",
    paint({ctx,p,model}){
      baseline(ctx,p,s,337,{step:2,grid:307});
      for(const [i,d] of [normal,trim].entries()){
        const y=93+i*148;
        label(ctx,i?"Arm bis zum letzten unauffälligen Wert":"Arm bis zum Maximum",381,y-51,{size:24,color:p.ink});
        boxDiagram(ctx,p,s,d.marks,y,{h:54,outliers:i?d.outliers:[]});
      }
      if(model.done){
        const x=s.x(normal.high);
        line(ctx,[[x,219],[x,320]],p.mark,3,[6,5]);
        label(ctx,"Grenze 12",x+17,299,{color:p.mark,size:24,align:"left"});
      }
    },
    fields:[number("iqr","Quartilsabstand",normal.iqr,{wrong:"Die Box reicht weiterhin von 2 bis 6."}),
      number("bound","Obere Prüfgrenze",normal.high,{wrong:"Multipliziere erst den Quartilsabstand mit 1,5. Addiere anschließend das obere Quartil."}),
      choice("claim","Was folgt aus der Regel?",{
        delete:"28 ist ein Messfehler und muss verschwinden.",
        keep:"28 ist auffällig. Wir prüfen die Zählung und die Bedingungen vor Ort.",
        both:"12 und 28 liegen beide oberhalb der Prüfgrenze."},"keep",{wrong:"Eine Prüfgrenze zeigt, wo man nachsehen sollte. Ein Punkt auf der Grenze liegt nicht darüber."})],
    solution:"Der Quartilsabstand bleibt 6 − 2 = 4. Die Grenze ist 6 + 1,5 · 4 = 12. 28 liegt darüber. In der zweiten Zeichnung endet der Arm bei 6, dem größten beobachteten Wert bis zur Grenze. Der Ring hält die 28 sichtbar."}],
  ending:"Beide Zeichnungen verwenden dieselben Messwerte. Für den Vergleich musst du die Regel für die Enden kennen."});
