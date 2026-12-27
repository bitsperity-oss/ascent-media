import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { histMoments } from "../../shared/math/tasks/hist-moments.js";
import { histPick } from "../../shared/math/tasks/hist-pick.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { decimal } from "../../shared/math/view/plot.js";

const laws=[[10,.3],[20,.3],[10,.6]].map(([n,p])=>binomialLaw(n,p));
const last=binomialLaw(5,.5);
const texts=[
  ["Start","Zehn Töpfe, p = 0,3","Beginne mit n = 10. Wähle die höchste Säule per Tipp oder mit dem Regler. Stelle die Varianz ein. Wie viele Keimlinge erwarten wir?",
   "10 · 0,3 = 3. Die höchste Säule steht bei 3. Die Varianz ist 3 · 0,7 = 2,1. Die Standardabweichung ist √2,1 ≈ 1,45 Keimlinge."],
  ["Doppeltes n","Zwanzig Töpfe, p = 0,3","Nur die Zahl der Töpfe verdoppelt sich. Markiere den Modus, stelle die neue Varianz ein und gib an, was sich bei der Breite des Bandes ändert.",
   "Der Modus und der Mittelwert liegen beide bei 6. Die Varianz verdoppelt sich auf 20 · 0,3 · 0,7 = 4,2. Der Abstand zum Rand des Bandes wächst auf √4,2 ≈ 2,05. Er ist um den Faktor √2 größer als zuvor."],
  ["Doppeltes p","Zehn Töpfe, p = 0,6","Kehre zu zehn Töpfen zurück. Verdopple nur die ursprüngliche Keimchance. Markiere wieder Modus und Varianz. Welcher der beiden Versuche mit Erwartungswert 6 hat die größere Streuung?",
   "Bei zehn Töpfen und p = 0,6 ist der Modus 6. Der Mittelwert ist wieder 6. Die Varianz ist 6 · 0,4 = 2,4. Damit liegt σ bei etwa 1,55. Das Beet mit zwanzig Töpfen und p = 0,3 streut stärker. Bei gleichem np entscheidet der Faktor 1 − p."]];

function propose(law,i){
  const [tag,title,question,solution]=texts[i];
  const p=decimal(law.p.number()),n=law.n;
  return {tag,title,question,solution,...histMoments(law,{last:20,paper:["linen","meadow","tide"][i],
    alt:"Histogramm für "+n+" Versuche mit p = "+p+". Die Höhen lassen sich über den Modusregler einzeln ablesen. Ein Band zeigt den Abstand von einer Standardabweichung um den Mittelwert."}),
    fields:[[
      number("mean","Erwartete Anzahl",String(law.mean),{wrong:"Multipliziere die Zahl der Töpfe mit der Keimchance."}),
      choice("band","Breite im Vergleich zum Start",{double:"Doppelt so breit",root:"Um den Faktor √2 breiter",same:"Gleich breit"},"root",{wrong:"Das Band misst von μ − σ bis μ + σ. Wenn sich die Varianz verdoppelt, was geschieht mit der Wurzel?"}),
      choice("larger","Größere Standardabweichung",{few:"10 Töpfe mit p = 0,6",lots:"20 Töpfe mit p = 0,3",same:"Beide sind gleich breit."},"lots",{wrong:"In beiden Fällen ist np gleich 6. Vergleiche die übrigen Faktoren 1 − p."})
    ][i]],
    hint:"Bei n = "+n+" und p = "+p+" ist μ = n·p. Multipliziere μ nochmals mit der Gegenchance für die Varianz. Prüfe die Höhe der Säule in der Nähe von μ und beide Nachbarn."};
}
exercise({decoration:false,
  lead:"In jedem Beet keimen die Samen unabhängig mit derselben Chance p. Der Modus ist ein Wert mit größter Wahrscheinlichkeit. Nutze vorerst μ = n·p und Var(X) = n·p·(1 − p). Das Band reicht von μ − σ bis μ + σ mit σ = √Var(X). Im nächsten Film leiten wir die Formeln her.",
  steps:[...laws.map(propose),
    {tag:"Prüfstein",title:"Hat jedes Beet genau einen Modus?",question:"Bei fünf Plätzen mit p = 1/2 liegen zwei Balken gleichauf. Markiere unten alle Modi. Gib auch den Erwartungswert an. Muss der Mittelwert als Keimzahl auftreten können?",
      widget:histPick(last,{alt:"Unter dem Histogramm die Häufigkeitsgipfel anwählen. Die Wahrscheinlichkeiten in Zweiunddreißigsteln sind 1, 5, 10, 10, 5, 1."}),
      validate:({marks=[]})=>[...marks].sort((a,b)=>a-b).join(",")===last.modes.join(",")?null:"Zwei Nachbarn besitzen hier beide die größte Höhe 10/32. Wähle beide aus.",
      fields:[number("middle","Erwartungswert",String(last.mean),{wrong:"Fünfmal ein Halb ist keine ganze Zahl."}),
        choice("possible","Als Keimzahl möglich?",{yes:"Ja, ein Mittelwert ist immer ein Modus.",no:"Nein. Der Mittelwert liegt zwischen den beiden ganzzahligen Modi."},"no",{wrong:"Eine einzelne Zählung liefert nur ganze Zahlen."})],
      hint:"Die Werte 2 und 3 sind Spiegelbilder um 2,5. Vergleiche ihre Höhen mit den vier anderen.",
      solution:"Die Balken für 2 und 3 sind mit je 10/32 die höchsten. Es gibt beide Modi, während μ = 2,5 zwischen ihnen liegt. Ein einzelnes Beet kann niemals 2,5 Keimlinge zeigen."}
  ]});
