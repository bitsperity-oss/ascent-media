import {exercise} from "../../shared/math/tasks/exercise.js";
import {choice,number} from "../../shared/math/tasks/answer.js";
import {workedPicture} from "../../shared/math/tasks/worked-picture.js";
import {measurementRow} from "../../shared/math/tasks/measurement-row.js";
import {illustration} from "../../shared/math/stage/illustration.js";
import {stillDrawing} from "../../shared/math/models/solution-clip.js";
import {inspect,readSheet,first,last,summary,labels,entry,witness} from "./log.js";
import {gap,middle,logbook,recovered,limits,describe} from "./gauges.js";

function scene(paint,values,duration,explain){
  const alt=describe(values);
  return workedPicture(ctx=>illustration(stillDrawing({alt,paint}),ctx),{alt,paint,duration,explain});
}
const height=(id,title,answer,wrong)=>number(id,title,answer,{unit:"mm",wrong,keypad:"decimal"});
const alt=({values})=>describe(readSheet(values.sheet));
const editor=measurementRow({labels,title:"Fünf Tage am selben Ort",unit:"Millimetern",
  help:"Lies alle 24 Stunden ab. Leere danach den Regenmesser. Trage 0 bis 99,9 mm mit bis zu einer Nachkommastelle ein. Eine Messung darf fehlen.",
  inspect,alt,paint:logbook});
let current;
function sheet(context){current=context.record;return editor(context);}
exercise({decoration:false,steps:[
  {title:"War es zweimal trocken?",tag:"Lücke",
    question:"Am Teich misst ein Gerät täglich den Regen. Am zweiten Tag zeigt es 0 mm. Am dritten ist es ausgefallen. Tom setzt dort auch eine Null ein. Was weißt du wirklich?",
    widget:scene(gap,first,4.93,"Am zweiten Tag wurde eine Null gemessen. Am dritten Tag fehlt die Messung. Vier Tage haben einen Wert."),
    fields:[choice("dry","Was steht fest?",{both:"An beiden Tagen waren es 0 mm.",one:"Nur für Tag 2 sind 0 mm belegt.",none:"Beide Tage bleiben unbekannt."},"one",
      {wrong:"Das Gerät kann eine Null anzeigen. Was zeigt ein ausgefallenes Gerät an?"}),
      number("n","Wie viele Messungen hast du?",4,{keypad:"numeric",wrong:"Zähle jedes Glas mit einem Messwert, auch wenn es leer geblieben ist."})],
    hint:"Bei einem Tag stand der Zeiger auf der Null. Beim anderen fehlt der Zeiger.",
    solution:"Für Tag 2 gehört die Null ins Regenbuch. Über Tag 3 wissen wir noch nichts. Mit Toms zweiter Null würden wir stillschweigend annehmen, dass es auch an diesem Tag keinen messbaren Regen gab."},
  {title:"Zwei Plätze in der Mitte",tag:"Mitten",
    question:"Schreibe die vier gemessenen Regenhöhen in aufsteigender Reihenfolge auf. Bei vier Zahlen liegen zwei in der Mitte. Ihr Mittelwert ist der Median. Wie unterscheidet er sich vom Mittelwert aller vier Tage?",
    widget:scene(middle,first,5.13,"Geordnet sind es 0, 2, 4 und 8 mm. Die beiden mittleren Werte 2 und 4 ergeben einen Median von 3 mm."),
    fields:[height("median","Median der vier Messungen",3,"Streiche nach dem Ordnen den kleinsten und den größten Wert. Halbiere die Summe der beiden übrigen."),
      height("mean","Mittelwert der vier Messungen",3.5,"Bei 14 mm ist die gesamte Menge bekannt, die du auf die vier gemessenen Tage verteilen kannst.")],
    hint:"Zähle für den Mittelwert jede Messung mit. Für den Median verwendest du nach dem Ordnen nur die zwei inneren Plätze.",
    solution:"Die vier Werte sind 0, 2, 4 und 8 mm. Genau zwischen 2 und 4 liegt der Median von 3 mm. Für den Mittelwert rechnen wir 14 mm : 4 = 3,5 mm. Über alle fünf Tage können wir beides noch nicht genau sagen."},
  {title:"Dein Regenbuch",tag:"Reihe",
    question:"Wähle die zweite Messstelle als Beispiel oder trage deine eigenen fünf Tage ein. Rechne nur mit beobachteten Werten. Wenn bei der Division viele Stellen entstehen, kannst du auch die Rechnung eingeben.",
    widget:workedPicture(sheet,{alt,paint:logbook,duration:11.39,explain:({values})=>summary(values.sheet)}),
    fields:[entry("count","Anzahl der Messungen"),entry("sum","Summe der gemessenen Regenhöhen"),entry("median","Median"),entry("mean","Mittelwert")],
    validate({sheet}){return inspect(sheet).error;},
    get solution(){return summary(current?.values.sheet);},
    hint:"Verteile für den Mittelwert das ganze Wasser auf die gemessenen Tage. Für den Median sortierst du die Werte. Bei fünf steht einer in der Mitte, bei vier nimmst du den Mittelwert der beiden in der Mitte."},
  {title:"Die gerettete Messung",tag:"Fund",
    question:"Zurück am Teich. Ein zweites Gerät an derselben Stelle hat den Regen über alle fünf Tage zusammen erfasst. Es waren genau 30 mm. Für die Rechnung nehmen wir an, dass beide Geräte genau messen. Was war an Tag 3?",
    widget:scene(recovered,first,4.75,"Von den 30 mm bleiben nach Abzug der vier bekannten Tage 16 mm für Tag 3."),
    fields:[height("missing","Regenhöhe an Tag 3",16,"Ziehe die Summe der vier bekannten Werte von der gesamten Höhe ab."),
      height("allMean","Mittelwert über fünf Tage",6,"Verteile die Gesamthöhe auf alle fünf Tage."),
      height("allMedian","Median über fünf Tage",4,"Füge den neuen Wert an seinem Platz in die geordnete Reihe ein. Suche dann den dritten Platz.")],
    hint:"Die bekannten vier Tage ergeben 14 mm. Zusammen mit dem fünften Wert müssen es genau 30 mm sein.",
    solution:"Für den fehlenden Tag bleiben 30 mm − 14 mm = 16 mm. Damit sind es im Mittel 30 mm : 5 = 6 mm. In der Reihe 0, 2, 4, 8, 16 steht die 4 in der Mitte. Der Median steigt um 1 mm, der Mittelwert um 2,5 mm."},
  {title:"Wie weit kann die Mitte wandern?",tag:"Grenzen",
    question:"An der Hütte fehlt ebenfalls Tag 3. Bekannt sind nur 3, 5, 6 und 9 mm. Füge gedanklich eine Messung von 0 bis 99,9 mm ein. Wie klein und wie groß kann jetzt der Median der fünf Tage sein? Belege beide Grenzen mit je einer möglichen Messung.",
    widget:scene(limits,last,6.3,"Mit 0 mm ergibt sich 0, 3, 5, 6, 9. Mit 10 mm ergibt sich 3, 5, 6, 9, 10. Die Mitte bleibt zwischen 5 und 6 mm."),
    fields:[height("floor","Kleinster möglicher Median",5,"Wenn du die neue Zahl ganz vorn einfügst, rückt die 3 erst auf den zweiten Platz."),
      witness(true),height("ceiling","Größter möglicher Median",6,"Wenn du die neue Zahl ganz hinten einfügst, bleibt die 9 auf Platz vier."),
      witness(false),
      choice("why","Warum kann der Median keine 7 mm erreichen?",{sum:"Die Summe bleibt gleich.",three:"Schon drei der bekannten Messungen liegen unter 7 mm.",highest:"Die 9 ist immer der größte Wert."},"three",
        {wrong:"Zähle die Werte unter 7. Kann eine 7 noch auf den dritten Platz kommen?"})],
    hint:"Lege 3, 5, 6 und 9 als Zettel nebeneinander. Schiebe eine 0 davor. Nimm sie wieder weg und lege stattdessen eine 10 ganz nach hinten.",
    solution:"Mit 0 wird die 5 zur Mitte. Mit 10 ist es die 6. Unter 5 liegen höchstens zwei Werte, nämlich 3 und vielleicht der neue. Über 6 liegen ebenfalls höchstens zwei. Daher kann die dritte Zahl nie kleiner als 5 oder größer als 6 sein. Auch 5,5 mm sind als Mitte möglich."}
],ending:"Falls du Regen misst, schreibe zu jeder Lücke, was gefehlt hat. So kann später jemand entscheiden, welche Schlüsse deine Reihe erlaubt."});
