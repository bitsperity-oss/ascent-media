import {exercise} from "../../shared/math/tasks/exercise.js";
import {choice,number} from "../../shared/math/tasks/answer.js";
import {writtenFraction} from "../../shared/math/tasks/written-fraction.js";
import {workedScene} from "../../shared/math/tasks/worked-scene.js";
import {four,seven,six,pieces,digit,length,total,design} from "./order.js";
import {distribute,repeat,reverse,cut,boundary,before,own} from "./garden.js";

const enter=(id,label,answer,wrong)=>number(id,label,answer,{wrong,keypad:"numeric"});
function alt(record){
  const q=design(record);
  return q?"Ein Meter und null Komma Periode "+q.digit+" Meter je Laterne.":"Neun Laternen. Die Länge für eine beginnt mit eins Komma. Wähle die Ziffer, die sich wiederholt.";
}
function solved(record){
  const q=design(record);
  return alt(record)+" Jedes Band misst "+q.value+" Meter. Insgesamt sind es "+q.ninths+" Meter.";
}
exercise({decoration:false,steps:[
  {title:"Ein Gartenfest bei Nacht",tag:"Teilen",
    question:"Jede der neun Laternen bekommt ein gleich langes Band. Die Längen stehen mit Periodenstrich auf dem Zettel. Um ihn zu entziffern, teile zuerst 4 Meter auf. Wie viele ganze Dezimeter bekommt jede Laterne höchstens? Wie viel bleibt für alle zusammen?",
    widget:workedScene(distribute,"Vier Meter Band, jeder Meter eine Reihe. Insgesamt sind es 40 Dezimeter.",
      "Jeder der vier Streifen wird in zehn Teile zerlegt. Je vier Teile für neun Laternen und vier Dezimeter Rest.",3.73),
    fields:[enter("each","Ganze Dezimeter je Laterne",four.digit,"Zähle, wie oft neun in vierzig passt."),
      enter("left","Dezimeter Rest insgesamt",four.cycle.rest,"Rechne in Dezimetern. Ziehe von 40 die Menge ab, die alle neun Laternen schon haben.")],
    hint:"4 Meter sind 40 Dezimeter. Bei fünf Dezimetern für jede der neun Laternen bräuchtest du 45. Probiere einen weniger.",
    solution:"Jede Laterne bekommt zunächst 4 dm. Das verbraucht 9 · 4 dm = 36 dm. Von den 40 dm bleiben 4 dm übrig. Für jede Laterne haben wir damit die erste Ziffer nach dem Komma in Metern."},
  {title:"Wieder vier",tag:"Vorhersage",
    question:"Teile das restliche Band weiter auf. Wir rechnen mit idealen Längen ohne Schnittverlust. Wie viele ganze Zentimeter kommen jetzt je Laterne dazu? Welche Ziffer steht beim Ergebnis in Metern an der 50. Stelle nach dem Komma?",
    widget:workedScene(repeat,"Von den 40 Dezimetern sind 36 verteilt. Vier Dezimeter werden jetzt in Zentimeter getauscht.",
      "Vier Dezimeter ergeben 40 Zentimeter, davon bleiben vier Zentimeter. Diese ergeben 40 Millimeter. Die nächste Ziffer ist wieder vier.",6.87),
    fields:[enter("cm","Weitere ganze Zentimeter je Laterne",4,"4 dm sind 40 cm. Teile auch diese 40 durch 9."),
      enter("far","Ziffer an der 50. Nachkommastelle",4,"Die nächste Rechnung beginnt wieder mit vier Einheiten, jetzt zehnmal kleiner."),
      choice("why","Was legt alle folgenden Stellen fest?",{
        twice:"Die ersten zwei Ziffern stimmen überein.",
        state:"Bei jeder Zehnteilung kommt wieder 40 : 9 mit Rest 4.",
        size:"Nach jeder Runde bleibt ein gleich langes Stück Band."
      },"state",{wrong:"Auch bei 0,441 sind die ersten beiden Ziffern gleich. Was bestimmt die Rechnung für den nächsten Schritt?"})],
    hint:"4 dm sind 40 cm. Wenn du 36 cm verteilst, bleiben 4 cm. Tausche sie in Millimeter. Welche beiden Zahlen teilst du wieder durcheinander?",
    solution:"4 dm, 4 cm, 4 mm und immer weiter. Die Restzahl ist jedes Mal 4, die Einheit wird zehnmal kleiner. Also wiederholt sich die 4 ohne Ende. Der Strich über der 4 sagt genau das. Ein Stück misst 0,444… m. Zugleich war es eines von neun gleich langen Stücken aus vier Metern, also 4/9 m."},
  {title:"Jetzt vom Zettel zurück",tag:"Umkehren",
    question:"Auf dem nächsten Zettel steht 0,777… m je Laterne. Nur die 7 wiederholt sich, gleich nach dem Komma. Finde den Bruch für ein Stück und die ganze Länge für alle neun. Prüfe deinen Vorschlag durch Teilen.",
    widget:workedScene(reverse,"Null Komma Periode sieben Meter. Der Strich liegt nur über der Sieben.",
      "70 ist neun mal sieben plus sieben. 7/9 Meter je Stück ergeben sieben Meter Band.",3.6),
    fields:[writtenFraction("value","Länge eines Stücks in Metern als Bruch",seven.digit,9,
      {wrong:raw=>raw==="7/10"?"7/10 endet nach der ersten Sieben. Auf dem Zettel stehen unendlich viele.":"Welche Rechnung liefert die 7 als Ziffer und wieder als Rest?"}),
      enter("all","Band für neun Laternen in Metern",seven.digit,"Neun gleich lange Stücke bilden das ganze Band."),
      enter("rest","Rest bei der Probe 70 : 9",seven.cycle.rest,"Ziehe sieben Neuner von siebzig ab.")],
    hint:"Beim ersten Auftrag gehörte die Periode 4 zum Bruch 4/9. Prüfe nun 7/9. Der erste Schritt nach dem Komma teilt 70 durch 9.",
    solution:"7/9 m passt. Aus 7 m werden 70 dm. 9 · 7 dm gehen weg, 7 dm bleiben. Das funktioniert mit jeder Ziffer von 1 bis 8. Zehnmal diese Ziffer ist neunmal die Ziffer plus einmal die Ziffer. Der Rest ist kleiner als neun. Deshalb darfst du bei einer solchen Periode direkt nach dem Komma die Ziffer über eine 9 schreiben."},
  {title:"Drei Stellen auf dem Display",tag:"Prüfen",
    question:"Bestellt sind neun Stücke zu je 0,666… m. Tom liest nur die ersten drei Nachkommastellen und schneidet je 666 mm ab. Zeige mit der Gesamtlänge, ob alles Band verbraucht ist.",
    widget:workedScene(cut,"Links steht null Komma Periode sechs Meter, rechts null Komma sechs sechs sechs Meter ohne Periodenstrich.",
      "Von sechs Metern verbrauchen neun Stücke zu 666 Millimetern nur 5994 Millimeter. Die Lupe zeigt die letzten sechs Millimeter.",4.85),
    fields:[writtenFraction("value","Bestellte Länge je Stück in Metern, ganz gekürzt",six.digit,9,
      {simplest:true,wrong:"Gesucht ist die Länge mit unendlich vielen Sechsen. Schreibe sie erst in Neunteln."}),
      enter("used","Verbrauch für neun geschnittene Stücke in Millimetern",String(pieces.ticks*9n),"Die Schnittlänge ist 666 mm. Multipliziere sie mit neun."),
      enter("left","Rest in Millimetern",String(pieces.leftoverTicks),"Die bestellten neun Stücke ergeben genau sechs Meter. Vergleiche in Millimetern.")],
    hint:"Neunmal 6/9 m sind 6 m, also 6000 mm. Ziehe neunmal 666 mm davon ab.",
    solution:"0,666… m sind 6/9 m = 2/3 m. Für neun Laternen brauchst du genau 6 m. Tom schneidet neunmal 666 mm und verbraucht 5994 mm. Die letzten 6 mm gehören noch dazu. Gleich verteilt fehlen jeder Laterne 6/9 mm, also 2/3 mm."},
  {title:"Die Neun hängt am Ende",tag:"Grenze",
    question:"Das Glühwürmchen aus dem Film hat uns zu 0,999… geführt. Was bedeutet dieser Zettel für neun Laternen? Hier hat die Neun eine Sonderrolle. Prüfe sie an der Division.",
    widget:workedScene(boundary,"Jede Laterne bekommt null Komma Periode neun Meter.",
      "Die drei Schreibweisen null Komma Periode neun, neun Neuntel und eins beschreiben dieselbe Zahl. Beim Teilen bleibt null.",3.37),
    fields:[enter("all","Bestellte Meter für alle neun",9,"Wie weit ist das Glühwürmchen nach allen Schritten von der Eins entfernt?"),
      choice("rest","Was passiert beim Teilen von 9 durch 9?",{
        nine:"Nach jeder Stelle bleibt Rest 9.",zero:"Jede bekommt 1. Es bleibt Rest 0.",last:"Es bleibt ein letztes winziges Stück."
      },"zero",{wrong:"Ein Rest muss kleiner sein als der Teiler. Kannst du die Neun noch einmal verteilen?"})],
    hint:"9/9 ist ein Ganzes. Könnte bei der Division durch 9 noch einmal 9 als Rest stehen?",
    solution:"0,999… m und 1 m sind dieselbe Länge. 9/9 m passt also ebenfalls. Beim Dividieren ergibt sich sofort 1 mit Rest 0. Die Neun ist hier keine Restzahl. Auch die Null ist einfach. 0,000… = 0/9 = 0."},
  {title:"Vor dem Strich",tag:"Achtung",
    question:"Auf einem Zettel steht 0,1666… m. Die 1 gehört nicht zur Periode. Stell dir vor, du liest die Länge in Dezimetern. Was steht jetzt vor dem Komma? Bestimme daraus den Bruch in Metern.",
    widget:workedScene(before,"Null Komma eins, dann Periode sechs Meter. Der Strich beginnt erst über der Sechs.",
      "Ein Dezimeter und sechs Neuntel Dezimeter ergeben 15 Neuntel Dezimeter. Das sind 15 Neunzigstel Meter, also ein Sechstel Meter.",4.28),
    fields:[enter("dm","Ganze Dezimeter in einem Stück",1,"Ein Dezimeter entspricht einem Zehntel Meter. Wie viele ganze Zehntel sind es?"),
      writtenFraction("value","Ein Stück in Metern, ganz gekürzt",1,6,
        {simplest:true,wrong:raw=>raw==="16/99"?"Bei 16/99 wiederholen sich beide Ziffern als Paar. Hier wiederholt sich nur die 6.":"Bestimme erst die Länge in Dezimetern. Teile sie dann durch zehn."})],
    hint:"In Dezimetern steht dort 1,666… . Das sind 1 + 6/9. Schreibe auch die Eins in Neunteln. Für die Angabe in Metern teile anschließend durch zehn.",
    solution:"1,666… dm = 9/9 dm + 6/9 dm = 15/9 dm. Ein Dezimeter ist ein Zehntelmeter. Das gibt 15/90 m = 1/6 m. Die 1 vor der Periode heißt hier Vorperiode. Prüfe den Bruch durch 1 : 6."},
  {title:"Dein eigener Auftrag",tag:"Entwurf",
    question:"Die größeren Laternen sollen je ein Stück zwischen einem und zwei Metern erhalten. Vor dem Komma steht eine 1. Wähle eine einzige Ziffer von 1 bis 8, die danach unendlich oft kommt. Der ganz gekürzte Bruch soll unten eine 3 haben. Schreibe die Bestellung.",
    widget:workedScene(own,alt,solved,3.8),
    fields:[digit,length,total],
    hint:"Welche Ziffern von 1 bis 8 lassen sich durch 3 teilen? Kürze die Neuntel und denke an den ganzen Meter davor.",
    solution:"Bei der 3 misst ein Stück 1 m + 3/9 m = 4/3 m. Für alle brauchst du 12 m. Bei der 6 misst es 1 m + 6/9 m = 5/3 m. Dann brauchst du 15 m. Genau diese beiden Ziffern enthalten einen Faktor 3. Nur dann kann aus dem Nenner 9 beim Kürzen eine 3 werden."}
],ending:"Die Periode verrät dir den Bruch, wenn du weißt, wo sie beginnt. Wie viel Band würdest du für neun Laternen zu je 2,555… m bestellen? Prüfe mit 23 : 9."});
