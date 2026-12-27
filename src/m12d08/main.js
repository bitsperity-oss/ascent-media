import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { equation } from "../../shared/math/tasks/equation.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { stream,currents } from "../../shared/math/models/streams.js";
import { confluence } from "../../shared/math/scenes/confluence.js";
import { currentPanels } from "../../shared/math/view/current-panels.js";
import { label } from "../../shared/math/view/draw.js";
import { notation } from "../../shared/math/view/notation.js";

const pond=confluence(512),symbols=["a","b"];
const volume=(a,b,t)=>currents([stream([0,t],[a])],[stream([0,t],[b]),-1]);
const rates=volume(6,4,3);
const widget=afterAnswer(adjust,{paper:"meadow",duration:5,
  controls:[{key:"a",label:"Hinein",min:0,max:10,start:4,format:v=>v+" l/min"},
    {key:"b",label:"Hinaus",min:0,max:10,start:2,format:v=>v+" l/min"}],
  alt:"Zwei getrennte Leitungen an einem Teich. Regler für Zufluss und Abfluss.",
  describe:({a,b})=>a+" Liter pro Minute hinein und "+b+" Liter pro Minute hinaus.",
  paint({ctx,p,m,model}){
    const {a,b}=model.positions;
    pond(ctx,p,m.reduced?0:m.t,[{name:"a",rate:a},{name:"−b",rate:-b}],
      {caption:model.done?"Netto   +2 l/min":"Netto   ?"});
  }});
exercise({decoration:false,lead:"Zwei getrennte Leitungen arbeiten gleichzeitig mit konstanten Raten. a ist der Zufluss, b der Betrag des Abflusses, beide in Litern pro Minute. Es gibt keine weiteren Zu- oder Abflüsse.",
  steps:[{tag:"Modell",title:"Zwei Zähler am selben Teich",
    question:"Der Teich gewinnt pro Minute 2 Liter. Durch die beiden Öffnungen zusammen bewegen sich 10 Liter pro Minute. Gib zu jeder Messung eine Gleichung mit a und b an.",
    paper:"linen",alt:"Zwei Messwerte. Die Änderung pro Minute ist zwei Liter. Die gesamte Bewegung pro Minute ist zehn Liter.",
    paint({ctx,p}){
      for(const [i,t] of ["Netto","Beide Öffnungen"].entries()){
        label(ctx,t,380,55+180*i,{size:31,color:p.ink});
        notation(ctx,p,i?"10 l/min":"+2 l/min",380,127+180*i,{size:57,ink:i?p.other:p.mark});
      }
    },
    fields:[equation("net","Gleichung zur Änderung","a-b=2",{symbols,wrong:"b ist ein positiver Betrag. Der Teich verliert ihn."}),
      equation("gross","Gleichung zur Bewegung","a+b=10",{symbols,wrong:"Beide Öffnungen messen bewegtes Wasser, auch bei entgegengesetzter Richtung."})],
    hint:"Bei der ersten Gleichung gehören die Vorzeichen zur Richtung. Bei der zweiten zählt jeder durchgeflossene Liter positiv.",
    solution:"a − b = 2 und a + b = 10. Der Unterschied der beiden Messungen ist 2b, denn aus −b wird +b."},
  {tag:"Konstruktion",title:"Stelle beide Leitungen ein",
    question:"Erfülle mit beiden Reglern zugleich a − b = 2 und a + b = 10. Gib an, was beim Addieren der beiden Gleichungen übrig bleibt und warum die Lösung eindeutig ist.",
    widget,validate:({a=4,b=2})=>{
      const s=volume(a,b,1);
      if(!s.net.signed.equals(2))return "Die Bilanz beträgt "+s.net.signed+" l/min. Prüfe die Differenz.";
      if(!s.gross.equals(10))return "Die Differenz stimmt. Die Summe ist aber "+s.gross+" l/min. Wie ändert sich beides, wenn du beide Regler um eins erhöhst?";
    },
    fields:[equation("add","Summengleichung ohne b","2a=12",{symbols,wrong:"Addiere linke und rechte Seiten getrennt. Welche Variable fällt weg?"}),
      choice("unique","Eindeutigkeit",{one:"Die Bilanz allein legt a und b fest.",both:"Die Summengleichung legt a fest. Einsetzen legt dann b fest.",knob:"Die Regler lassen nur ganze Zahlen zu. Darum muss die Lösung eindeutig sein."},"both",
        {wrong:"Suche zum Vergleich zwei andere Zahlen mit Differenz zwei. Welche zweite Information wird gebraucht?"})],
    hint:"Addiere die Gleichungen. Stelle zuerst den Zufluss ein und bestimme dann den Abfluss aus der Differenz.",
    solution:"2a = 12 ergibt a = 6. Dann b = 4. Beide sind zulässig. Die Probe 6 − 4 = 2 und 6 + 4 = 10 bestätigt den einzigen Entwurf, auch für beliebige reelle Raten."},
  {tag:"Rückbezug",title:"Drei Minuten später",
    question:"Beide Leitungen bleiben drei Minuten bei 6 hinein und 4 hinaus. Bestimme Zuwachs und Bewegung in Litern. Ein zweites Paar führt 5 hinein und 3 hinaus. Wieviel bewegt es in derselben Zeit? Was sieht ein reiner Nettozähler?",
    paper:"meadow",alt:"Drei Minuten konstante Raten. Die beiden ersten Bilder zeigen den Zufluss sechs und den Abfluss minus vier. Das letzte zeigt die resultierende Rate zwei.",
    paint({ctx,p}){
      currentPanels(ctx,p,[{s:rates.parts[0],title:"a"},{s:rates.parts[1],title:"−b",ink:p.mark},
        {s:rates.net,title:"Netto",ink:p.ink}],{range:[-5,7]});
      label(ctx,"Höhen in l/min   ·   Zeit in min",380,372,{size:24,color:p.ink});
    },
    fields:[number("change","Zuwachs beim ersten Paar",String(rates.net.signed),{unit:"l",wrong:"Multipliziere die Nettorate mit der Dauer."}),
      number("first","Bewegung beim ersten Paar",String(rates.gross),{unit:"l",wrong:"Summiere beide positiven Beträge vor dem Multiplizieren mit der Dauer."}),
      number("second","Bewegung beim zweiten Paar",String(volume(5,3,3).gross),{unit:"l",wrong:"Die neue Summe pro Minute ist 5 + 3."}),
      choice("meter","Nettozähler",{same:"Er zeigt für beide Paare dieselbe Rate. Daraus allein ist die Gesamtbewegung nicht rekonstruierbar.",abs:"Der Betrag der Nettorate verrät die gesamte Bewegung.",more:"Beim ersten Paar zeigt der Nettozähler mehr an, weil dort mehr hineinfließt."},"same",
        {wrong:"Welchen Wert hat 5 − 3 im Vergleich zu 6 − 4?"})],
    hint:"Vergleiche erst a − b, dann a + b. Was verliert man, wenn man beide Ströme schon vor dem Bilden der Beträge verrechnet?",
    solution:"Zuwachs 3 · 2 = 6 l. Beim ersten Paar bewegen sich 3 · 10 = 30 l, beim zweiten 3 · 8 = 24 l. Beide haben netto +2 l/min. Das Integral des Betrags der Nettorate ergibt hier nur 6 l. Für die Gesamtbewegung musst du die Beträge an den beiden Öffnungen getrennt erfassen."}]});
