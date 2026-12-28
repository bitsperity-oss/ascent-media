import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { matrix } from "../../shared/math/tasks/matrix.js";
import { faces,pairs,sum } from "../../shared/math/models/outcomes.js";
import { recordsOf } from "../../shared/math/models/contingency.js";
import { diceTable } from "../../shared/math/view/dice-table.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const both=pairs(),first=p=>p[0]===6;
const record=k=>recordsOf(both,first,p=>sum(p)===k);
const seven=record(7),eight=record(8);
const table=diceTable();
function compare(k){
  const data=record(k);
  return ({ctx,p,model})=>{
    table.paint(ctx,p,{select:(a,b)=>a+b===k,fade:a=>model.done&&a!==6 ? .23 : 1});
    for(const [i,t] of ["alle Paare","erste Sechs"].entries()){
      const y=65+i*173;
      notation(ctx,p,t,578,y,{size:31});
      notation(ctx,p,frac(model.done?i?data.both:data.b:"?",i?6:36),577,y+81,{size:33,ink:i?p.mark:p.other});
    }
  };
}
exercise({decoration:false,
 lead:"Zwei faire Würfel fallen unabhängig voneinander. A heißt „der erste Würfel zeigt 6“, B heißt „die Summe ist 7“. Bleiben auch diese Ereignisse unabhängig?",
 steps:[{tag:"Paare",title:"Zeige B und bestimme den Schnitt",question:"Markiere alle Paare mit Summe sieben. Die Zeile beschreibt den ersten, die Spalte den zweiten Würfel. Wie viele Paare erfüllen A? Welche deiner Markierungen gehören auch zu A?",
  widget:matrix({rows:faces,rowName:"Erster Würfel",colName:"Zweiter Würfel",title:"Markiere die Paare zur Summe 7",
    describe:v=>"Markiert "+v.length+" · davon in der letzten Zeile "+v.filter(a=>a.startsWith("6,")).length}),
  validate:({selected=[]})=>{
    for(const key of selected){
      const pair=key.split(",").map(Number);
      if(sum(pair)!==7)return "Das Paar ("+pair.join(" | ")+") ergibt "+sum(pair)+". Markiere nur Paare mit Summe sieben.";
    }
    if(selected.length!==seven.b)return "Prüfe jede der sechs Zeilen. Zu jeder ersten Augenzahl gibt es genau eine passende zweite.";
  },
  fields:[number("a","Anzahl der Paare in A",seven.a,{wrong:"Zum ersten Würfel mit Sechs sind alle sechs zweiten Augenzahlen möglich."}),
    number("cross","Anzahl der Paare in A ∩ B",seven.both,{wrong:"Welche Augenzahl ergänzt die Sechs zu sieben?"})],
  hint:"Beginne mit (1 | 6). Erhöhe die erste Zahl um eins und verkleinere die zweite um eins.",
  solution:"Sechs Paare haben Summe sieben. Die letzte Zeile enthält die sechs Möglichkeiten mit einer ersten Sechs. Nur (6 | 1) erfüllt beide Bedingungen."},
 {tag:"Zwei Tests",title:"Zwei Tests für dieselbe Frage",question:"Gib die Wahrscheinlichkeiten als Brüche an. Vergleiche den Schnitt mit dem Produkt und prüfe zusätzlich P(B | A).",
  paper:"linen",paint:compare(7),alt:"Sechs Paare mit Summe 7. In der Zeile zur ersten Sechs liegt genau eines davon.",
  fields:[
    number("both","P(A ∩ B)",String(seven.p(0,0)),{wrong:"Ein gemeinsames Paar unter 36 gleich wahrscheinlichen Paaren."}),
    number("product","P(A) · P(B)","1/36",{wrong:"Jedes Ereignis für sich hat sechs günstige unter 36 möglichen Fällen."}),
    number("given","P(B | A)",String(seven.givenRow(0,0)),{wrong:"Beschränke dich auf die letzte Zeile. Dort gibt es nur sechs Paare."}),
    choice("test","Urteil",{same:"Unabhängig. Der Anteil für B unter A bleibt 1/6.",touch:"Abhängig, weil ein Paar beide Ereignisse erfüllt.",fair:"Unabhängig, weil das für alle Ereignisse mit fairen Würfeln gilt."},"same",{wrong:"Der Schnitt muss bei Unabhängigkeit genau so groß sein wie das Produkt. Ein gemeinsames Ergebnis ist zulässig."})],
  hint:"Vergleiche P(B | A) mit P(B). Die Produktprobe folgt, wenn du beide Seiten mit P(A) multiplizierst.",
  solution:"P(A ∩ B) = 1/36. Das Produkt ist (6/36) · (6/36) = 1/36. Außerdem ist P(B | A) = 1/6 = P(B). Die Kenntnis der ersten Sechs ändert die Chance auf sieben nicht."},
 {tag:"Summe 8",title:"Eine einzige Zahl ändert sich",question:"C bedeutet nun „Summe 8“. Prüfe P(C) und P(C | A) an denselben Würfeln. Was sagt das über die neue Ereigniskombination?",
  paper:"tide",paint:compare(8),alt:"Paare zur Summe acht. Die erste Zeile hat keinen Treffer, die letzte einen.",
  fields:[number("all","P(C)",String(eight.p(2,0)),{wrong:"(1 | 7) ist unmöglich. Zähle die übrigen Treffer."}),
    number("row","P(C | A)",String(eight.givenRow(0,0)),{wrong:"In der letzten Zeile gehört (6 | 2) zu C."}),
    choice("case","Urteil",{a:"Unabhängig, weil die Würfel dieselben sind.",b:"Abhängig. Mit der ersten Sechs ist die Chance auf acht größer.",c:"Abhängig. Mit der ersten Sechs ist die Chance kleiner."},"b",{wrong:"Schreibe 1/6 als Sechsunddreißigstel und vergleiche die Zähler."})],
  hint:"Betrachte zuerst alle 36 Paare und dann nur die sechs Paare in der letzten Zeile.",
  solution:"Fünf Paare haben Summe acht. P(C) = 5/36. Unter A gilt P(C | A) = 1/6 = 6/36. Die Ereignisse A und C sind abhängig, obwohl die Würfel selbst unabhängig fallen."}
 ]});
