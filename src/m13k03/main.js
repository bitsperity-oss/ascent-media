import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { datumPair } from "../../shared/math/view/datum-pair.js";
import { table } from "../../shared/math/view/table.js";
import { mathLines } from "../../shared/math/view/math-lines.js";

const readings=[{name:"A",base:200,value:18},{name:"B",base:190,value:25}];
const visual=reveal({paper:"tide",duration:2.6,
  alt:"Zwei senkrechte Messlatten. A beginnt bei 2 m, B bei 1,9 m über dem Talstein. Die Teilstriche zählen ab der eigenen Nullmarke in Zentimetern.",
  explain:"Die Linien der Wasseroberflächen sind verlängert. A beginnt höher als B. Beide haben nun dieselbe Höhenachse.",
  paint({ctx,p,m,model}){datumPair(ctx,p,readings,{common:model.show?m.range(0,2):0});}});
exercise({decoration:false,lead:"Zwei Becken im Tal. Über ihrer eigenen Nullmarke zeigt Latte A 18 cm und Latte B 25 cm. Die Nullmarken liegen 2,00 m und 1,90 m über demselben Talstein. Behandle alle Angaben zunächst als exakt.",
  steps:[{tag:"Einheiten",title:"Zurück zum Talstein",
    question:"Ein Bericht nennt B höher, weil 25 größer ist als 18. Berechne zur Prüfung beide Wasserhöhen über dem Talstein.",
    widget:visual,
    fields:[number("a","Höhe A",2.18,{unit:"m",wrong:"18 cm sind 18 von 100 Teilen eines Meters. Wo beginnt A?"}),
      number("b","Höhe B",2.15,{unit:"m",wrong:"Bei B gehört der Zuschlag zur Marke 1,90 m. Setze beide Angaben zuerst in dieselbe Einheit."})],
    hint:"Stell dich auf die Höhe der Nullmarke. Die lokale Anzeige sagt, wie weit du von dort noch nach oben gehen musst.",
    solution:"A liegt bei 2 + 18/100 = 2,18 m, B bei 1,90 + 25/100 = 2,15 m. Die größere örtliche Anzeige kann zur niedrigeren Wasserfläche gehören."},
  {tag:"Vergleich",title:"Zwei Unterschiede wirken gegeneinander",
    question:"Rechne in Zentimetern. B zeigt lokal 7 cm mehr. Um wie viel höher beginnt A? Gib auch die Differenz der Wasserhöhen in der Reihenfolge A minus B an.",
    alt:"Die gestrichelten Linien zeigen die unterschiedlichen Nullmarken. Die Wasserstände werden bis zur Mitte verlängert.",
    paper:"meadow",paint({ctx,p,model}){datumPair(ctx,p,readings,{common:true,compare:model.done,caption:"Höhen über dem Talstein"});},
    fields:[number("zero","Nullmarke A minus Nullmarke B",10,{unit:"cm",wrong:"Vergleiche zuerst 200 und 190 cm."}),
      number("delta","Wasserhöhe A minus Wasserhöhe B",3,{unit:"cm",wrong:"Berücksichtige den Vorteil der Nullmarke und den Nachteil der lokalen Anzeige getrennt."}),
      choice("order","Was folgt daraus?",{b:"B liegt höher.",wet:"In A ist mehr Wasser.",a:"A liegt höher."},"a",
        {wrong:"Vergleiche die Vorzeichen. Über die Grundflächen und die Beckenböden wissen wir nichts."})],
    hint:"(200 + 18) − (190 + 25) lässt sich auch als (200 − 190) + (18 − 25) schreiben.",
    solution:"Die Nullmarke von A liegt 10 cm höher. Der örtliche Unterschied beträgt −7 cm. Es bleiben +3 cm für A. Daraus allein folgt keine Aussage über das Volumen."},
  {tag:"Wechsel",title:"Ein neuer gemeinsamer Bezug",
    question:"Der neue Bezugspunkt liegt 1,80 m über dem Talstein. Beide Wasserflächen bleiben unverändert. Berechne die beiden Höhen über dem neuen Bezugspunkt in cm und erkläre, was mit ihrer Differenz geschieht.",
    paper:"linen",alt:"A liegt bei 218 cm und B bei 215 cm über dem Stein. Der neue Bezugspunkt liegt bei 180 cm.",
    paint({ctx,p,model}){
      table(ctx,p,[["über Stein","A","B","Bezug"],["in cm",218,215,180]],{key:200,active:2,size:30});
      if(model.done)mathLines(ctx,p,{t:0},[[0,"(218 − 180) − (215 − 180) = 3"]],{y:256,h:98,size:34});
    },
    fields:[number("newA","A über dem neuen Bezugspunkt",38,{unit:"cm",wrong:"Der neue Nullpunkt liegt schon 180 cm über dem Stein."}),
      number("newB","B über dem neuen Bezugspunkt",35,{unit:"cm",wrong:"Verkürze auch die zweite Strecke um 180 cm."}),
      choice("why","Die Differenz …",{move:"sinkt ebenfalls um 180 cm.",same:"bleibt gleich, weil sich die beiden Abzüge aufheben.",local:"wird −7 cm, weil jetzt die örtlichen Angaben zählen."},"same",
      {wrong:"Schreibe (A − c) − (B − c) aus. Welches Vorzeichen hat das zweite c nach Auflösen der Klammern?"})],
    hint:"Eine Bezugshöhe verschiebt beide Zahlen um denselben Betrag. Sie bewegt das Wasser nicht.",
    solution:"38 cm und 35 cm. Für jeden gemeinsamen Wechsel gilt (A − c) − (B − c) = A − B. Deshalb bleibt die Differenz hier bei 3 cm."}],
  ending:"Beim nächsten Diagramm prüfe die Nullmarke. Vor dem Vergleich zweier Messreihen brauchst du außerdem passende Orte und Zeiten."});
