import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { criticalRegion } from "../../shared/math/tasks/critical-region.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { criticalCounts } from "../../shared/math/models/binomial-test.js";
import { rejectionPlot } from "../../shared/math/view/rejection.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label } from "../../shared/math/view/draw.js";

const law=binomialLaw(20,.5),test=criticalCounts(law,.05,"both");
const mark=(a,b,paper,alt)=>criticalRegion(law,{left:{key:"a",label:"Links bis a",start:a},
  right:{key:"b",label:"Rechts ab b",start:b},alt,paper});
const rule=mark(0,20,"linen","Zwei Griffe. Oben wählst du den letzten Wert links, unten den ersten rechts. Beide Grenzen sind eingeschlossen.");
const observed=mark(5,15,"night","Voreingestellt sind die Verwerfungsbereiche bis 5 und ab 15. Stelle die beiden Ränder für den p-Wert ein.");
const plot=rejectionPlot(law,{max:.2,view:[83,53,617,197]});
const num=q=>decimal(100*q.number(),2);
function outer(v){
  const pair=rule.read(v);
  if(!pair)return "Die beiden Ränder überlappen sich. Lass die Mitte frei.";
  const {lower,upper}=pair.exact(law);
  if(lower.sub(test.budget).n>0n)return "Der linke Rand überschreitet sein Budget. Nimm die innerste linke Säule wieder heraus.";
  if(upper.sub(test.budget).n>0n)return "Der rechte Rand ist zu groß. Die Grenze rechts muss höher liegen.";
  if(pair.left<test.left||pair.right>test.right)return "Beide Summen sind zulässig. Mindestens einen der Ränder kannst du noch vergrößern.";
}
exercise({decoration:false,lead:"Betrachte dieselben Zahlen in einem zweiten, von Anfang an zweiseitig geplanten Test. 20 unabhängige Würfe mit fester Kopfchance p. H₀ lautet p = 0,5, H₁ lautet p ≠ 0,5. X zählt Kopf.",
  steps:[{tag:"Beide Ränder",title:"Jeweils höchstens 2,5 %",
    question:"Wähle die beiden größtmöglichen Randbereiche mit je höchstens 2,5 % unter H₀. Der obere Griff setzt die linke Grenze a, der untere die rechte Grenze b. Gib das gesamte Fehlerrisiko erster Art in Prozent auf zwei Nachkommastellen an und belege, warum keine weitere Säule passt.",
    widget:rule.widget,validate:outer,fields:[
      rounded("risk","Gesamtrisiko",num(test.risks.reject),{unit:"%",wrong:"Addiere beide Randsummen. Das vorgegebene Niveau ist nur eine obere Schranke."}),
      choice("bound","Prüfung der Nachbarwerte",{small:"Bei 6 und 14 sind die Einzelsäulen klein. Das reicht zur Entscheidung.",
        symmetry:"Bei fairer Münze muss die Summe immer genau 5 % sein.",
        next:"Bis 6 bzw. ab 14 wären es jeweils etwa 5,77 %. Schon jeder einzelne Rand wäre damit zu groß."},"next",
        {wrong:"Verschiebe die Griffe probeweise je eine Stelle zur Mitte. Prüfe danach wieder die richtigen Grenzen."})],
    hint:"Beginne an den äußeren Säulen. Nimm je eine Säule Richtung zehn hinzu, solange jede Randsumme bei höchstens 2,5 % bleibt.",
    solution:"Bis 5 und ab 15 betragen die Randsummen jeweils 21700/1048576 ≈ 2,0695 %. Bis 6 oder ab 14 läge der entsprechende Rand schon bei etwa 5,77 %. Beide Verwerfungsbereiche sind disjunkt. Das tatsächliche Risiko beträgt 43400/1048576 ≈ 4,14 %."},
    {tag:"Entscheidung",title:"Wo landet die Beobachtung?",
      question:"Beobachtet werden 16 Köpfe. Gib die kleinste und größte Kopfzahl an, bei der wir H₀ nicht verwerfen. Formuliere dann das Urteil des vorab geplanten Tests.",
      paper:"meadow",alt:"Zwei markierte Ränder von 0 bis 5 und von 15 bis 20. Der Punkt liegt bei 16.",
      paint({ctx,p}){
        plot.paint(ctx,p,test,{header:"Beobachtet   ·   16 Kopf",observe:16,display:false});
        label(ctx,"X ≤ 5   oder   X ≥ 15",380,342,{size:31,color:p.mark,weight:600});
      },
      fields:[number("first","Kleinste Zahl ohne Verwerfung",6,{wrong:"5 gehört noch zum linken Rand."}),
        number("last","Größte Zahl ohne Verwerfung",14,{wrong:"15 gehört bereits zum rechten Rand."}),
        choice("out","Entscheidung",{keep:"H₀ nicht verwerfen, da 16 nur im rechten Rand liegt.",
          reject:"H₀ verwerfen. Die Beobachtung spricht bei diesem Test gegen p = 0,5 und liegt auf der Seite vieler Köpfe.",
          odds:"Nach der Beobachtung ist H₀ mit 4,14 % Wahrscheinlichkeit wahr."},"reject",
          {wrong:"Es genügt, in einem der beiden Ränder zu landen. Das Risiko bezieht sich auf die Entscheidungsregel bei p = 0,5."})],
      hint:"Die Mitte ist das Komplement beider Ränder in den möglichen Kopfzahlen. Es gilt ein Oder.",
      solution:"Wir verwerfen H₀ bei 0 bis 5 oder 15 bis 20 Köpfen. Übrig bleiben 6 bis 14. Bei 16 verwerfen wir H₀ zugunsten der zweiseitigen Alternative. Die Daten deuten in Richtung p > 0,5."},
    {tag:"p-Wert",title:"Genau so weit von zehn entfernt",
      question:"Markiere für den zweiseitigen p-Wert zu 16 Köpfen alle Ergebnisse, die mindestens so weit vom Erwartungswert zehn entfernt sind. Bestimme den p-Wert in Prozent auf zwei Stellen und vergleiche ihn mit dem rechtsseitigen p-Wert.",
      widget:observed.widget,validate:v=>{
        const pair=observed.read(v);
        if(!pair||pair.left!==4||pair.right!==16)return "Der Abstand von 16 zu 10 ist sechs. Beginne an beiden Seiten genau sechs Stellen von der Mitte entfernt.";
      },
      fields:[rounded("pv","Zweiseitiger p-Wert",num(test.pValue(16)),{unit:"%",wrong:"Addiere beide Wahrscheinlichkeiten zu Abständen ab sechs."}),
        choice("why","Vergleich",{same:"Einseitig und zweiseitig geben immer denselben p-Wert.",
          twice:"Hier ist der zweiseitige p-Wert doppelt so groß. Die beiden disjunkten Ränder sind unter H₀ spiegelgleich.",
          all:"Man verdoppelt immer das Niveau von 5 %, egal wie viele Köpfe auftreten."},"twice",
          {wrong:"Welche Folgen entstehen, wenn du in jeder Folge mit mindestens 16 Köpfen Kopf und Zahl vertauschst?"})],
      hint:"Die voreingestellten Ränder gehören zur Entscheidungsregel. Der p-Wert verwendet die beobachtete Extremität. Zähle das Spiegelbild von 16 mit.",
      solution:"|X − 10| ≥ 6 bedeutet X ≤ 4 oder X ≥ 16. Die Summe ist 2 · 6196/1048576 ≈ 1,18 %. Genau eine Hälfte wäre der rechtsseitige p-Wert. Beide liegen unter 5 %. Die Testrichtung wurde vor dem Versuch bestimmt."}
  ]});
