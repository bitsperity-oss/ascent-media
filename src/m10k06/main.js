import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { secant } from "../../shared/math/models/rates.js";
import { secantView } from "../../shared/math/view/rates.js";
import { chart } from "../../shared/math/view/chart.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { label } from "../../shared/math/view/draw.js";

const path=quadratic(1,0,0),cooling=quadratic(-2,0,20);
function pair(f,g,axes,a,b,c,paper){
  return {paper,alt:"Quadratisches Modell mit zwei Messintervallen. Feste Stelle "+a+". Nach der Antwort erscheinen beide Sekanten.",
    paint({ctx,p,model}){
      chart(ctx,p,g,axes);
      parabola(ctx,p,g,f,{ink:p.ink,width:3});
      for(const [i,t] of [b,c].entries())secantView(ctx,p,g,secant(f.value,a,t),{
        through:model.done||model.assisted?1:0,ink:i?p.mark:p.other,triangle:false,dash:i?[8,7]:[],r:7});
      if(model.done)label(ctx,"zwei Sekanten",530,40,{color:p.mark,size:24});
    }};
}
shortTest({decoration:false,lead:"Ein Modell für den Ort in Metern lautet s(t) = t² mit der Zeit t in Sekunden.",
  steps:[{title:"Zwei verschieden lange Fenster",question:"Berechne beide mittleren Geschwindigkeiten. Jemand sagt, die zweite sei bereits die Momentangeschwindigkeit bei t = 2. Beurteile die Begründung.",
    ...pair(path,plane([1.5,3],[2,10],[80,68,565,239]),{xTitle:"t in s",yTitle:"s(t) in m",dx:.5,dy:2},2,3,2.1,"meadow"),
    fields:[number("wide","Von 2 bis 3 s",5,{unit:"m/s",wrong:"Berechne (3² − 2²)/(3 − 2)."}),
      number("thin","Von 2 bis 2,1 s","4,1",{unit:"m/s",wrong:"4,41 − 4 = 0,41 ist die Ortsänderung. Wie lange hat sie gebraucht?"}),
      choice("claim","Was folgt aus den beiden Ergebnissen?",{fit:"4,1 gilt exakt im Moment 2, weil eine Zehntelsekunde kurz ist.",no:"Beide sind Mittelwerte. Für den Moment braucht man das Verhalten bei beliebig kleinen Zeitabständen.",mid:"Der Durchschnitt beider Werte liefert den exakten Momentanwert."},"no",{wrong:"Auch die kürzere Messung benutzt zwei verschiedene Zeitpunkte."})],
    hint:"Teile jede Ortsänderung durch ihre eigene Dauer. Was verraten zwei feste Intervalle über noch kürzere?",
    solution:"(9 − 4)/1 = 5 m/s und (4,41 − 4)/0,1 = 4,1 m/s. Zwei feste Mittelwerte beweisen keinen Grenzwert. Das Modell liefert darüber hinaus für h ≠ 0 die Steigung [(2 + h)² − 4]/h = 4 + h. Diese nähert sich 4 m/s."}]},
  {title:"Das Wasser kühlt ab",question:"Im beobachteten Bereich gilt das Modell T(t) = 20 − 2t² in °C, t in Minuten. Bestimme die mittleren Änderungsraten links und rechts von Minute 1. Achte auf die Richtung.",
    ...pair(cooling,plane([.8,1.2],[17,19],[91,68,560,239]),{xTitle:"t in min",yTitle:"T in °C",dx:.1,dy:.5},1,.9,1.1,"tide"),
    fields:[number("before","Von 0,9 bis 1 min","-3,8",{unit:"°C/min",wrong:"T(0,9) = 18,38. Die Temperatur fällt in 0,1 Minuten."}),
      number("after","Von 1 bis 1,1 min","-4,2",{unit:"°C/min",wrong:"Ziehe T(1) von T(1,1) ab. Teile durch 0,1."}),
      choice("fast","Wo ist die Abkühlung pro Minute stärker?",{left:"Im ersten Intervall, weil −3,8 größer ist.",right:"Im zweiten Intervall, weil der Betrag der negativen Rate größer ist.",same:"In beiden gleich, da sie gleich lang sind."},"right",{wrong:"Eine stärkere Abnahme hat bei negativen Raten den größeren Betrag."})],
    hint:"Nutze für beide Zeitfenster Ende minus Anfang. Vergleiche anschließend, wie viel Temperatur in derselben Zeit verloren geht.",
    solution:"Die Temperaturen sind 18,38, 18 und 17,58 °C. Deshalb ergeben sich −0,38/0,1 = −3,8 °C/min und −0,42/0,1 = −4,2 °C/min. Rechts ist die Abnahme stärker."});
