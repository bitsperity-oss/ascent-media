import {exercise} from "../../shared/math/tasks/exercise.js";
import {number,choice,multi} from "../../shared/math/tasks/answer.js";
import {pins} from "../../shared/math/tasks/pins.js";
import {workedScene} from "../../shared/math/tasks/worked-scene.js";
import {euros} from "../../shared/math/models/balance.js";
import {spots,checkStamp,seats,shaded,changed,places,low,high,change,initial,saved,own} from "./office.js";
import {printRow,edit,newSeats,earned,quotes,proposal} from "./paper.js";

const count=(id,label,n,wrong)=>number(id,label,String(n),{keypad:"numeric",wrong});
const alt="Acht Plätze, auf zwei Reihen verteilt. Wähle die Schattenplätze für eine Achtergruppe.";
const mark=pins({spots,paint:printRow,alt,describe:ids=>ids.length?
  "Plätze im Schatten · "+ids.join(", "):"Tippe auf die Plätze, die im Schatten liegen sollen."});
function layout(r){
  const q=places(r);
  return q?q.marked+" von "+q.all+" Plätzen liegen im Schatten.":"Eine Achtergruppe mit drei Schattenplätzen. Wähle die Gesamtzahl.";
}
function capital(r){
  const q=saved(r);
  return q?"Anfangsbetrag "+q.start+" Euro, Zinssatz drei Prozent.":"Drei Prozent von einem selbst gewählten Anfangsbetrag.";
}
function balance(r){
  const q=saved(r);
  return capital(r)+" Zinsen "+euros(q.interest)+", Endbetrag "+euros(q.value)+".";
}
exercise({decoration:false,steps:[
  {title:"Der neue Sitzplan",tag:"Vorlage",
    question:"Die Hausmeisterin hat nachgezählt. Es sind jetzt 40 Plätze auf dem Hof. Drei von acht liegen im Schatten. Markiere in der Vorlage für die Zeitung den passenden Teil einer Achtergruppe. Wir drucken das Muster fünfmal. Wie viele Plätze liegen insgesamt im Schatten?",
    widget:workedScene(printRow,alt,"Fünf Kopien deiner Achtergruppe mit je drei Schattenplätzen. Das ergibt 15 von 40.",4,{instrument:mark}),
    validate:checkStamp,
    fields:[count("shade","Schattenplätze auf dem gesamten Hof",changed.after.marked,
      "Fünf Gruppen haben dieselbe Anzahl markierter Plätze. Nimm die Zahl der Blätter in deiner Vorlage fünfmal.")],
    hint:"Wähle drei beliebige Plätze aus. Zähle nun nur die markierten Plätze, wenn du diese Gruppe fünfmal nebeneinanderlegst.",
    solution:"Jede Achtergruppe liefert drei Plätze im Schatten. Auf 40 Plätze passen fünf Achtergruppen. Also liegen 5 · 3 = 15 Plätze im Schatten. Die Vorlage zeigt den Anteil. Wo der Schatten tatsächlich liegt, kann man daraus nicht ablesen."},
  {title:"Was dürfen wir drucken?",tag:"Prüfen",
    question:"Im Vorjahr waren 12 von 48 Plätzen im Schatten, heute sind es 15 von 40. Wie viel Prozent mehr Schattenplätze gibt es? Prüfe dann alle vier Sätze für die Zeitung und markiere jeden, der stimmt.",
    widget:workedScene(edit,"Früher 12 Schattenplätze bei 48 Sitzen, heute 15 bei 40. Sind beide Größen um 50 Prozent gestiegen?",
      "Die Zahl der Schattenplätze stieg um 25 Prozent. Der Anteil stieg um 50 Prozent.",3.1),
    fields:[count("increase","Zuwachs der Anzahl in Prozent",changed.change,
      "Drei Plätze kamen zu den früheren zwölf hinzu. Welcher Bruchteil der zwölf ist das?"),
      multi("news","Diese Sätze stimmen",{
        total:"Es gibt drei zusätzliche Schattenplätze.",
        half:"Die Hälfte aller Plätze liegt jetzt im Schatten.",
        points:"Der Anteil der Schattenplätze ist um 12,5 Prozentpunkte gestiegen.",
        rate:"Der Anteil der Schattenplätze ist um die Hälfte gestiegen."
      },["total","points","rate"],{wrong:"Prüfe erst 12 von 48 und 15 von 40 als Prozentsätze. Ist „um die Hälfte größer“ dasselbe wie „die Hälfte aller Plätze“?"})],
    hint:"Früher waren es 25 %, heute 37,5 %. Der Abstand der beiden Prozentzahlen ist 12,5. Wie groß ist dieser Abstand im Vergleich zu den früheren 25?",
    solution:"Die Zahl der Schattenplätze stieg von 12 auf 15. Drei mehr bei vorher zwölf ergibt 3/12 = 25 %. Der Anteil stieg von 25 % auf 37,5 %. Das sind 12,5 Prozentpunkte. Verglichen mit den früheren 25 % ist das ein Anstieg um die Hälfte. Für die Hälfte aller Plätze müssten heute 20 der 40 im Schatten liegen."},
  {title:"Ein zweiter Hof",tag:"Gegenprobe",
    question:"Ein Leser glaubt, bei drei von acht Plätzen im Schatten müsse es mehr als zwölf Schattenplätze geben. Zeichne einen Gegenentwurf. Dein Hof soll 16 bis 64 Plätze in ganzen Achterreihen haben. Drei von acht liegen im Schatten, aber höchstens zwölf insgesamt.",
    widget:workedScene(newSeats,"Eine Reihe mit drei Blättern und fünf Sonnen. Wähle die Zahl der Plätze für den Hof.",layout,3.8),
    fields:[seats,shaded,choice("why","Warum widerlegt bereits ein solcher Hof die Behauptung?",{
      equal:"Drei von acht entspricht immer zwölf.",
      one:"„Muss“ gilt für jeden Hof. Ein passender Hof mit höchstens zwölf Schattenplätzen reicht als Gegenbeispiel.",
      sunny:"Auf kleinen Höfen scheint die Sonne länger."
    },"one",{wrong:"Der Leser sagt, es müsse immer so sein. Wann wäre dieser Satz falsch?"})],
    hint:"Beginne mit einer Achterreihe und drei Blättern. Nimm immer eine ganze Reihe dazu. Wann hast du mindestens 16 Plätze und noch nicht mehr als zwölf Blätter?",
    solution:"Zwei, drei oder vier Achterreihen ergeben 16, 24 oder 32 Plätze. Davon sind 6, 9 oder 12 im Schatten. Jeder dieser Pläne zeigt, dass die Quote allein keine Mindestzahl von dreizehn Schattenplätzen garantiert."},
  {title:"Eine Meldung aus der Schulkasse",tag:"Zins",
    question:"Für eine neue Bank auf dem Hof spart die Schule im Rechenbeispiel 400 €. Das Geld bleibt ein volles Jahr liegen. Der Jahreszins beträgt 2 %. Das heißt, für je 100 € kommen am Jahresende 2 € dazu. Was kommt für die ganze Summe dazu? Wie viel ist es danach insgesamt?",
    widget:workedScene(earned,"Vier Hunderter. Zwei Prozent für ein Jahr.",
      "Aus viermal zwei Euro werden acht Euro Zinsen. Zusammen sind es 408 Euro.",4),
    fields:[count("interest","Zinsen für das Jahr in Euro",low.interest,
      "Zähle die Hunderter in 400 €. Für jeden gibt es 2 €."),
      count("end","Betrag nach einem Jahr in Euro",low.value,
        "Der Anfangsbetrag bleibt erhalten. Addiere nur die Zinsen für dieses eine Jahr.")],
    hint:"400 € sind viermal 100 €. Rechne viermal 2 €. Addiere diesen Zuwachs zu den 400 €.",
    solution:"400 € sind hier der Grundwert, auch Anfangskapital genannt. Der Zinssatz ist 2 %. Die Zinsen betragen 8 €. Am Ende liegen 400 € + 8 € = 408 € vor. Es gab in diesem Modell keine weiteren Einzahlungen, Abzüge oder Gebühren."},
  {title:"Fünfzig Prozent mehr?",tag:"Vergleich",
    question:"Die Redaktion rechnet zwei Möglichkeiten für dasselbe Jahr durch. Beide starten bei 400 €. Einmal gibt es 2 %, einmal 3 % Jahreszins. Die Überschrift lautet „50 % mehr Geld für die Bank“. Welcher Teil der Rechnung ist wirklich um die Hälfte größer?",
    widget:workedScene(quotes,"Vier Hunderter zu je zwei Prozent und vier Hunderter zu je drei Prozent.",
      "Bei 400 Euro entstehen acht oder zwölf Euro Zinsen. Der Unterschied sind vier Euro.",4.84),
    fields:[count("higher","Zinsen bei 3 % in Euro",high.interest,"Für jeden Hunderter gibt es jetzt 3 €."),
      count("gap","Abstand der Zinssätze in Prozentpunkten",change.points,
        "Bilde die Differenz zwischen der neuen und der alten Prozentzahl."),
      choice("part","Welche Fassung beschreibt die beiden Beträge genau?",{
        money:"Am Ende gibt es 50 % mehr Geld als bei 2 %.",
        rate:"Der Zinssatz steigt um 50 Prozentpunkte.",
        interest:"Bei gleichem Anfangsbetrag gibt es 50 % mehr Zinsen."
      },"interest",{wrong:"Vergleiche erst 8 mit 12 und dann 408 mit 412. Welche der beiden Zahlen wächst um die Hälfte?"})],
    hint:"3 − 2 = 1. Für den relativen Anstieg der Zinsen vergleiche den Zuwachs mit den früheren 8 €. Vergleiche zusätzlich die beiden Endbeträge.",
    solution:"Der Zinssatz steigt von 2 % auf 3 %, also um einen Prozentpunkt. Bezogen auf 2 % ist das die Hälfte mehr. Bei identischen 400 € Anfangsbetrag steigen auch die Zinsen um die Hälfte, von 8 € auf 12 €. Die Endbeträge 408 € und 412 € unterscheiden sich um 4 €."},
  {title:"Der Satz mit dem Wort „immer“",tag:"Entwurf",
    question:"„Bei 3 % bekommt man in einem Jahr immer mehr Zinsen als bei 2 %.“ Widerlege den Satz. Vergleiche mit 400 € zu 2 %. Wähle für 3 % einen anderen Anfangsbetrag zwischen 100 und 500 Euro in 50-Euro-Schritten. Er soll weniger als 8 € Zinsen bringen.",
    widget:workedScene(proposal,capital,balance,4.14),
    fields:[initial,own(),own(true)],
    hint:"Pro 100 € bekommst du 3 €, pro 50 € die Hälfte davon. Baue einen Betrag aus solchen Stücken. Wie viele davon kannst du nehmen, bis die Zinsen 8 € erreichen oder übersteigen?",
    solution:"100 €, 150 €, 200 € und 250 € sind möglich. Die Jahreszinsen sind dann 3 €, 4,50 €, 6 € oder 7,50 €. Schon bei 300 € wären es 9 €. Der größere Zinssatz allein garantiert keinen größeren Zinsbetrag. Für den Vergleich musst du das Anfangskapital kennen."}
],ending:"Welche Information fehlte in beiden Zeitungsmeldungen? Zeige im Sitzplan und an der Schulkasse, welche Zahl jeweils für das Ganze steht."});
