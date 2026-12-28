import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { solvePair } from "../../shared/math/models/system.js";
import { plane } from "../../shared/math/models/plane.js";
import { pairPlot,lineKey } from "../../shared/math/view/system.js";
import { chart } from "../../shared/math/view/chart.js";
import { label } from "../../shared/math/view/draw.js";
import { beaker } from "../../shared/math/view/amount.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
const a=[-3,1,5],b=[-1,1,13],answer=solvePair(a,b);
const g=plane([0,6],[0,24],[63,56,406,269]);
const sink=[2,1,26],rise=[-4,1,2],level=solvePair(sink,rise);
const litres=plane([0,6],[0,28],[63,56,406,269]);
const tanks=reveal({paper:"linen",alt:"Tank A ist mit 26 l fast voll und verliert 2 l pro Minute. In Tank B stehen 2 l, jede Minute kommen 4 l dazu.",
  explain:({done})=>done?"Die Linien schneiden sich bei vier Minuten und achtzehn Litern.":"A fällt, B steigt. Gesucht ist die Stelle, an der beide Linien gleich hoch liegen.",
  paint({ctx,p,m,model}){
    if(!model.show){
      for(const [x,name,v,rate,ink] of [[238,"A",26,"− 2 l je Minute",p.other],[566,"B",2,"+ 4 l je Minute",p.mark]]){
        label(ctx,"Tank "+name,x,38,{size:30,color:p.ink,face:"Fraunces"});
        beaker(ctx,p,{x,y:312,unit:8.4,capacity:28,w:150,volume:v,markers:[v],size:23,parts:.5,fill:ink});
        label(ctx,rate,x,357,{size:28,color:ink});
      }
      return;
    }
    chart(ctx,p,litres,{yTitle:"Inhalt in l",xTitle:"Zeit in min",dy:4,dx:1,size:22});
    pairPlot(ctx,p,litres,sink,rise,{solution:level,progress:m.range(.1,2.1),show:model.done?m.range(2,2.6):0});
    lineKey(ctx,p,507,89,"A = 26 − 2t","B = 2 + 4t",{span:243,size:28});
    label(ctx,model.done&&m.t>=2.6?"S (4 | 18)":"S (? | ?)",619,260,{size:35,color:p.ink,face:"Fraunces"});
  }});
shortTest({lead:"Zwei Pegel steigen gleichmäßig. In den ersten sechs Stunden zeigt A die Höhe 3t + 5, B die Höhe t + 13. Die Zeit t zählt in Stunden, die Höhe in Zentimetern.",
  decoration:false,steps:[{tag:"Schnittpunkt",title:"Gleiche Höhe zur gleichen Zeit",
    question:"Wann treffen sich die Anzeigen? Wie hoch stehen sie dann? Welchen Abstand hatten sie genau eine Stunde zuvor?",
    widget:reveal({paper:"tide",alt:"Zwei Pegel A und B nach den Regeln A = 3t + 5 und B = t + 13. Die zweite Gerade ist vorerst verdeckt.",
      explain:"Die Linien schneiden sich bei vier Stunden und siebzehn Zentimetern.",
      paint({ctx,p,m,model}){
        chart(ctx,p,g,{yTitle:"Höhe in cm",xTitle:"Zeit in h",dy:4,dx:1,size:22});
        pairPlot(ctx,p,g,a,b,{solution:answer,progress:m.range(.1,2.1),show:m.range(2,2.6)});
        lineKey(ctx,p,507,89,"A = 3t + 5","B = t + 13",{span:243,size:28});
        label(ctx,model.show&&m.t>=2.6?"S (4 | 17)":"S (? | ?)",619,260,{size:35,color:p.ink,face:"Fraunces"});
      }}),
    fields:[number("time","Gemeinsamer Zeitpunkt",answer.x,{unit:"h",wrong:"Stelle 3t + 5 = t + 13 auf. Wie viel holt A pro Stunde auf?"}),
      number("level","Höhe beider Anzeigen",answer.y,{unit:"cm",wrong:"Die Zeit ist die Eingabe. Setze sie in beide Modelle ein und vergleiche die Ausgaben."}),
      number("gap","Abstand eine Stunde vorher",2,{unit:"cm",wrong:"In einer Stunde steigt A um drei, B um einen Zentimeter. Um wie viel schrumpft der Vorsprung?"}),
      choice("order","Wer liegt eine Stunde vorher höher?",{a:"Pegel A",b:"Pegel B",tie:"Beide sind schon gleichauf."},"b",{wrong:"B beginnt mit acht Zentimetern Vorsprung. Welcher Pegel holt den anderen ein?"})],
    hint:"Lies den Schnittpunkt als gemeinsame Lösung. Am Anfang beträgt der Abstand 13 − 5 Zentimeter.",
    solution:"Aus 3t + 5 = t + 13 folgt 2t = 8, also t = 4. Beide Höhen sind 17 cm. Bei t = 3 steht A bei 14 cm und B bei 16 cm. Der Vorsprung von B beträgt noch 2 cm."}],
  ending:"Das Paar (4 | 17) gibt beides an. Vier Stunden vergehen bis zum Treffen bei siebzehn Zentimetern."}, {title:"Ein Tank sinkt, einer steigt",widget:tanks,
  question:"Tank A enthält 26 l und verliert 2 l pro Minute. Tank B startet gleichzeitig mit 2 l und gewinnt 4 l pro Minute. Nach wie vielen Minuten enthalten beide gleich viel? Wie viele Liter sind es je Tank?",
  fields:[number("t","Zeit",4,{unit:"min",wrong:"Die Differenz der Füllstände beträgt anfangs 24 l. Um wie viel schrumpft sie jede Minute?"}),
    number("v","Füllstand je Tank",18,{unit:"l",wrong:"Setze die Zeit in beide Formeln ein. Bei Tank A wird der Abfluss abgezogen."})],
  hint:"Löse 26 − 2t = 2 + 4t und überprüfe beide Seiten.",
  solution:"26 − 2t = 2 + 4t ergibt 24 = 6t, also t = 4. Beide Rechnungen führen zu 18 l. Die Füllstände nähern sich um 6 l pro Minute an."});
