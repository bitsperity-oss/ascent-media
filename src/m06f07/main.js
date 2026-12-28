import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { writtenDecimal } from "../../shared/math/tasks/written-decimal.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { working } from "../../shared/math/scenes/working.js";
import { frac,parens } from "../../shared/math/view/notation.js";

const sign=(answer,wrong)=>choice("sign","Welche Vorhersage passt?",{pos:"Positiv",zero:"Null",neg:"Negativ"},answer,
  {wrong});
function trace(rows,alt,explain){
  return reveal({...working(rows,{height:rows.length===4?444:370,alt,explain}),requireAnswer:true});
}
exercise({decoration:false,steps:[
  {title:"In welche Hälfte fällt die Summe?",tag:"Addieren",
    question:"Du startest bei −3/4 und gehst 0,5 nach rechts. Auf welcher Seite der Null bleibst du? Schreibe das Ergebnis als Dezimalzahl.",
    widget:trace([
      [["−",frac(3,4),"+","0,5"],"Start und Weg"],
      [["−",frac(3,4),"+",frac(2,4)],"Viertel"],
      [["−",frac(1,4),"=","−0,25"],"Rest links"]
    ],"Minus drei Viertel plus null Komma fünf.","Ein Weg von zwei Vierteln nach rechts gleicht nur zwei der drei Viertel aus."),
    fields:[sign("neg","Von −3/4 bis null ist es weiter als ein halber Schritt."),writtenDecimal("sum","Summe","-0,25",{wrong:"0,5 sind zwei Viertel. Wie viele Viertel fehlen dann noch bis null?"})],
    hint:"Von −0,75 aus brauchst du 0,75 bis zur Null. Wie weit reicht ein halber Schritt?",
    solution:"−3/4 + 0,5 = −3/4 + 2/4 = −1/4 = −0,25. Die Wege zeigen in verschiedene Richtungen. Der längere bestimmt hier das Vorzeichen."},
  {title:"Eine Abkühlung zurücknehmen",tag:"Abziehen",
    question:"Von −0,4 sollst du die Änderung −3/5 abziehen. Welche Richtung hat der Rückweg? Berechne −0,4 − (−3/5).",
    widget:trace([
      [["−0,4","−",parens(["−",frac(3,5)])],"Änderung abziehen"],
      [["−",frac(2,5),"+",frac(3,5)],"zurück"],
      [[frac(1,5),"=","0,2"],"rechts von null"]
    ],"Minus null Komma vier minus die negative Zahl drei Fünftel.","Die Gegenzahl von minus drei Fünfteln ist plus drei Fünftel."),
    fields:[sign("pos","Rückwärts zu −3/5 geht es um 0,6 nach rechts. Reicht das über die Null?"),number("diff","Differenz","1/5",{wrong:"Von −0,4 geht es 0,6 nach rechts. Prüfe den Abstand zur Null."})],
    hint:"Ein Fünftel sind zwei Zehntel. Ziehe eine negative Zahl ab, indem du ihre Gegenzahl addierst.",
    solution:"−0,4 entspricht −2/5. Dazu kommen auf dem Rückweg 3/5. Wir landen bei +1/5. Die Probe 1/5 + (−3/5) = −2/5 passt."},
  {title:"Dreimal eine halbe Stunde zurück",tag:"Malnehmen",
    question:"Der Pegel ändert sich gleichmäßig um −2/3 cm pro Stunde. Wo stand er vor 1,5 Stunden im Vergleich zu jetzt? Berechne (−1,5) · (−2/3).",
    widget:trace([
      [["(−1,5)","·",parens(["−",frac(2,3)])],"zwei Minuszeichen"],
      [[frac(3,2),"·",frac(2,3)],"Beträge"],
      [[frac(6,6),"=",1],"kürzen"]
    ],"Minus eineinhalb mal minus zwei Drittel.","Zwei negative Faktoren ergeben ein positives Produkt. Drei Halbe und zwei Drittel sind Kehrwerte."),
    fields:[sign("pos","Wenn der Pegel gleichmäßig sinkt, stand das Wasser früher höher."),number("product","Höhenunterschied",1,{unit:"cm",wrong:"Eine halbe Stunde zurück bringt dich um ein Drittel Zentimeter höher. Wie weit bringen dich drei halbe Stunden?"})],
    hint:"Schreibe −1,5 als −3/2. Überlege, was bei einer Abnahme passiert, wenn du zurückgehst.",
    solution:"Das Wasser stand um 1 cm höher. Die beiden Faktoren sind negativ. Ihre Beträge 3/2 und 2/3 sind Kehrwerte, ihr Produkt ist 1."},
  {title:"Welcher Faktor fehlt?",tag:"Teilen",
    question:"Berechne (−3/5) : 0,4. Welche Multiplikation prüft deinen Quotienten? Das Zeichen □ steht für dein Ergebnis.",
    widget:trace([
      [["−",frac(3,5),":","0,4"],"Auftrag"],
      [["−",frac(3,5),"·",frac(5,2)],"Kehrwert"],
      [["−",frac(3,2),"=","−1,5"],"Quotient"],
      [["−1,5 · 0,4 = −0,6"],"Probe"]
    ],"Minus drei Fünftel geteilt durch null Komma vier.","Der negative Quotient mal dem positiven Teiler ergibt wieder minus drei Fünftel."),
    fields:[sign("neg","Welche Art von Zahl ergibt beim Multiplizieren mit der positiven Zahl 0,4 ein negatives Produkt?"),number("ratio","Quotient","-3/2",{wrong:"Ersetze 0,4 durch 2/5. Wie oft passt der Betrag von zwei Fünfteln in drei Fünftel?"}),
      choice("test","Probe",{a:"□ · (−3/5) = 0,4",b:"□ · 0,4 = −3/5",c:"□ · (−0,4) = −3/5"},"b",
        {wrong:"Multipliziere das Ergebnis mit genau der Zahl, durch die du geteilt hast."})],
    hint:"Mit einer positiven Zahl multipliziert, muss dein Ergebnis negativ bleiben. Der Kehrwert von 2/5 ist 5/2.",
    solution:"−3/5 : 2/5 = −3/5 · 5/2 = −3/2. Das ergibt −1,5. Probe mit dem Teiler 0,4 ergibt −0,6. Ein negativer Teiler würde das Vorzeichen des Quotienten umkehren."},
  {title:"Welche Null stört?",tag:"Nullfälle",
    question:"Prüfe die drei Divisionen durch Multiplikation. A ist 0 : (−2), B ist (−2) : 0 und C ist 0 : 0.",
    widget:trace([
      ["0 : (−2)      (−2) : 0      0 : 0"],
      ["A    0 · (−2) = 0","nur null passt"],
      ["B    ? · 0 = −2","keine Zahl"],
      ["C    ? · 0 = 0","jede Zahl"]
    ],"A ist null durch minus zwei. B ist minus zwei durch null. C ist null durch null.","Nur A hat eine eindeutige Lösung. Bei B passt kein Faktor. Bei C passt jede Zahl."),
    fields:[number("a","A   0 : (−2)",0,{wrong:"Welche Zahl mal minus zwei gibt null?"}),
      choice("b","B   (−2) : 0",{one:"Ergebnis 0",none:"Kein Faktor mal 0 ergibt −2.",all:"Jeder Faktor passt."},"none",{wrong:"Kannst du durch Multiplizieren mit null eine negative Zahl erhalten?"}),
      choice("c","C   0 : 0",{all:"Jede Zahl mal 0 ergibt 0. Es fehlt ein eindeutiges Ergebnis.",one:"Nur 0 passt.",none:"Kein Faktor passt."},"all",{wrong:"Probiere nacheinander 0, 1 und −2 als Faktor vor der Null."})],
    hint:"Für jede Probe gilt „gesuchter Faktor mal Teiler ist gleich Dividend“. Der Teiler steht rechts vom Geteiltzeichen.",
    solution:"0 : (−2) = 0 ist eindeutig. Bei (−2) : 0 gibt es keine passende Zahl. Bei 0 : 0 passen alle Zahlen als Faktor. Keiner dieser letzten beiden Ausdrücke ist als Division definiert."}
],ending:"Bei einer Summe spielen Richtung und Länge zusammen. Bei Produkt und Quotient entscheiden für Zahlen ungleich null die beiden Vorzeichen. Durch null teilen geht nie."});
