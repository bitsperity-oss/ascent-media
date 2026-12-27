import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { atLeastOne } from "../../shared/math/models/at-least-one.js";
import { missBars } from "../../shared/math/view/miss-bars.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,box } from "../../shared/math/view/draw.js";
import { packet } from "../../shared/math/material/packet.js";
import { greenhouse } from "../../shared/math/material/greenhouse.js";
import { frostStroke } from "../../shared/math/material/frost.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";

const house=greenhouse(),plan=atLeastOne(.95),r=plan.count(.2);
const candidates=[.24,.25,.26,.27].map(p=>plan.trial(10,p));
function garden({ctx},frost=false){
  house(ctx);
  if(frost){
    box(ctx,0,0,760,400,"#1544618c");
    for(let i=0;i<5;i++)frostStroke(ctx,[[20+i*151,400],[73+i*151,290],[38+i*151,183]],431+i);
  }
  box(ctx,466,60,265,261,"#fff9e6f5",17,"#6b4c29");
  label(ctx,frost?"Frost im Beet":"Ziel im Beet",598,115,{size:31,face:"Fraunces",max:228});
  label(ctx,frost?"10 %":"≥ 95 %",598,188,{size:52,color:"#9d401f",face:"Fraunces"});
  label(ctx,frost?"alle fallen aus":"mind. ein Keimling",598,263,{size:25,max:227});
}
exercise({decoration:false,lead:"Eine Gärtnerei will mit mindestens 95 % Chance wenigstens einen Keimling. In geschützten Beeten keimen die Samen unabhängig mit derselben Chance p.",steps:[
  {tag:"Modell",title:"Worauf kommt es an?",question:"Es gibt n Plätze mit je einem Samen. Welche Bedingung muss für die Bestellung gelten?",
    paint:frame=>garden(frame),alt:"Geschütztes Beet. Ziel ist eine Chance von mindestens 95 Prozent auf einen oder mehrere Keimlinge.",
    fields:[choice("model","Bedingung",{all:"pⁿ ≥ 0,95",mean:"n · p ≥ 0,95",miss:"(1 − p)ⁿ ≤ 0,05"},"miss",{wrong:"pⁿ erfasst lauter Treffer. Der Erwartungswert gibt eine mittlere Anzahl an. Welcher einzige Ablauf lässt die Schale leer?"}),
      choice("ind","Wo nutzen wir die Unabhängigkeit?",{add:"Beim Übergang von einer Chance zu ihrer Gegenchance.",times:"Beim Multiplizieren der Einzelchancen für das leere Beet."},"times",{wrong:"Ein Ereignis und sein Gegenereignis ergänzen sich bei jedem Modell zu 1."})],
    hint:"Überlege, wie groß die Wahrscheinlichkeit sein darf, dass kein einziger Platz grün wird.",
    solution:"Für das leere Beet müssen alle n Plätze scheitern. Die Unabhängigkeit ergibt die Chance (1−p)ⁿ. Dann ist 1 − (1−p)ⁿ ≥ 0,95 gleichbedeutend mit (1−p)ⁿ ≤ 0,05."},
  {tag:"Platz",title:"Die Keimchance steht fest",question:"Das vorhandene Saatgut keimt mit p = 0,2. Bestimme die reelle Grenze für n auf zwei Nachkommastellen und die kleinste ganze Zahl an Plätzen. Du kannst ln(…) verwenden.",
    widget:reveal({paper:"linen",alt:"Startgleichung für die Grenze. 0,8 hoch n ist gleich 0,05.",
      explain:"Die Gegenchance sinkt von rund 5,50 Prozent für 13 Samen auf 4,40 Prozent für 14.",
      paint({ctx,p,m,model}){
        if(!model.show){notation(ctx,p,[pow("0,8","n")," = 0,05"],380,200,{size:66});return;}
        missBars(ctx,p,plan,[11,12,13,14,15].map(n=>plan.trial(n,.2)),{max:.1,progress:i=>m.stagger(i,.28,0,1.3)});
      }}),
    fields:[measured("edge","Reelle Grenze",Math.log(.05)/Math.log(.8),{tolerance:.005,wrong:"Aus n · ln(0,8) = ln(0,05) folgt ein Quotient."}),
      choice("sign","Welche Richtung gilt?",{less:"n ≤ Grenze, weil 0,8 < 1",more:"n ≥ Grenze, weil ln(0,8) negativ ist"},"more",{wrong:"Bei einer Division durch eine negative Zahl dreht sich das Ungleichheitszeichen."}),
      number("n","Kleinste Anzahl",r.value,{wrong:"Eine Bestellung unterhalb der reellen Grenze verfehlt das Ziel."})],
    hint:"Der Logarithmus steigt. Nach dem Logarithmieren gilt n · ln(0,8) ≤ ln(0,05). Achte beim Teilen auf das Vorzeichen.",
    solution:"n ≥ ln(0,05) / ln(0,8) ≈ 13,43. Die Bestellung braucht 14 Plätze. Bei 13 bleiben 5,50 % für das leere Beet, bei 14 nur etwa 4,40 %."},
  {tag:"Saatgut",title:"Im zweiten Beet ist Platz für zehn",question:"Nun ist n = 10. Bestimme die kleinste zulässige Keimchance als Dezimalzahl auf fünf Nachkommastellen oder als Potenzterm. Der Anbieter liefert nur ganze Prozentstufen. Welche brauchst du mindestens?",
    widget:reveal({paper:"meadow",alt:"Ein Päckchen mit zehn Samen. Gesucht ist p.",
      explain:"Bei 25 Prozent ist die Restchance noch größer als fünf Prozent. Bei 26 Prozent ist sie kleiner.",
      paint({ctx,p,m,model}){
        if(!model.show){
          packet(ctx,190,201,{n:10,tag:"10",scale:1.41,angle:-.13});
          notation(ctx,p,[pow(parens("1 − p"),10)," ≤ 0,05"],517,203,{size:44,width:419});
          return;
        }
        missBars(ctx,p,plan,candidates,{max:.08,progress:i=>m.stagger(i,.31,0,1.4),name:t=>"p = "+Math.round(t.p*100)+" %"});
      }}),
    fields:[choice("root","Gleichwertige Bedingung",{reverse:"1 − p ≥ 0,05^(1/10)",good:"1 − p ≤ 0,05^(1/10)",other:"p ≥ 0,05^(1/10)"},"good",{wrong:"Auf [0,1] ist die zehnte Wurzel streng steigend. Unter der Potenz steht die Gegenchance."}),
      measured("bound","Kleinstes p zwischen 0 und 1",1-.05**.1,{tolerance:.000005,wrong:"Löse 1 − p ≤ 0,05^(1/10) nach p auf. Runde erst ganz am Ende."}),
      number("buy","Kleinste Stufe",plan.grid(10).value,{unit:"%",wrong:"Prüfe die höhere der beiden benachbarten Prozentstufen."})],
    hint:"Ziehe auf beiden Seiten die zehnte Wurzel. Die kleinste zulässige Trefferchance ist eins minus die größte zulässige Gegenchance.",
    solution:"Auf [0,1] gilt 1−p ≤ 0,05^(1/10), also p ≥ 1−0,05^(1/10) ≈ 0,25887. Bei zehn Samen reichen 25 % knapp nicht aus, denn 0,75¹⁰ ≈ 0,05631. Mit 26 % bleiben rund 0,04924."},
  {tag:"Empfehlung",title:"Vor der Bestellung",question:"Vergleiche die beiden geschützten Beete. Draußen vernichtet Frost mit 10 % Wahrscheinlichkeit die gesamte Aussaat. Ohne Frost gelten die bisherigen Bedingungen. Lässt sich draußen das Ziel durch mehr Samen erreichen?",
    paint:frame=>garden(frame,true),alt:"Im Freiland droht dem gesamten Beet ein gemeinsamer Ausfall mit zehn Prozent Wahrscheinlichkeit.",
    fields:[number("cap","Obergrenze in Prozent, selbst bei sicherem Keimen ohne Frost",90,{unit:"%",wrong:"Zum Erfolg muss der Frost ausbleiben."}),
      writing("advice","Empfehlung mit beiden Bestellungen und einer Begründung zur gemeinsamen Gefahr")],
    hint:"Erfolg ist eine Teilmenge des Ereignisses „kein Frost“. Warum lässt sich die gemeinsame Gefahr nicht für jeden Platz einzeln wegmultiplizieren?",
    criteria:["Ich nenne für beide geschützten Beete die kleinste passende Bestellung.","Ich unterscheide eine modellierte Chance von einer Erfolgsgarantie.","Ich begründe die Grenze von 90 % durch den gemeinsamen Ausfall und beurteile das 95-%-Ziel."],
    solution:"Geschützt wähle ich mindestens 14 Plätze bei 20 % Keimchance oder für zehn Plätze mindestens 26 % bei ganzen Prozentstufen. Beide überschreiten im Modell 95 %, können aber leer bleiben. Draußen verhindert ein einziges Ereignis jeden Erfolg. Dort gilt P(Erfolg) = 0,9 · [1−(1−p)ⁿ] ≤ 0,9. Keine zusätzliche Anzahl im selben Beet reicht aus."}
]});
