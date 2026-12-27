import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { boxEditor } from "../../shared/math/tasks/boxplot.js";
const values=[1,2,2,3,5,6,6,8];
exercise({decoration:false,lead:"Wir zählen 1, 2, 2, 3, 5, 6, 6 und 8 Blüten pro Feld. Die Punkte oben zeigen alle acht Werte. Die fünf Marken darunter sind noch verstellt.",
  steps:[{title:"Richte die fünf Marken aus",question:"Ziehe die gelben Griffe oder nutze die Regler. Die Arme sollen bei Minimum und Maximum enden. Bestimme Q₁ und Q₃ mit den Halbmedianen. M bezeichnet den Median.",
    ...boxEditor(values,{min:0,max:10,start:[0,3,5,7,10],paper:"linen"}),
    fields:[number("iqr","Quartilsabstand",4,{wrong:"Lies die Breite der Box ab. Ziehe das untere Quartil vom oberen ab."}),
      number("range","Spannweite",7,{wrong:"Welche Differenz liegt zwischen der kleinsten und der größten Blütenzahl?"})],
    hint:"Teile zwischen 3 und 5. Bestimme in jeder der beiden Vierergruppen die Mitte. Der Median der ganzen Reihe liegt genau zwischen 3 und 5.",
    solution:"Das Minimum ist 1. In der unteren Hälfte liegen 2 und 2 in der Mitte, also ist Q₁ = 2. Der Median ist (3 + 5)/2 = 4. In der oberen Hälfte liegen 6 und 6 in der Mitte, also ist Q₃ = 6. Das Maximum ist 8. Die Box ist 6 − 2 = 4 breit, die Spannweite beträgt 8 − 1 = 7."}],
  ending:"Vier ist der Median, obwohl in keinem der acht Felder genau vier Blüten stehen."});
