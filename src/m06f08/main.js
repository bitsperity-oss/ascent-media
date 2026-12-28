import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { markedTerm } from "../../shared/math/scenes/marked-term.js";
import { working } from "../../shared/math/scenes/working.js";
import { pow,parens } from "../../shared/math/view/notation.js";

const square=bracket=>({
  tag:bracket?"Mit Klammer":"Ohne Klammer",
  title:bracket?"Was wird mitgenommen?":"Die Zahl unter der Hochzahl",
  question:(bracket?"Lies (−2)². Hier gehört die Klammer zur Basis.":"Lies −2². Potenzieren kommt vor dem Bilden der Gegenzahl.")+
    " Die Basis ist die Zahl, die als Faktor wiederholt wird. Schreibe die Potenz in Gedanken aus.",
  widget:reveal({...markedTerm(bracket?{
    parts:["(","−","2",")","²"],marks:[[0,3,"Basis −2"],[4,4,"Hochzahl"]],
    start:[pow(parens("−2"),2),"=","?"],finish:"(−2) · (−2) = 4",
    alt:"Minus zwei in Klammern, hoch zwei.",explain:"Die Klammer fasst das Minus und die Zwei zu einem Faktor zusammen."
  }:{
    parts:["−","2","²"],marks:[[0,0,"Gegenzahl"],[1,2,"Potenz"]],
    start:["−",pow(2,2),"=","?"],finish:"−(2 · 2) = −4",
    alt:"Minus zwei hoch zwei, ohne Klammer.",explain:"Nur die Zwei wird quadriert. Danach wird die Gegenzahl gebildet."
  }),requireAnswer:true}),
  fields:[number("base","Basis der Potenz",bracket?-2:2,{wrong:bracket?"Nimm alles in der Klammer als einen Faktor.":"Hier steht das Minus außerhalb der Potenz."}),
    choice("write","Ausgeschrieben",{minus:"−(2 · 2)",double:"(−2) · (−2)",sum:"(−2) + (−2)"},bracket?"double":"minus",
      {wrong:"Quadrieren bedeutet, dieselbe Basis zweimal als Faktor hinzuschreiben. Wo steht das Minus?"}),
    number("value","Wert des ganzen Terms",bracket?4:-4,{wrong:bracket?"Multipliziere zwei negative Faktoren.":"Berechne zuerst das Quadrat der Zwei. Bilde dann die Gegenzahl."})],
  hint:bracket?"Lies die Klammer als ein Päckchen und schreibe dieses zweimal mit einem Malpunkt dazwischen.":"Sprich „Gegenzahl vom Quadrat von zwei“.",
  solution:bracket?"Die Klammer nimmt das Minus mit. Die Basis ist −2. Als Produkt steht dort (−2) · (−2) = 4.":"Die Basis ist 2. Die Potenz 2² ist 4. Das einzelne Minus vor der Potenz bewirkt erst danach die Gegenzahl. −2² = −(2 · 2) = −4."
});

exercise({decoration:false,steps:[square(false),square(true),
  {title:"Der scheinbare Gleichstand",tag:"Ausnahme",
    question:"Wiederhole den Vergleich mit Hochzahl drei. Haben beide Rechnungen jetzt denselben Wert? Prüfe auch −0² und (−0)².",
    widget:reveal({...working([
      [["−",pow(2,3),"   und   ",pow(parens("−2"),3)]],
      ["−(2 · 2 · 2) = −8","Minus davor"],
      ["(−2) · (−2) · (−2) = −8","drei Faktoren"],
      ["−0² = (−0)² = 0","Null"]
    ],{height:396,alt:"Vergleich von minus zwei hoch drei mit und ohne Klammer.",
      explain:"Im Produkt aus drei negativen Faktoren bleibt nach dem ersten Paar ein negativer Faktor übrig."}),requireAnswer:true}),
    fields:[number("left","−2³",-8,{wrong:"Multipliziere dreimal die Zwei als Faktor. Setze das Minus vor das Ergebnis."}),
      number("right","(−2)³",-8,{wrong:"Die ersten zwei Faktoren ergeben vier. Es bleibt noch eine negative Zwei."}),
      choice("zero","Mit der Null",{same:"Beide Quadratterme haben den Wert null.",opposite:"Das eine Ergebnis ist positiv, das andere negativ.",never:"Null darf man nicht potenzieren."},"same",
        {wrong:"Bei Hochzahl zwei gibt es zwei Faktoren. Null mal null ist null, auch die Gegenzahl von null ist null."})],
    hint:"Zähle, wie viele Minuszeichen im jeweiligen Produkt vorkommen. Welche davon kannst du paarweise zusammenfassen?",
    solution:"−2³ = −(2 · 2 · 2) = −8 und (−2)³ = 4 · (−2) = −8. Bei null ist sogar die Gegenzahl wieder null. Für jede positive ganze Hochzahl ergeben beide Schreibweisen mit Basis null den Wert null."},
  proof({title:"Hundertundein Faktoren",tag:"Beweis",
    question:"Begründe für jede positive ganze Hochzahl, wann die Potenz einer negativen Zahl positiv und wann sie negativ ist. Entscheide damit über (−2)¹⁰¹. Ordne die passenden Karten oder schreibe selbst.",
    cards:{
      identity:{text:"Bei ungerader Anzahl bleibt genau ein negativer Faktor ohne Partner. Das Ergebnis ist negativ.",needs:["begin"]},
      only:{text:"Ein Minus links im Term bleibt immer erhalten, auch bei einer geraden Anzahl negativer Faktoren.",error:"Schon (−2)² = 4 zeigt, dass das Minus nicht immer bleibt."},
      begin:{text:"Die Faktoren lassen sich der Reihe nach zu Paaren zusammenfassen. Jedes Paar hat ein positives Produkt.",needs:["known"]},
      known:{text:"Eine Potenz mit negativer Basis enthält so viele gleiche negative Faktoren, wie die Hochzahl angibt."},
      result:{text:"Bei 101 Faktoren sind das 50 Paare und ein einzelner negativer Faktor. Das Ergebnis ist negativ.",needs:["identity"]},
      same:{text:"Bei gerader Anzahl gehen alle Faktoren in Paaren auf. Ihr Produkt ist positiv.",needs:["begin"]}},
    hint:"Betrachte zuerst zwei Faktoren, dann drei. Was ändert sich, wenn zwei weitere Faktoren dazukommen?",
    criteria:["Ich habe erklärt, was die Hochzahl als Anzahl gleicher Faktoren bedeutet.",
      "Ich habe mit Paaren negativer Faktoren begründet, was bei gerader und bei ungerader Hochzahl passiert.",
      "Ich habe die 101 Faktoren in 50 Paare und einen verbleibenden Faktor zerlegt und das Vorzeichen bestimmt."],
    solution:"Zwei negative Faktoren ergeben zusammen ein positives Produkt. Bei gerader Hochzahl gehen alle Faktoren in Paaren auf. Bei ungerader Hochzahl bleibt ein negativer Faktor übrig. Bei Hochzahl eins steht er allein. 101 = 2 · 50 + 1, also ist (−2)¹⁰¹ negativ."})
],ending:"Erst die Basis lesen, dann die Hochzahl. Bei einer negativen Basis entscheidet die Anzahl der Faktoren über das Vorzeichen. Ein Minus vor der fertigen Potenz verlangt ihre Gegenzahl."});
