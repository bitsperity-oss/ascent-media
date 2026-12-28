import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { working } from "../../shared/math/scenes/working.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { frac as f,parens as brackets,tint } from "../../shared/math/view/notation.js";

const page=(rows,alt,explain)=>reveal(working(rows,{height:rows.length*113,size:42,alt,explain}));
const factor=x=>tint(x,"#8d3613");
const reduced=(id,title,a,b,wrong)=>writtenFraction(id,title,a,b,{simplest:true,wrong});
exercise({decoration:false,steps:[
  {title:"Kleine Zahlen zuerst",tag:"Faktoren",
    question:"Zwölf Gefäße fassen je 5/18 Liter. Durch welche größtmögliche ganze Zahl kannst du die 12 und die 18 vorab teilen? Wie viele Liter sind das insgesamt? Gib das Ergebnis als gekürzten Bruch an.",
    widget:page([
      [[12,"·",f(5,18),"=","?"],"in Litern"],
      [[f([factor(6),"·",2,"·",5],[factor(6),"·",3])],"beide mit 6"],
      [[f([2,"·",5],3),"=",f(10,3)],"durch 6 kürzen"]
    ],"Zwölf mal fünf Achtzehntel.","Zerlege zwölf und achtzehn in Produkte. Der gemeinsame Faktor sechs verschwindet aus Zähler und Nenner."),
    fields:[number("both","Größter gemeinsamer Teiler",6,{wrong:"Schreibe die Teiler von 12 auf. Welche davon teilen auch 18 ohne Rest?"}),
      reduced("value","Gesamtmenge in Litern",10,3,"Schreibe die 12 als 12/1 und bilde das Produkt. Es muss etwas mehr als drei Liter ergeben.")],
    hint:"6/18 wären genau ein Drittel. Mit zwölf Gefäßen wären das vier Liter. Hier liegt jeder Inhalt knapp darunter.",
    solution:"12 · 5/18 = (6 · 2 · 5)/(6 · 3). Teile das ganze Produkt oben und das ganze Produkt unten durch 6. So bleiben 10/3 Liter. Das sind 3 Liter und noch 1/3 Liter."},
  {title:"Eineinhalb mal so viel",tag:"Gemischt",
    question:"Für ein Rezept brauchst du 4/9 kg Mehl. Du backst die eineinhalbfache Menge. Schreibe 1 ½ als einen Bruch und berechne den Bedarf. Kürze beide Brüche vollständig.",
    widget:page([
      [[[1,f(1,2)],"·",f(4,9),"=","?"],"in Kilogramm"],
      [[f(3,2),"·",f(4,9),"=",f([3,"·",4],[2,"·",9])],"1 + 1/2"],
      [[f([1,"·",2],[1,"·",3]),"=",f(2,3)],"durch 3 und 2"]
    ],"Eineinhalb mal vier Neuntel.","Drei Halbe mal vier Neuntel. Kürze drei mit neun und zwei mit vier."),
    fields:[reduced("mixed","Eineinhalb als Bruch",3,2,"Ein Ganzes enthält schon zwei Hälften. Eine weitere Hälfte kommt dazu."),
      reduced("product","Mehl in Kilogramm",2,3,"Das Rezept und ein halbes Rezept sind 4/9 kg und weitere 2/9 kg.")],
    hint:"Schreibe die gemischte Zahl als Summe. Ein Ganzes sind zwei Halbe. Als nächstes kannst du oben und unten gleichzeitig durch 3 und dann durch 2 teilen.",
    solution:"1 ½ = 2/2 + 1/2 = 3/2. Das Produkt 3/2 · 4/9 hat den Zähler 3 · 4 und den Nenner 2 · 9. Kürzen durch 3 und 2 ergibt 2/3 kg. Zur Probe passt 4/9 + 2/9 = 6/9."},
  {title:"Division vor dem Kürzen umschreiben",tag:"Quotient",
    question:"Welche Multiplikation hat denselben Wert wie 7/12 : 14/9? Rechne den Quotienten aus und kürze vollständig.",
    widget:page([
      [[f(7,12),":",f(14,9),"=","?"],"geteilt durch"],
      [[f(7,12),"·",f(9,14)],"Kehrwert"],
      [[f([1,"·",3],[4,"·",2]),"=",f(3,8)],"durch 7 und 3"],
      [[f(3,8),"·",f(14,9),"=",f(7,12)],"Probe"]
    ],"Sieben Zwölftel geteilt durch vierzehn Neuntel.","Nur den Teiler umkehren. Es bleiben drei Achtel. Das Ergebnis mal vierzehn Neuntel ergibt wieder sieben Zwölftel."),
    fields:[choice("which","Passendes Produkt",{both:"12/7 · 9/14",left:"12/7 · 14/9",right:"7/12 · 9/14"},"right",
      {wrong:"Welcher Bruch ist der Teiler? Nur er muss in der Probe mit dem Kehrwert zu 1 werden."}),
      reduced("quotient","Quotient als Bruch",3,8,"Du teilst durch eine Zahl größer als eins. Das Ergebnis muss kleiner als 7/12 sein.")],
    hint:"Nach dem Umschreiben stehen 7 und 14 auf verschiedenen Seiten des Bruchstrichs. Ebenso 9 und 12.",
    solution:"7/12 : 14/9 = 7/12 · 9/14. Teile 7 und 14 durch 7, dann 9 und 12 durch 3. Es bleibt 3/8. Die Probe 3/8 · 14/9 = 42/72 = 7/12 stimmt."},
  {title:"Zwei Sechsen streichen?",tag:"Fehler",
    question:"Mara ersetzt (6 + 5)/6 durch 1 + 5. Sie hat nur die beiden Sechsen geteilt. Finde den richtigen Bruch und erkläre, was beim Kürzen zählen muss.",
    widget:page([
      [[f([6,"+",5],6),"=","?"],"Zähler als Summe"],
      [[f(6,6),"+",f(5,6),"=",f(11,6)],"beide Summanden"],
      [[f([6,"+",12],6),"=",f([6,"·",3],6),"=",3],"Gegenbeispiel"]
    ],"Sechs plus fünf im Zähler, sechs im Nenner.","Auch die fünf wird durch sechs geteilt. Bei sechs plus zwölf kann man dagegen die gemeinsame sechs ausklammern."),
    fields:[reduced("sum","Richtiger Wert als Bruch",11,6,"Rechne zuerst den gesamten Zähler aus. Ist er durch 6 teilbar?"),
      choice("why","Wann darf man durch 6 kürzen?",{
        one:"Es genügt, wenn die 6 irgendwo im Zähler und im Nenner vorkommt.",
        never:"Mit einem Pluszeichen ist Kürzen immer unmöglich.",
        all:"Wenn der ganze Zähler und der ganze Nenner den Faktor 6 enthalten."},"all",
      {wrong:"Probiere als Vergleich (6 + 12)/6. Du kannst im Zähler 6 · (1 + 2) schreiben."})],
    hint:"Schreibe den Bruch als Summe zweier Brüche mit Nenner 6. Was steht unter der 5?",
    solution:"(6 + 5)/6 = 6/6 + 5/6 = 11/6. Mara lässt die 5 ungeteilt. Kürzen darfst du gemeinsame Faktoren des gesamten Zählers und Nenners. Bei (6 + 12)/6 wäre 6 ein solcher Faktor."},
  {title:"Bis an den Anfang zurück",tag:"Probe",
    question:"Berechne 1 ¼ : 5/8 · 3/7. Multiplikation und Division sind gleichrangig. Gehe von links nach rechts. Mache dann beide Schritte vom Ergebnis aus rückgängig.",
    widget:page([
      [[[1,f(1,4)],":",f(5,8),"·",f(3,7)],"von links"],
      [[brackets([f(5,4),"·",f(8,5)]),"·",f(3,7)],"umgeschrieben"],
      [[2,"·",f(3,7),"=",f(6,7)],"vorwärts"],
      [[f(6,7),":",f(3,7),"·",f(5,8),"=",f(5,4)],"zurück"]
    ],"Eineinviertel geteilt durch fünf Achtel, dann mal drei Siebtel.","Der erste Quotient ergibt zwei. Das Endergebnis ist sechs Siebtel. Die beiden Umkehrungen liefern wieder fünf Viertel."),
    fields:[number("step","Ergebnis der ersten Division",2,{wrong:"1 ¼ sind 5/4. Wie viele Portionen zu 5/8 sind das?"}),
      reduced("last","Endergebnis als Bruch",6,7,"Multipliziere erst nach der Division mit 3/7."),
      reduced("check","Nach der Probe wieder am Anfang, als Bruch",5,4,"Teile zuerst das Ergebnis durch 3/7. Nimm dann das Fünfachtelfache.")],
    hint:"Für den Rückweg musst du die letzte Operation als erste umkehren.",
    solution:"5/4 · 8/5 = 2 und 2 · 3/7 = 6/7. Rückweg in umgekehrter Reihenfolge. 6/7 : 3/7 = 2 und 2 · 5/8 = 5/4. Wieder eineinviertel."}
],ending:"Vor dem Kürzen muss ein Produkt erkennbar sein. Bei einer Summe kannst du den ganzen Zähler zuerst berechnen oder einen gemeinsamen Faktor ausklammern."});
