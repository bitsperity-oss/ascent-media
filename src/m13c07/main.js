import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term,writing } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { growth } from "../../shared/math/models/evolution.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve } from "../../shared/math/view/plot.js";
import { treeLine } from "../../shared/math/material/regrowth.js";
import { dot,line,label } from "../../shared/math/view/draw.js";
import { notation } from "../../shared/math/view/notation.js";

const r=growth("limited",.1,80),s=growth("logistic",.1,80),grove=treeLine(659);
const row=B=>[B,number("r"+B,"r bei "+B,r.rate(B),{wrong:"Nimm 10 % der freien Fläche."}),
  number("s"+B,"s bei "+B,s.rate(B),{wrong:"Die logistische Rate enthält auch den vorhandenen Bestand als Faktor."})];
const table=ledger({caption:"B in m²   ·   Raten in m² pro Woche",columns:["B","r(B)","s(B)"],rows:[row(0),row(40)],
  visual:{paper:"night",alt:"Zwei kreisförmige Versuchswiesen. Die erste ist offen, die zweite zur Hälfte vom Rand her bewachsen.",
    paint({ctx,p}){
      for(const [x,B] of [[199,0],[561,40]]){
        grove(ctx,x,171,139,B,80);
        label(ctx,"B = "+B+" m²",x,355,{size:31,color:p.ink});
      }
    }}});
const g=plane([0,80],[0,8.5],[84,58,586,249]);
function graphs({ctx,p}){
  chart(ctx,p,g,{dx:20,dy:2,xTitle:"B in m²",yTitle:"Rate in m²/Woche",size:21});
  curve(ctx,g,r.rate,p.other,{width:5.2});
  curve(ctx,g,s.rate,p.mark,{width:4.7,dash:[11,7]});
  for(const B of [0,40,80])for(const law of [r,s])
    dot(ctx,...g.point(B,law.rate(B)),6,p.glow,p.ink,2.4);
  label(ctx,"r    durchgezogen",226,365,{size:23,color:p.other});
  label(ctx,"s    gestrichelt",461,365,{size:23,color:p.mark});
}
exercise({decoration:false,lead:"B misst die bewachsene Fläche einer 80 m² großen Versuchswiese. Zwei Modelle liefern momentane Raten in m² pro Woche. Es gelten r(B) = 0,1(80 − B) und s(B) = 0,1 B(1 − B/80). Alle Messdaten in dieser Aufgabe sind erfunden.",
  steps:[{tag:"Modell",title:"Kann die leere Wiese anfangen?",
    question:"Fülle die Tabelle für beide Startbestände. Der Bewuchs soll sich in einem der Versuche ausschließlich aus vorhandenen Pflanzen ausbreiten. Welche Regel passt zu dieser Annahme?",
    ...table,
    fields:[choice("source","Ursprung des Zuwachses",{
      inside:"s braucht vorhandene Pflanzen. r sagt selbst bei leerer Wiese Zuwachs voraus und benötigt dann eine Quelle wie Ansaat von außen.",
      both:"Beide Regeln erfordern vorhandene Pflanzen, weil in beiden ein B vorkommt.",
      other:"r benötigt vorhandene Pflanzen. s lässt die leere Fläche von selbst wachsen."},"inside",
      {wrong:"Vergleiche, was bei B = 0 von jedem Produkt übrig bleibt."})],
    hint:"Bei 40 m² ist der freie Anteil ein Halb. Bei null ist zwar die ganze Fläche frei, aber der Faktor B kann einen Zuwachs verhindern.",
    solution:"Bei B = 0 ergeben sich r = 8 und s = 0, bei 40 dagegen r = 4 und s = 2. Der logistische Bestand bleibt bei null, solange keine Pflanzen hinzukommen. Der erste Ansatz muss auch einen Zustrom von außen zulassen."},
    {tag:"Vergleich",title:"Wo trennen sich die Regeln?",
      question:"Berechne die Differenz d(B) = r(B) − s(B) als Term in B. Wo ist ihr Betrag auf dem Intervall von 0 bis 80 am größten? Begründe, warum eine Messung bei 80 die Modelle nicht trennt.",
      paint:graphs,paper:"linen",alt:"Auf dem Bestandsintervall von 0 bis 80 sind eine fallende Gerade r und eine nach unten geöffnete Parabel s gezeichnet.",
      fields:[term("d","d(B)","B","(80-B)^2/800",{wrong:"Nutze 1 − B/80 = (80 − B)/80. Klammere in der Differenz 0,1(80 − B) aus."}),
        number("best","Größter Unterschied bei B =",0,{unit:"m²",wrong:"Je größer die freie Fläche ist, desto größer wird ihr Quadrat."}),
        choice("goal","Am Ziel",{null:"80 ist für beide ein Gleichgewicht. Beide sagen dort Rate null voraus.",fast:"s wächst dort besonders schnell, denn B ist maximal.",lag:"Beide Bestände müssen 80 nach gleich langer Zeit erreichen."},"null",
          {wrong:"Setze 80 in beide rechten Seiten ein. Ein gemeinsames Gleichgewicht legt die übrigen Raten noch nicht fest."})],
      hint:"Die Differenz ist ein positives Vielfaches des Quadrats der freien Fläche. Überlege, wo die freie Fläche am größten ist.",
      solution:"d(B) = (80 − B)²/800 ist auf [0, 80] nichtnegativ und fällt dort von 8 auf null. Die größten Unterschiede gibt es anfangs bei leerer Wiese. Bei 80 sagen beide Modelle keinen Nettozuwachs voraus."},
    {tag:"Messung",title:"Der Messfehler bleibt",
      question:"Du darfst nur mit B = 40 oder B = 60 beginnen. Die Geräte weichen um höchstens 0,3 m² pro Woche von der jeweiligen momentanen Rate ab. Berechne die beiden Raten bei 60 und wähle den Start, der unter dieser Annahme eine eindeutige Unterscheidung garantiert.",
      alt:"Um jeden Modellwert ist beidseitig ein Fehler von bis zu 0,3 zugelassen. Ab wann überlappen sich die Bereiche?",
      paper:"meadow",paint({ctx,p}){
        for(const [i,name] of ["r(B)","s(B)"].entries()){
          const y=95+143*i,ink=i?p.mark:p.other;
          notation(ctx,p,[name,"− 0,3    ≤    Messwert    ≤",name,"+ 0,3"],380,y,{size:36,width:666,ink});
          line(ctx,[[59,y+43],[701,y+43]],p.grid,2);
        }
        label(ctx,"Fehlergrenzen einschließlich der Randwerte",380,350,{size:25,color:p.ink});
      },
      fields:[number("r60","r(60)",2,{wrong:"Rechne mit 20 m² Restfläche."}),
        number("s60","s(60)","1,5",{wrong:"Der freie Anteil ist 1/4. Welcher Faktor steht vor der Klammer?"}),
        choice("site","Sichere Unterscheidung",{a:"Bei 40. Zwei Fehlerbreiten zusammen bleiben kleiner als der Abstand der Raten.",
          b:"Bei 60. Der Abstand der Raten ist größer als eine einzelne Fehlerbreite.",both:"Bei beiden. Verschiedene Modellwerte genügen."},"a",
          {wrong:"Vergleiche den oberen Rand des niedrigeren Bereichs mit dem unteren Rand des höheren. Beide Fehler wirken auf den Abstand."})],
      hint:"Die beiden möglichen Messbereiche reichen je 0,3 in Richtung des anderen Werts. Ein gemeinsamer Randpunkt würde schon für Mehrdeutigkeit reichen.",
      solution:"Bei 60 erwarten wir 2 und 1,5. Die Bereiche von 1,7 bis 2,3 und von 1,2 bis 1,8 überlappen. Bei 40 sind die Bereiche von 3,7 bis 4,3 und von 1,7 bis 2,3 getrennt. Nur 40 garantiert die Unterscheidung, sofern eines der Modelle gilt."},
    {tag:"Urteil",title:"Die Probe liefert 2,2",
      question:"Bei B = 40 liest du 2,2 m² pro Woche ab. Verfasse eine kurze Empfehlung. Welche Regel passt unter der Fehlerschranke, und was ist mit dieser Einzelmessung noch nicht bewiesen? Nenne eine sinnvolle weitere Beobachtung.",
      paint:graphs,paper:"tide",alt:"Bei B = 40 erwartet die Gerade vier und die Parabel zwei. Der Messwert liegt bei 2,2.",
      fields:[writing("opinion","Deine Empfehlung")],
      criteria:["Ich vergleiche die Abstände 0,2 und 1,8 mit der Schranke 0,3 und entscheide unter den genannten Annahmen.",
        "Ich unterscheide Verträglichkeit an einer Stelle von einem Beweis für alle Bestände.",
        "Ich nenne eine weitere Beobachtung mit Begründung, etwa wiederholte Messungen bei kleinerem Bestand oder eine Kontrolle der Ansaat."],
      hint:"Vergleiche absolute Abstände. Was würde eine andere, ungetestete Rate bedeuten, die ebenfalls den Wert zwei bei 40 liefert?",
      solution:"2,2 liegt um 0,2 neben der logistischen Rate und um 1,8 neben r. Damit ist nur s mit dieser Messung und der Fehlergrenze vereinbar. Andere Gesetze könnten an derselben Stelle ebenfalls passen. Ich würde bei kleinem, bekanntem Bestand weitere Raten messen und den Eintrag von Samen kontrollieren, weil die Modelle sich dort stark unterscheiden."}
  ]});
