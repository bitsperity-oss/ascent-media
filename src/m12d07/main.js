import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { stream,currentCells } from "../../shared/math/models/streams.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { sampleBars } from "../../shared/math/view/sample-bars.js";
import { label,line,group } from "../../shared/math/view/draw.js";

function counter(s,alt,explain){
  const g=plane([0,s.edges.at(-1).number()],[-4,5],[88,57,554,251]);
  const bars=currentCells(s);
  return reveal({paper:"tide",duration:3.1,alt,explain,
    paint({ctx,p,m,model}){
      chart(ctx,p,g,{yTitle:"Rate in l/min",xTitle:"Zeit in min",dy:2});
      line(ctx,[g.point(0,0),g.point(g.x1,0)],p.ink,2.4);
      sampleBars(ctx,p,g,bars,{alpha:.28});
      for(const row of bars){
        const x=g.x(row.x),y=g.y(row.height*.5);
        const shown=model.show&&m.t>=.8+row.i;
        const text=shown?(row.amount>0?"+":"")+String(row.amount).replace("-","−")+" l":"?";
        group(ctx,{opacity:shown?m.range(.8+row.i,1.4+row.i):1},()=>label(ctx,text,x,y,{size:25,color:p.ink}));
      }
    }});
}
const a=stream([0,2,5],[4,-2]),b=stream([0,2,6],[-3,1]);
function fields(s){
  return [number("net","Bilanz",String(s.signed),{unit:"l",wrong:"Multipliziere in jedem Abschnitt die Dauer mit der Rate. Der Abfluss erhält ein negatives Vorzeichen."}),
    number("all","Bewegte Menge",String(s.motion),{unit:"l",wrong:"Nimm die Beträge der einzelnen Beiträge vor dem Addieren. Der Betrag der fertigen Bilanz zählt Gegenbewegungen nicht vollständig."})];
}
shortTest({decoration:false,lead:"Ein Teich hat genug Wasser. Durch die einzige Leitung fließen zwei Minuten lang 4 l/min hinein, danach drei Minuten lang 2 l/min hinaus. Die positive Richtung weist zum Teich.",
  steps:[{title:"Zwei Summen",question:"Gib die Änderung des Teichinhalts und die gesamte durch den Querschnitt bewegte Menge an. Erkläre, wann das Vorzeichen zählt.",
    widget:counter(a,"Die erste Stufe liegt bei +4, die zweite bei −2. Die Breiten sind 2 min und 3 min.",
      "Zuerst +8 l, dann −6 l. Die Bilanz ist positiv."),
    fields:[...fields(a),choice("reason","Welche Auswertung zählt jede Bewegung?",{after:"Die Bilanz berechnen und ihren Betrag nehmen.",before:"Für jeden Zeitstreifen den Betrag nehmen, dann addieren.",inlet:"Nur die positiven Streifen zählen."},"before",
      {wrong:"In welcher Rechnung können sich Bewegungen in Gegenrichtung gegenseitig aufheben?"})],
    hint:"Die Beiträge lauten 2 · 4 und 3 · (−2). Für die Bewegung zählt jeder Liter, auch wenn er auf dem Rückweg ist.",
    solution:"Der Zufluss bringt 8 l. Der Abfluss nimmt 6 l. Die Bilanz ist 8 − 6 = 2 l. Durch den Querschnitt bewegen sich 8 + 6 = 14 l. Hier ist die bewegte Menge das Integral des Betrags der Rate."}]},
  {title:"Umgekehrte Reihenfolge",question:"Ein anderer Teich enthält anfangs 20 l. Durch eine einzige Leitung fließen zuerst zwei Minuten lang 3 l/min hinaus und danach vier Minuten lang 1 l/min hinein. Bestimme Bilanz mit Vorzeichen, bewegte Menge und Endbestand.",
    widget:counter(b,"Erst zwei Minuten mit −3, dann vier mit +1 in Litern pro Minute.",
      "Eine Abnahme von 6 l und eine Zunahme von 4 l ergeben eine negative Bilanz."),
    fields:[...fields(b),number("end","Endbestand",18,{unit:"l",wrong:"Addiere die vorzeichenbehaftete Bilanz zum Startwert 20 l."})],
    hint:"Zähle den ersten Abschnitt bei der Bilanz negativ. Die gesamte Bewegung ist immer nichtnegativ.",
    solution:"Es gehen 6 l hinaus und 4 l hinein. Die Bilanz beträgt −2 l, die Bewegung 10 l. Der Bestand sinkt von 20 auf 14 l und steigt dann auf 18 l."});
