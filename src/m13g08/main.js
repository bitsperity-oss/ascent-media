import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { coinTray } from "../../shared/math/material/coin-tray.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { criticalCounts } from "../../shared/math/models/binomial-test.js";
import { rejectionPlot } from "../../shared/math/view/rejection.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label } from "../../shared/math/view/draw.js";

const law=binomialLaw(5,.5),a=criticalCounts(law),b=criticalCounts(law,.05,"both");
const coins=coinTray([1,1,1,1,1]),cup=seedTray(6);
const seeds=binomialLaw(6,.5),c=criticalCounts(seeds,.05,"both");
const plot=rejectionPlot(seeds,{max:.34,step:.1,dx:1});
shortTest({decoration:false,lead:"Eine Münze fällt bei fünf unabhängigen Würfen fünfmal auf Kopf. Die Kopfchance p ist konstant. H₀ lautet p = 0,5. Das Niveau ist 5 %.",
  steps:[{title:"Zwei vorher festgelegte Fragen",
    question:"Test A sucht höhere Kopfchancen. Test B sucht Abweichungen in beide Richtungen mit je 2,5 % pro Rand. Bestimme für beide Tests die Wahrscheinlichkeit mindestens so extremer Ergebnisse unter H₀ als exakten Bruch. Welche Tests verwerfen H₀?",
    paper:"night",alt:"Fünfmal Kopf bei fünf Würfen.",
    paint({ctx}){coins(ctx,{title:"Fünf Würfe",foot:"K   Kopf"});},
    fields:[number("above","A · einseitiger p-Wert",String(a.pValue(5)),{wrong:"Beim einseitigen Test nach oben kann keine Kopfzahl größer als fünf sein. Zähle die Folgen mit fünf Köpfen."}),
      number("two","B · zweiseitiger p-Wert",String(b.pValue(5)),{wrong:"Im zweiten Test ist fünfmal Zahl ebenso extrem. Welche zwei Folgen zählen jetzt?"}),
      choice("test","Wer verwirft?",{both:"Beide Tests, weil die fünf Würfe gleich ausgefallen sind.",
        a:"Nur A. Das rechte Extrem passt in 5 %, aber keines der beiden Extreme in je 2,5 %.",
        none:"Keiner der Tests, weil fünf Würfe grundsätzlich zu wenig sind."},"a",
        {wrong:"Vergleiche bei A mit 5 % und bei B jede einzelne Randwahrscheinlichkeit mit 2,5 %."}),
      choice("timing","Wann ist die Wahl zulässig?",{before:"Die Richtung folgt aus der vorab festgelegten Frage.",
        after:"Nach den Würfen dürfen wir immer den kleineren p-Wert auswählen."},"before",
        {wrong:"Wenn du dich nach den Daten stets zur beobachteten Seite drehst, bei welchen Folgen würdest du dann wirklich verwerfen?"})],
    hint:"Fünf faire Würfe ergeben 2⁵ gleich wahrscheinliche Folgen. Welche davon gelten vor dem Versuch als mindestens so extrem wie fünf Köpfe?",
    solution:"A zählt nur fünf Köpfe. 1/32 = 3,125 % liegt unter 5 %, A verwirft. B zählt zusätzlich fünfmal Zahl. 2/32 = 1/16 = 6,25 % überschreitet 5 %. Auch jeder einzelne Rand ist zu groß für 2,5 %. Bei B wird H₀ nicht verworfen. Die Richtung erst nach dem Wurf auszuwählen würde den Fehler nicht wie geplant begrenzen."}]},
  {title:"Eine Schale bleibt leer",
    question:"Sechs unabhängige Samen mit derselben Keimchance p. Vor der Aussaat wird p = 0,5 gegen p ≠ 0,5 bei 5 % Niveau mit zwei gleichen Randbudgets getestet. Keiner keimt. Nenne die ebenso extreme Trefferzahl am anderen Ende, berechne den zweiseitigen p-Wert als exakten Bruch und entscheide.",
    widget:reveal({paper:"meadow",duration:2.4,alt:"Sechs Samen, kein Keimling.",
      explain:"Die beiden äußeren Säulen bei null und sechs tragen jeweils die Wahrscheinlichkeit 1/64.",
      paint({ctx,p,m,model}){
        if(!model.show){
          cup(ctx,380,176,603,Array(6).fill(0));
          label(ctx,"0 von 6 gekeimt",380,301,{size:35,color:p.ink,face:"Fraunces"});
          return;
        }
        plot.paint(ctx,p,c,{phase:t=>m.stagger(Math.abs(t.i-3),.25,0,.8),header:"Zwei Ränder",display:false});
        label(ctx,"1/64 + 1/64 = 1/32",380,318,{size:35,color:p.mark});
      }}),
    fields:[number("other","Gegenüberliegende Trefferzahl",6,{wrong:"Spiegle null am Erwartungswert von drei Treffern."}),
      number("both","Zweiseitiger p-Wert",String(c.pValue(0)),{wrong:"Zwei Folgen zählen. Wie viele gleich wahrscheinliche Folgen gibt es bei sechs Versuchen?"}),
      choice("decision","Urteil",{keep:"H₀ nicht verwerfen, da die Trefferzahl zu niedrig ist.",
        yes:"H₀ verwerfen. Jeder äußerste Wert hat unter H₀ eine Wahrscheinlichkeit unter 2,5 %.",
        proof:"Jetzt ist p = 0 bewiesen."},"yes",
        {wrong:"Die Richtung ist zweiseitig. Der Wert null kann das Kriterium erfüllen, ohne die wahre Chance festzulegen."})],
    hint:"Unterscheide die zwei äußeren Anzahlen von allen möglichen Folgen. Überlege, wie viele Folgen zu jeder der beiden Anzahlen gehören.",
    solution:"Zu null ist sechs das andere Extrem. Jede dieser beiden Folgen hat Wahrscheinlichkeit 1/64 = 1,5625 %. Der p-Wert beträgt 2/64 = 1/32 = 3,125 %. Hier verwerfen wir H₀. Sechs unabhängige Versuche genügen für diesen zweiseitigen Nachweis bei einem äußersten Ergebnis."});
