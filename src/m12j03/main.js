import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { batches } from "../../shared/math/tasks/batches.js";
import { sampleShares } from "../../shared/math/models/sample-shares.js";
import { sowingBowl } from "../../shared/math/material/sowing-bowl.js";
import { boards } from "../../shared/math/material/jetty.js";
import { shareStacks } from "../../shared/math/view/share-stacks.js";
import { label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { notation,pow,root,sub } from "../../shared/math/view/notation.js";

const runs=[25,100].map((n,i)=>sampleShares(n,.5,500,{seed:521+313*i}));
const table=boards(760,400,{planks:4,seed:739}),pots=runs.map(d=>sowingBowl(d.n));
const moment2=d=>d.squares/(d.n*d.n*d.count);
const four=x=>x.toFixed(4).replace(".",",");
function phase(d,i){
  const n=d.n;
  return {tag:n+" Samen",title:"Reihe "+(i+1)+" mit n = "+n,
    question:"Ergänze die ersten 100 Schalen auf genau 500. M₁ ist der Mittelwert der Anteile H, M₂ der Mittelwert ihrer Quadrate H². Berechne s = √(M₂ − M₁²) und die gerichtete Abweichung s − σ. Runde erst am Ende auf vier Nachkommastellen.",
    widget:calculation(batches({initial:100,limit:500,actions:[{label:"100 Schalen",amount:100},{label:"400 Schalen",amount:400}],
      generate:(_,count)=>sampleShares(n,.5,count,{seed:521+313*i}),paper:i?"tide":"linen",duration:1.55,
      alt:"Jede Schale liefert einen beobachteten Anteil. Die gestrichelte Linie liegt bei 50 Prozent.",
      describe:q=>q.count+" Schalen mit M eins gleich "+decimal(q.mean,8)+" und M zwei gleich "+decimal(moment2(q),8)+".",
      paint({ctx,p,data:q,from,m}){
        label(ctx,q.count+" Schalen mit je "+q.n+" Samen",380,36,{size:31,color:p.ink,face:"Fraunces"});
        shareStacks(ctx,p,q,{view:[60,69,640,154],showMean:true,guide:false,
          progress:r=>r.i<from?1:m.stagger(r.i-from,1/(q.count-from),0,.41)});
        const values=[1,2].map(j=>[sub("M",j),"=",decimal(j===1?q.mean:moment2(q),8)]);
        values.forEach((v,j)=>notation(ctx,p,v,199+j*359,304,{size:31,width:326}));
        notation(ctx,p,["s =",root([sub("M",2),"−",pow(sub("M",1),2)])],380,368,{size:30});
      }}),{example:"sqrt(0,29 − 0,5^2)"}),
    validate:v=>v.count===500?null:"Du hast "+v.count+" Schalen. Für den Vergleich müssen es genau 500 sein.",
    fields:[rounded("s","Empirische Standardabweichung s",four(d.sd),{wrong:"Quadriere M₁, ziehe das Ergebnis von M₂ ab und ziehe dann die Wurzel. Der Modellwert muss hier nicht genau herauskommen."}),
      rounded("diff","s − σ mit σ = "+decimal(d.modelSD),four(d.sd-d.modelSD),
        {wrong:"Behalte das Vorzeichen der Differenz. Ist der gemessene Wert kleiner oder größer als der Modellwert?"})],
    hint:"In das Rechenfeld passt sqrt(M₂ − M₁^2) mit deinen Zahlen statt der Buchstaben. Verwende alle angezeigten Stellen. Für σ gilt √(0,25/n).",
    solution:"Für 500 Schalen ist s = √("+decimal(moment2(d),8)+" − "+decimal(d.mean,8)+"²) ≈ "+decimal(d.sd,6)+". Der Modellwert ist √(0,25/"+n+") = "+decimal(d.modelSD)+". Die Differenz s − σ ist gerundet "+four(d.sd-d.modelSD).replace("-","−")+"."
  };
}
exercise({decoration:false,lead:"Wir simulieren für p = 0,5 unabhängige Aussaaten. H = X/n ist der Anteil je Schale. N zählt die Schalen. Wir beschreiben die vorliegenden N Werte mit dem Teiler N. Die Zufallsfolge ist zum Nachrechnen festgelegt.",
  steps:[
    {tag:"Vorhersage",title:"Was wird vervierfacht?",question:"Beide Reihen umfassen je 500 Schalen. In der ersten liegen 25, in der zweiten 100 Samen je Schale. Berechne die beiden Modellstandardabweichungen des Anteils vor der Simulation.",
      paper:"linen",alt:"Zwei Schalen vor der Aussaat. Links liegen 25 Samen, rechts 100. Die Keimchance beträgt in beiden Fällen 50 Prozent.",
      paint({ctx,p}){
        table(ctx);
        for(const [i,d] of runs.entries()){
          const x=193+i*374;
          pots[i](ctx,x,172,146,Array(d.n).fill(0));
          label(ctx,"n = "+d.n,x,362,{color:"#29170e",size:37,weight:620,halo:"#f2c892",haloWidth:6});
        }
      },
      fields:[number("a","σ bei 25 Samen","0,10",{wrong:"Setze n = 25 in √(0,5 · 0,5/n) ein. Die 500 Wiederholungen stehen hier nicht im Nenner."}),
        number("b","σ bei 100 Samen","0,05",{wrong:"Die Standardabweichung ist die Wurzel der Varianz. Denke an die Wurzel aus 100."}),
        choice("why","Grund für den Unterschied",{more:"In der zweiten Reihe gibt es viermal so viele unabhängige Schalen.",seeds:"Viermal so viele Samen pro Schale teilen die Varianz des Anteils durch vier.",chance:"Die Keimchance sinkt mit der Schalenanzahl."},"seeds",
          {wrong:"Vergleiche, was sich in einer einzelnen Schale ändert."})],
      hint:"Die Varianz von X ist np(1 − p). Die Varianz von X/n ist deshalb p(1 − p)/n.",
      solution:"Die Wurzeln aus 0,25/25 und 0,25/100 sind 0,10 und 0,05. Das sind zehn und fünf Prozentpunkte. N bleibt jeweils bei 500."},
    ...runs.map(phase),
    {tag:"Deutung",title:"Warum sind die Ergebnisse nicht genau halb so groß?",question:"Die simulierten Streuungen sind gerundet 0,0979 und 0,0511. Was erwartet man bei 2 000 Schalen mit je 25 Samen? Weshalb ist die Rechnung über M₁ und M₂ zulässig?",
      paper:"night",alt:"Beide Reihen liegen auf derselben Anteilsskala um 50 Prozent. Oben 25, unten 100 Samen pro Schale.",
      paint({ctx,p}){
        for(const [i,d] of runs.entries()){
          const y=31+188*i;
          shareStacks(ctx,p,d,{view:[67,y,624,124],maxStack:80,guide:false,showMean:true});
          label(ctx,"n = "+d.n,125,y+16,{size:25,color:p.ink});
        }
      },
      fields:[number("next","Modellstreuung bei 2 000 Schalen","0,1",{wrong:"Jeder Punkt entsteht weiterhin aus 25 Samen. Unterscheide n und N."}),
        choice("expect","Wirkung der Wiederholung",{constant:"Jede neu berechnete Streuung ist jetzt exakt 0,10.",approx:"Die empirische Streuung liegt meist näher am Modellwert. Eine bestimmte Abweichung ist nicht garantiert.",narrow:"Viermal so viele Schalen halbieren die Streuung von H."},"approx",
          {wrong:"Die Modellverteilung der einzelnen Anteile bleibt gleich. Was schätzt eine längere Reihe genauer?"}),
        choice("expand","Mittel von (H − M₁)²",{a:"M₂ − M₁², weil sich −2M₁ · M₁ und +M₁² zu −M₁² ergänzen.",b:"M₂ + M₁², weil der mittlere Term immer null ist.",c:"Null, weil der Mittelwert von H − M₁ null ist."},"a",
          {wrong:"Quadriere vor dem Mitteln. M₁ ist für alle Schalen derselbe feste Wert."})],
      hint:"Multipliziere (H − M₁)² aus. Bilde dann den Mittelwert von H², −2M₁H und M₁² einzeln über alle Schalen.",
      solution:"Das Mittel der quadrierten Abweichungen ist M₂ − 2M₁² + M₁². Seine Wurzel beschreibt hier die N beobachteten Anteile. Mit mehr Schalen wird diese Beschreibung meist stabiler. Die Modellstreuung der Anteile bei 25 Samen bleibt 0,10. Die Streuung des Mittelwerts aller Schalen wäre eine andere Frage."}
  ]});
