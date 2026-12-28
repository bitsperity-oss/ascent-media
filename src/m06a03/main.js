import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { baseCards,triads } from "../../shared/math/scenes/place-tags.js";
import { stock,places } from "../../shared/math/models/place-value.js";

const code=base=>stock([1,0,1],base);
const target=places(32,5,3).reverse().join("");
exercise({decoration:false,steps:[
  {title:"Eine Tüte für zwei",tag:"Zweier",
    question:"In diesem Lager kommen 2 Bohnen in jede Tüte und 2 Tüten in jeden Karton. Die linke 1 bedeutet einen Karton. Wie viele Bohnen sind allein in diesem Karton?",
    widget:reveal(baseCards(2,{explain:"Der Karton enthält zwei Tüten zu je zwei Bohnen. Dazu kommt rechts eine einzelne Bohne."})),
    fields:[number("box","Bohnen im Karton",4,{wrong:value=>value==="5"?"Die einzelne Bohne rechts liegt außerhalb des Kartons.":"Im Karton liegen zwei volle Tüten. Öffne beide im Kopf."})],
    hint:"Oben im Bild kannst du in den Karton schauen. In jeder grünen Tüte sind zwei Bohnen.",
    solution:"2 · 2 = 4 Bohnen sind im Karton. Dazu kommen keine losen Tüten und eine einzelne Bohne. Zusammen sind es "+code(2)+". Im Zweiersystem bedeutet 101 also fünf."},
  {title:"Ein Karton für fünf Tüten",tag:"Fünfer",
    question:"Jetzt passen 5 Bohnen in eine Tüte und 5 Tüten in einen Karton. Auf dem Zettel steht wieder 101. Wie viele Bohnen sind es diesmal insgesamt?",
    widget:reveal(baseCards(5,{explain:"Im Karton liegen fünf Tüten zu je fünf Bohnen. Außerhalb liegt eine einzelne Bohne."})),
    fields:[number("all","Alle Bohnen",code(5),{wrong:value=>value==="25"?"Der Karton stimmt. Welche Bohne liegt noch rechts?":"Die linke 1 steht für fünf volle Tüten. Die rechte 1 zählt genau eine Bohne."})],
    hint:"Die mittlere Null bedeutet, dass es keine weitere volle Tüte neben dem Karton gibt.",
    solution:"Ein Karton enthält 5 · 5 = 25 Bohnen. Eine weitere liegt rechts. Im Fünfersystem steht 101 für sechsundzwanzig."},
  {title:"Dein eigener Lieferschein",tag:"Packen",
    question:"Packe 32 Bohnen im Fünferlager. Bündle immer, sobald fünf zusammen sind. Gib nacheinander die Anzahl der Kartons, Tüten und einzelnen Bohnen als drei Ziffern ein.",
    widget:reveal(baseCards(5,{key:"label",explain:"Ein Karton, eine Tüte und zwei einzelne Bohnen. Die Stellen sind 25, 5 und 1 wert."})),
    fields:[numeral("label","Drei Ziffern",target,{base:5,placeholder:"□□□",wrong:"Zähle deinen Eintrag im Bild nach. Ein Karton enthält hier 25 Bohnen."})],
    hint:"Ein Karton enthält 25 Bohnen. Reichen die übrigen noch für eine Tüte?",
    solution:"Nach einem Karton bleiben 7 Bohnen. Die reichen für eine Tüte und 2 einzelne. Auf dem Zettel steht 112. Die Probe 25 + 5 + 2 = 32 stimmt."},
  {title:"Wieder im Zehnerlager",tag:"Zehner",
    question:"Nun passen zehn Bohnen in jede Tüte und zehn Tüten in jeden Karton. Warum steht die linke 1 in 101 jetzt für hundert?",
    widget:reveal(baseCards(10,{explain:"Zehn mal zehn Bohnen ergeben einen Hunderter. Die rechte Eins kommt noch dazu."})),
    fields:[choice("why","Vom Einzelnen zum Karton",{one:"Links steht immer hundert.",two:"Ich bündle zweimal zu je zehn.",add:"Ich nehme zweimal zehn dazu."},"two",
      {wrong:"Wie viele Tüten gibt es im Karton? Überlege dann, wie viele Bohnen in jeder dieser Tüten sind."})],
    hint:"Denk an die Kiste mit zwei Tüten. Diesmal ändert sich die Größe beider Verpackungen.",
    solution:"Einer, Zehner, Hunderter. Beim Wechsel nach links verzehnfacht sich der Wert einer Stelle. Im Zehnersystem bedeutet 101 deshalb "+code(10)+" Bohnen."},
  {title:"Ein Vorrat in Gedanken",tag:"Große Zahlen",
    question:"Das Zehnerlager wächst weiter. Für sehr große Zahlen fassen wir von rechts immer drei Stellen zusammen. Schreibe in Ziffern, was die Gärtnerin vorliest. „Eine Billion, zwei Milliarden und vierzig.“",
    widget:reveal(triads("",{key:"many",explain:"Eine Billion, zwei Milliarden, null Millionen, null Tausender und vierzig Einer."})),
    fields:[numeral("many","Die ganze Zahl",1002000000040,{wrong:"Lies von rechts in Dreiergruppen. Zwischen Milliarden und den letzten drei Ziffern liegen zwei ganze Gruppen aus Nullen."})],
    hint:"Jede Gruppe außer der ersten braucht drei Ziffern. Aus vierzig wird ganz rechts 040. Welche Gruppen sind leer?",
    solution:"1 002 000 000 040. Die Millionengruppe und die Tausendergruppe sind leer. Sie bekommen trotzdem je drei Nullen. Auch die 2 und die 40 brauchen in ihren Gruppen vorne Nullen."}
],ending:"Die Ziffern verraten die Menge erst zusammen mit der Regel, wie gepackt wird."});
