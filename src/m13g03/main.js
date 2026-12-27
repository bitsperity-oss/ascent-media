import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { criticalRegion } from "../../shared/math/tasks/critical-region.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { criticalCounts } from "../../shared/math/models/binomial-test.js";
import { coinTray } from "../../shared/math/material/coin-tray.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { decimal } from "../../shared/math/view/plot.js";

const law=binomialLaw(20,.5),test=criticalCounts(law);
const bits=[1,1,1,0,1,1,0,1,1,1,0,1,1,1,1,1,1,1,0,1],k=bits.reduce((s,v)=>s+v);
const tray=coinTray(bits);
const construction=criticalRegion(law,{right:{key:"r",label:"Verwerfen ab r",start:20},
  alt:"Verteilung der Kopfzahl unter der Nullhypothese. Die Marke schließt jede Säule ab der gewählten Anzahl ein."});
const observation=criticalRegion(law,{paper:"tide",right:{key:"cut",label:"Ab dieser Kopfzahl zählen",start:10},
  alt:"Markiere für den p-Wert die beobachtete Kopfzahl und alle größeren Zahlen."});
const answer=q=>decimal(100*q.number(),2);
const coins=reveal({paper:"night",duration:2.1,alt:"Kopf als K, Zahl als Z. K K K Z K, K Z K K K, Z K K K K, K K K Z K.",
  explain:"Vier Zahl und sechzehn Kopf, damit mindestens fünfzehn Köpfe.",
  paint({ctx,m,model}){tray(ctx,{title:"20 unabhängige Würfe",
    emphasis:i=>model.show&&!bits[i]?1-.67*m.stagger(i,.04,.32,.8):1,
    foot:model.show?"16 Kopf   ·   4 Zahl":"K   Kopf       Z   Zahl"});}});
exercise({decoration:false,lead:"Für jeden von 20 unabhängigen Würfen sei p die gleiche Wahrscheinlichkeit für Kopf. Wir prüfen H₀ mit p = 0,5 gegen H₁ mit p > 0,5. X zählt die Köpfe.",
  steps:[{tag:"Grenze",title:"So weit nach links wie zulässig",
    question:"Wir verwerfen H₀ ab r Köpfen. Ziehe die Marke von rechts zur kleinsten Grenze, für die das Risiko unter H₀ höchstens 5 % beträgt. Vergleiche auch r − 1. Trage beide Risiken in Prozent auf zwei Nachkommastellen ein.",
    widget:construction.widget,validate:v=>{
      const r=construction.read(v).right;
      if(r<test.right)return "Der markierte Rand ist zu groß. Vergleiche seine gesamte Wahrscheinlichkeit mit 5 %.";
      if(r>test.right)return "Die Bedingung ist erfüllt. Kannst du die nächste Säule links noch dazunehmen?";
    },
    fields:[rounded("actual","Risiko ab r",answer(test.risks.reject),{unit:"%",wrong:"Addiere alle Säulen ab der gewählten Grenze. Die Anzeige nennt bereits den Prozentwert."}),
      rounded("before","Risiko ab r − 1",answer(test.nextRight),{unit:"%",wrong:"Gehe um eine Kopfzahl nach links, lies die neue Summe ab und stelle danach die gesuchte Grenze wieder ein."}),
      choice("direction","Wieso ist r minimal?",{middle:"Eine ganze Zahl ist immer die Mitte der Verteilung.",
        more:"Jede kleinere Grenze enthält auch den ganzen Rand ab r − 1. Der hat schon mehr als 5 %.",
        single:"Die Säule an der Grenze ist kleiner als 5 %. Das allein genügt."},"more",
        {wrong:"Welche Ergebnisse gehören bei kleineren Grenzen weiterhin zum Verwerfungsbereich?"})],
    hint:"Der Regler nennt die erste eingeschlossene Säule. Suche zwei Nachbarwerte, bei denen die Summe von über 5 % auf höchstens 5 % springt.",
    solution:"Ab 15 beträgt das Risiko 21700/1048576 ≈ 2,07 %. Ab 14 wären es bereits 60460/1048576 ≈ 5,77 %. Jede kleinere Grenze vergrößert den Rand weiter. Also gehören die Kopfzahlen 15 bis 20 zum Verwerfungsbereich."},
  {tag:"Würfe",title:"Die Regel steht fest",
    question:"Zähle die Köpfe im Protokoll und wende die festgelegte Regel an. Was darfst du aus dem Ergebnis schließen?",
    widget:coins,fields:[number("x","Beobachtete Kopfzahl",k,{wrong:"Zähle K. Du kannst auch alle Z von 20 abziehen."}),
      choice("verdict","Urteil",{keep:"H₀ nicht verwerfen, da die Trefferzahl noch kleiner als 20 ist.",
        reject:"H₀ verwerfen. Die Beobachtung spricht bei diesem Test für p > 0,5. Ein Irrtum bleibt möglich.",
        certain:"Die Würfe beweisen, dass diese Münze nicht fair sein kann."},"reject",
        {wrong:"Vergleiche die Kopfzahl mit der Grenze einschließlich des Grenzwerts. Kann eine faire Münze dieselbe Folge zeigen?"})],
    hint:"Die Regel hängt nur von der Zahl der Köpfe ab. Prüfe, ob das Ergebnis im markierten rechten Bereich liegt.",
    solution:"16 von 20 sind Kopf. Weil 16 ≥ 15, verwerfen wir H₀ zugunsten der einseitigen Alternative. Die Folge ist auch unter H₀ möglich. Die Entscheidung ist kein Beweis für eine manipulierte Münze."},
  {tag:"Beobachtung",title:"Die andere Randsumme",
    question:"Wähle jetzt den Bereich für den einseitigen p-Wert zu 16 Köpfen. Gib den p-Wert in Prozent auf zwei Nachkommastellen an. Warum ist er hier kleiner als das tatsächliche Risiko erster Art?",
    widget:observation.widget,validate:v=>{
      if(observation.read(v).right!==k)return "Beginne bei der beobachteten Kopfzahl selbst und behalte alles rechts davon.";
    },
    fields:[rounded("tail","p-Wert",answer(test.pValue(k)),{unit:"%",wrong:"Der p-Wert enthält die Trefferzahlen ab der Beobachtung. Prüfe, welche Säule hier die erste ist."}),
      choice("why","Vergleich",{alpha:"Das Niveau sinkt automatisch mit jedem zusätzlichen Kopf.",
        exact:"Der p-Wert zählt nur die einzelne Folge im gezeigten Protokoll.",
        less:"Beim Risiko zählen 15 bis 20. Beim p-Wert zu 16 fehlt die positive Wahrscheinlichkeit für genau 15."},"less",
        {wrong:"Schreibe die beiden Mengen von Kopfzahlen auf. Bei welcher beginnt die Summe einen Schritt später?"})],
    hint:"Der p-Wert richtet sich nach dem beobachteten Ergebnis, das Risiko nach der vorherigen Regel. Beide Rechnungen verwenden p = 0,5.",
    solution:"P₀(X ≥ 16) = 6196/1048576 ≈ 0,59 %. Das ist weniger als das tatsächliche Risiko von rund 2,07 %, weil die Säule bei 15 fehlt. Das vorab gesetzte Niveau bleibt 5 %."}
  ]});
