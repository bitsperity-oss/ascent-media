import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { compareLengths } from "../../shared/math/scenes/compare-lengths.js";

const see=(a,b,explain,half=false)=>reveal(compareLengths(a,b,explain,{half}));
exercise({decoration:false,steps:[
  {title:"Reicht es über die Mitte?",tag:"Hälfte",
    question:"Beide Bänder sind gleich lang. A soll zu 5/9 gefärbt werden, B zu 4/8. Welcher Farbabschnitt reicht über die Mitte hinaus? Begründe mit der Anzahl der Teile.",
    widget:see([5,9],[4,8],"Bei A reicht die Farbe bis zum fünften von neun Feldern und damit über die Hälfte. Bei B endet sie genau an der Hälfte.",true),
    fields:[choice("which","Über die Mitte hinaus",{b:"beide",a:"nur A",z:"nur B",n:"keiner"},"a",
      {wrong:"Achte auf den Unterschied zwischen genau bis zur Mitte und über die Mitte hinaus."}),
      choice("test","Woran merkst du das?",{more:"5 ist größer als 4.",double:"Zweimal fünf sind mehr als neun. Zweimal vier sind genau acht.",large:"Neuntel sind größer als Achtel."},"double",
      {wrong:"Verdopple die Anzahl der gefärbten Teile. Reicht das jeweils für genau ein Band oder für mehr?"})],
    hint:"Würde die Farbe zweimal genau auf das Band passen, wäre es eine Hälfte.",
    solution:"Zwei Kopien von 4/8 füllen ein Band genau. Zwei Kopien von 5/9 wären zehn Neuntel, also eines mehr als neun Neuntel. Schon die erste Kopie reicht über die Mitte."},
  {title:"Gleiche Einteilung",tag:"Nenner",
    question:"Für das nächste Paar färbst du 5/12 und 7/12. Wie viele Zwölftel fehlen dem kürzeren Abschnitt, bis beide gleich lang sind?",
    widget:see([5,12],[7,12],"Beide Bänder sind in Zwölftel geteilt. B reicht genau zwei dieser gleich langen Schritte weiter."),
    fields:[choice("gap","Unterschied",{one:"1/12",two:"2/12",all:"2/24"},"two",
      {wrong:"Miss den Abstand in den Abschnitten eines Bandes. Die Einteilung in zwölf bleibt dabei erhalten."})],
    hint:"Vom fünften Feld bis zum siebten. Jedes Feld ist ein Zwölftel lang.",
    solution:"Bei gleichem Nenner und gleich langem Band sind die Stücke gleich groß. Der Zähler entscheidet. Von fünf bis sieben fehlen zwei Stücke, also 2/12 oder 1/6."},
  {title:"Ein großer Nenner gewinnt immer?",tag:"Widerlegen",
    question:"Flo meint, mit größerem Nenner bekomme man immer mehr Stoff. Vergleiche 3/5 und 3/8 von gleich langen Bändern. Widerlegt der Vergleich Flos Regel?",
    widget:see([3,5],[3,8],"Drei Fünftel reichen weiter als drei Achtel. Bei gleicher Anzahl ist das einzelne Fünftel länger als das einzelne Achtel."),
    fields:[choice("claim","Vergleich",{yes:"3/5 ist größer. Die Regel ist widerlegt.",no:"3/8 ist größer. Die Regel stimmt hier.",same:"Die Anteile sind gleich."},"yes",
      {wrong:"Denke an ein ganzes Band. Schneidest du fünf Stücke oder acht gleich große Stücke daraus, wann ist eines davon länger?"}),
      choice("why","Ausschlaggebend ist",{n:"die gleiche Anzahl verschieden großer Teile.",d:"nur die größere Zahl unter dem Strich.",mix:"die Summe aus Zähler und Nenner."},"n",
      {wrong:"Was bleibt hier gleich? Was ändert sich an jedem einzelnen Stück?"})],
    hint:"Stelle zuerst nur 1/5 neben 1/8. Nimm dann von jeder Sorte drei Stücke.",
    solution:"Ein Achtel ist kürzer als ein Fünftel. Drei Achtel sind daher kürzer als drei Fünftel. Dieser eine Gegenfall genügt, weil Flo „immer“ gesagt hat. Die Regel für gleiche Zähler gilt hier, weil beide Zähler positiv sind."},
  {title:"Zwei verschiedene Einteilungen",tag:"Entscheiden",
    question:"Jetzt sind die Zähler verschieden und die Nenner auch. Nutze die Hälfte als Zwischenstation. Welcher Vergleich stimmt?",
    widget:see([5,12],[4,7],"Fünf Zwölftel enden links von der Mitte. Vier Siebtel reichen rechts darüber hinaus.",true),
    fields:[choice("middle","Ordne 5/12 und 4/7 ein",{a:"4/7 < 1/2 < 5/12",b:"5/12 < 1/2 < 4/7",c:"Beide liegen unter 1/2."},"b",
      {wrong:"Die weite Öffnung von < zeigt auf den größeren Wert. Vergleiche zweimal fünf mit zwölf und zweimal vier mit sieben."})],
    hint:"6/12 wären genau die Hälfte. Würden zwei Abschnitte von je 4/7 noch in ein einziges Band passen?",
    solution:"5/12 ist weniger als 6/12. 4/7 ist mehr als die Hälfte, weil 2 · 4 > 7. Deshalb ist 5/12 kleiner als 4/7, obwohl der Zähler größer ist."}
],ending:"Vergleiche gleich große Einheiten. Manchmal trennen schon eine Hälfte oder ein Ganzes zwei Brüche voneinander."});
