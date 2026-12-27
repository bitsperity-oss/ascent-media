import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { plane } from "../../shared/math/models/plane.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { rimGap } from "../../shared/math/models/rims.js";
import { bracket,enclosure } from "../../shared/math/view/enclosure.js";
import { decimal } from "../../shared/math/view/plot.js";
import { dot,label,line,box } from "../../shared/math/view/draw.js";

const f=schoolPolynomial("t²","t"),gap=rimGap(1,0,1),target=Number(gap.firstBelow(.01));
const stairs=enclosure(f,[0],plane([0,1],[0,1],[95,128,553,197]),{dx:.2});
const trial=stairs.divide(5).s;
const widget=adjust({paper:"tide",controls:[{key:"n",label:"Anzahl n",min:1,max:160,start:8}],
  alt:"Zwei Treppen um t Quadrat. Der Balken oben vergleicht den Abstand mit einem Hundertstel. Die Skala endet bei zwei Hundertsteln.",
  describe:({n})=>"Abstand genau 1 durch "+n+".",
  paint({ctx,p,model}){
    const {n}=model.positions;
    stairs.paint(ctx,p,n,{marks:false,gap:1});
    const right=104+548*Math.min(1,50/n);
    line(ctx,[[104,75],[652,75]],p.ink+"58",4);
    box(ctx,104,64,right-104,22,p.other,6);
    line(ctx,[[378,48],[378,95]],p.mark,4);
    label(ctx,"0,01",378,27,{size:24,color:p.mark});
    label(ctx,n<50?"≥ 0,02":"≈ "+decimal(1/n,6),646,28,{size:24,color:p.ink,align:"right"});
    label(ctx,"1 / "+n,103,28,{size:26,color:p.ink,align:"left"});
  }});
exercise({decoration:false,lead:"Für q(t) = t² auf [0, 1] haben beide Treppen jeweils n gleich breite Streifen. U ist die Untersumme, O die Obersumme.",
  steps:[{tag:"Fünf",title:"Beide Grenzen berechnen",question:"Bilde beide Summen bei n = 5. Verwende Brüche oder genaue Dezimalzahlen. Wie viel beträgt ihre Differenz?",
    paper:"meadow",alt:"Fünf Streifen mit je einem Fünftel Breite. Die blauen Kanten nutzen die kleinsten, die roten die größten Höhen.",
    paint({ctx,p,model}){
      stairs.paint(ctx,p,5,{gap:1});
      if(model.done)bracket(ctx,p,trial,{y:33});
      else for(const [i,t] of ["0","1/5","2/5","3/5","4/5","1"].entries())label(ctx,t,95+i*553/5,51,{size:25,color:p.ink});
    },
    fields:[number("u","U bei n = 5",String(trial.lower.total),{wrong:"Die linken Höhen beginnen mit null und enden bei 16/25. Multipliziere ihre Summe mit der Breite."}),
      number("o","O bei n = 5",String(trial.upper.total),{wrong:"Die rechten Höhen beginnen bei 1/25 und enden bei eins. Auch hier zählt die Breite 1/5."}),
      number("delta","O − U",String(trial.gap),{wrong:"Die inneren Höhen treten in beiden Summen auf. Welche zwei Höhen bleiben?"})],
    hint:"Jeder Beitrag lautet k²/125. Links läuft k von 0 bis 4, rechts von 1 bis 5.",
    solution:"U = (0 + 1 + 4 + 9 + 16)/125 = 0,24. O = (1 + 4 + 9 + 16 + 25)/125 = 0,44. Damit O − U = 1/5. Allgemein bleibt nach dem Streichen die Breite 1/n mal der Höhendifferenz 1 − 0."},
  {tag:"Strenge Grenze",title:"Weniger als 0,01",question:"Stelle n so klein wie möglich ein, sodass O − U < 0,01 wird. Belege die Entscheidung durch die beiden exakten Abstände bei n und n − 1.",
    widget,validate:({n=8})=>{
      if(n===100)return "Bei 100 ist die Lücke genau 0,01. Gesucht ist ein Abstand darunter.";
      if(n<target)return "Hier ist die Lücke noch größer als 0,01. Erhöhe die Anzahl.";
      if(n>target)return "Das ist eng genug. Prüfe, ob es mit einem Streifen weniger auch geht.";
    },
    fields:[number("selected","Abstand bei kleinstem n","1/"+target,{wrong:"Bei deiner kleinsten Anzahl muss die Breite 1/n exakt eingetragen sein. Nutze einen Bruch."}),
      number("previous","Abstand bei n − 1","1/"+(target-1),{wrong:"Ersetze n durch seinen Vorgänger. Nur der Nenner ändert sich."})],
    hint:"Für n > 0 ist 1/n < 1/100 gleichbedeutend mit n > 100. Beachte den Unterschied zwischen < und ≤.",
    solution:"Pro Treppe sind 101 Streifen nötig. 1/101 ist kleiner als 0,01. Bei 100 gilt Gleichheit, und für kleinere positive n ist die Lücke noch größer."},
  {tag:"Schätzwert",title:"Wenn wir die Mitte nehmen",
    question:"Als Näherung verwendest du M = (U + O)/2. Leite allein aus U ≤ I ≤ O eine Fehlerschranke ab. Bei welchem kleinsten n garantiert diese Schranke |M − I| < 0,01?",
    paper:"linen",alt:"M liegt in der Mitte des Intervalls zwischen U und O. I kann innerhalb dieser Grenzen liegen.",
    paint({ctx,p}){
      line(ctx,[[94,189],[666,189]],p.ink,3.8);
      for(const [x,name] of [[94,"U"],[380,"M"],[666,"O"]]){
        dot(ctx,x,189,10,p.glow,p.ink,3);
        label(ctx,name,x,144,{color:p.ink,size:36});
      }
      for(const u of [94,380]){
        line(ctx,[[u,225],[u,240],[u+286,240],[u+286,225]],p.other,3);
        label(ctx,"?",u+143,281,{color:p.other,size:32});
      }
    },
    fields:[choice("rule","Garantierter Fehler höchstens",{all:"1/n, und jede kleinere Schranke ist unmöglich.",half:"1/(2n), der Abstand zu jedem der beiden Ränder.",zero:"0, denn I muss in der Mitte liegen."},"half",
      {wrong:"Der ungünstigste mögliche Wert liegt an einem der beiden Enden. Wie weit liegt M davon entfernt?"}),
      number("needed","Kleinste Anzahl für diese Garantie",51,{wrong:"Prüfe, ob bei n = 50 schon eine strenge Ungleichung folgt."})],
    hint:"Beide Enden sind von M gleich weit entfernt. Halbiere die ganze Intervalllänge und setze sie kleiner als 1/100.",
    solution:"Aus U ≤ I ≤ O folgt |M − I| ≤ (O − U)/2 = 1/(2n). Für diese Schranke muss 2n > 100 gelten, also n ≥ 51. Der tatsächliche Fehler kann kleiner sein. M mittelt hier die beiden Summen, nicht die Höhen an den Streifenmitten."}]});
