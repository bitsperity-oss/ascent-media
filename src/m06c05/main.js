import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { pourPair } from "../../shared/math/scenes/pour-pair.js";

exercise({decoration:false,steps:[
  {title:"Eine Vorhersage vor dem Gießen",tag:"Schätzen",
    question:"Alles Wasser aus dem rechten Becher kommt in den linken. Nichts geht verloren. Mina zählt oben und unten zusammen und erhält 2/5 l. Kann die Summe stimmen?",
    widget:reveal(pourPair([1,2],[1,3],{guess:[2,5],
      explain:"Die Markierung bei 2/5 liegt unter dem ursprünglichen halben Liter. Beim Eingießen steigt der Wasserstand auf 5/6."})),
    fields:[choice("guess","Die wirkliche Menge ist …",{below:"kleiner als 2/5 l.",same:"genau 2/5 l.",above:"größer als 2/5 l."},"above",
      {wrong:"Vergleiche nur den linken Becher mit dem Ergebnis auf dem Zettel."}),
      choice("why","Welcher Gedanke genügt?",{join:"Oben stehen zwei Einsen. Das ergibt zwei.",half:"Schon ein halber Liter ist mehr als 2/5 l. Es kommt noch Wasser dazu.",top:"Der Becher fasst einen Liter."},"half",
        {wrong:"Nur eine der Aussagen schließt 2/5 l als Ergebnis aus."})],
    hint:"Zwei Fünftel liegen unter der Hälfte. Welcher Wasserstand wäre nach dem Eingießen sogar höher als vorher?",
    solution:"2/5 l sind 4/10 l. Ein halber Liter sind 5/10 l. Der linke Becher enthält schon mehr als die angebliche Summe. Mehr Wasser kann den Stand hier nur erhöhen."},
  {title:"Eine Skala für beide Becher",tag:"Messen",
    question:"Wie viele Sechstel sind ein halber Liter und ein Drittelliter? Gib die Summe als Bruch in Sechsteln an.",
    widget:reveal(pourPair([1,2],[1,3],{refine:true,
      explain:"Die zusätzlichen Striche teilen den Liter in Sechstel. Drei und zwei Sechstel ergeben fünf Sechstel."})),
    fields:[number("half","Anzahl der Sechstel in 1/2 l",3,{wrong:"Sechs gleich große Abschnitte ergeben einen Liter. Du brauchst die Hälfte."}),
      number("third","Anzahl der Sechstel in 1/3 l",2,{wrong:"Drei gleiche Gruppen von Sechsteln ergeben den ganzen Liter."}),
      writtenFraction("sum","Gesamtmenge in Litern",5,6,{denominator:6,wrong:"Zähle nur die Sechstel zusammen. Die Einheit bleibt dieselbe."})],
    hint:"Teile jede Hälfte in drei und jedes Drittel in zwei Abschnitte.",
    solution:"1/2 l = 3/6 l und 1/3 l = 2/6 l. Zusammen sind es 5/6 l. Bis zum ganzen Liter fehlt nur ein Sechstel."},
  {title:"Klappt die Regel bei gleichen Nennern?",tag:"Gegenprobe",
    question:"Jetzt steht in beiden Bechern je ein Viertelliter. Minas Regel liefert 2/8 l. Finde die wirkliche Summe als vollständig gekürzten Bruch. Was ist an ihrer Rechnung falsch?",
    widget:reveal(pourPair([1,4],[1,4],{guess:[2,8],explain:"Der zweite Viertelliter hebt den Stand von einem Viertel auf die Hälfte. Zwei Achtel sind nur ein Viertel."})),
    fields:[writtenFraction("actual","Summe in Litern",1,2,{simplest:true,wrong:"Zwei gleich große Viertel. Was ergibt sich nach dem Kürzen?"}),
      choice("reason","Fehlerstelle",{again:"Sie verdoppelt den Nenner. Dadurch zählt sie plötzlich halb so große Teile.",half:"Sie muss statt der Zähler nur die Nenner addieren.",small:"Bei kleinen Brüchen geht Addieren nicht."},"again",
        {wrong:"Stell dir ein Viertel und ein Achtel am selben Becher vor. Welcher Schritt ist kürzer?"})],
    hint:"2/8 sind genauso viel wie 1/4. Wo wäre dann der zweite Viertelliter geblieben?",
    solution:"1/4 l + 1/4 l = 2/4 l = 1/2 l. Aus den Vierteln dürfen hier keine Achtel werden. Für Achtel müssten wir jede Portion zu 2/8 umschreiben. Dann ergäbe sich 4/8 l."}
],ending:"Ein Überschlag kann eine Summe widerlegen. Die passende gemeinsame Einteilung erklärt, welche Summe richtig ist."});
