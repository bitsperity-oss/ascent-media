import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { dailyRain } from "../../shared/math/models/daily-rain.js";
import { waterLog } from "../../shared/math/scenes/water-log.js";

const {board,tank}=waterLog(918);
function check(before,depth=3){
  return dailyRain({area:2,initial:4,capacity:6},[
    {depth,demand:2,before},{depth:0,demand:5}
  ]);
}
const early=check(true),late=check(false),measured=check(true,1);
const [a]=early.days,[b]=late.days,[c]=measured.days;
const l=(id,name,q,wrong)=>number(id,name,q.toString(),{unit:"l",wrong});
const forecast="Am Donnerstag 4 l Vorrat in einer Tonne für 6 l. Mittags 3 mm Regen auf 2 m². Am Donnerstag 2 l Bedarf, am trockenen Freitag 5 l.";
exercise({decoration:false,steps:[
  {title:"Was kommt auf uns zu?",tag:"Wetter",
    question:"Donnerstag früh sind 4 l in einer 6-l-Tonne. Mittags sollen 3 mm Regen auf die waagerechte Sammelfläche von 2 m² fallen. Alles läuft zur Tonne. Was fließt zu? Wie viel Platz ist vorher frei, wenn wir bis dahin kein Wasser entnehmen?",
    widget:board({names:["Do","Fr"],rows:[
      ["Regen",["3 mm","0 mm"]],["Bedarf",[a.need,early.days[1].need]],
      ["Zulauf",[a.inlet,"0 l"],[0]]
    ],alt:forecast,explain:"Der Donnerstag bringt 6 l. Die Tonne hat zu Beginn nur 2 l freien Platz.",
      before:"Zu Beginn   ·   4 l von 6 l",after:"6 l Zulauf   ·   nur 2 l frei"}),
    fields:[l("income","Erwarteter Zulauf",a.inlet,"Denke an zwei Quadratmeter mit je drei Litern Wasser."),
      l("space","Freier Platz zu Beginn",early.capacity.sub(early.initial),"Vergleiche das Fassungsvermögen mit den vorhandenen 4 l.")],
    hint:"Die Tonne ist am Morgen schon teilweise gefüllt. Rechne getrennt aus, was zufließen soll und was hineinpasst.",
    solution:"3 mm auf 2 m² ergeben 6 l. In der Tonne sind noch 6 l − 4 l = 2 l frei. Bei einem zu großen Zulauf läuft Wasser über und ist für uns verloren."},
  {title:"Erst Regen, dann gießen",tag:"Spät",
    question:"Donnerstag ist die Tonne mit 4 l von 6 l gefüllt. Mittags kommen 6 l dazu. Erst abends entnimmst du 2 l. Wie viel läuft vorher über, wie viel bleibt danach in der Tonne und wie viel fehlt für die 5 l am trockenen Freitag?",
    widget:tank(late,0,{title:"Später Plan",events:["+ 6 l mittags","− 2 l abends"],
      alt:forecast+" Die Entnahme folgt auf den Regen.",
      explain:"Die Tonne nimmt nur 2 l auf. Weitere 4 l laufen über. Nach der Entnahme sind noch 4 l da.",
      before:"Fassungsvermögen   ·   6 l",after:"4 l laufen über. Am Ende sind 4 l da."}),
    fields:[l("spill","Übergelaufen",b.overflow,"Von 6 l Zufluss passen nur 2 l hinein. Was wird aus dem Rest?"),
      l("end","Donnerstagabend übrig",b.end,"Nach dem Regen sind höchstens 6 l in der Tonne. Erst dann gießt du."),
      l("missing","Fehlt am Freitag",late.missing,"Vergleiche den Vorrat am Abend mit dem Bedarf von 5 l.")],
    hint:"Halte genau beim Regen an. Wie viel kann zu diesem Zeitpunkt höchstens in der Tonne sein?",
    solution:"4 l + 6 l wären 10 l. Die Tonne fasst nur 6 l, also laufen 4 l über. Nach dem Gießen bleiben 6 l − 2 l = 4 l. Für Freitag fehlt 1 l."},
  {title:"Die Runde vorziehen",tag:"Früh",
    question:"Noch einmal ab Donnerstag früh mit 4 l von 6 l. Diesmal nimmst du die 2 l schon morgens heraus. Mittags kommen dieselben 6 l dazu. Wie viel läuft über? Wie viel bleibt Donnerstagabend und wie viel nach den 5 l am Freitag?",
    widget:tank(early,0,{title:"Früher Plan",events:["− 2 l morgens","+ 6 l mittags"],
      alt:forecast+" Die Entnahme erfolgt vor dem Regen.",
      explain:"Die Entnahme senkt den Vorrat auf 2 l. Jetzt passen 4 l hinein. Nur 2 l laufen über. Am Abend ist die Tonne voll.",
      before:"Fassungsvermögen   ·   6 l",after:"Nur 2 l laufen über. Am Ende sind 6 l da."}),
    fields:[l("spill","Übergelaufen",a.overflow,"2 l sind nach dem Gießen noch da. Wie viel Platz bleibt für die 6 l Regenwasser?"),
      l("end","Donnerstagabend übrig",a.end,"Die Gießrunde ist bereits erledigt. Ziehe sie abends kein zweites Mal ab."),
      l("rest","Nach dem Gießen am Freitag",early.end,"Freitag kommen null Liter hinzu. Ziehe die 5 l vom Abendvorrat ab.")],
    hint:"Male für jeden Liter einen Platz. Belege vier, streiche morgens zwei weg und versuche dann, sechs Plätze neu zu füllen.",
    solution:"4 l − 2 l = 2 l. Die Tonne nimmt jetzt 4 l von den 6 l Regenwasser auf. 2 l laufen über. Abends sind 6 l da. Nach den 5 l am Freitag bleibt 1 l."},
  {title:"Die erste Nachricht",tag:"Vergleich",
    question:"Beide Gießzeiten sind für die Pflanzen gleich gut. Übergelaufenes Wasser lässt sich nicht zurückholen. Die Vorhersage gilt weiterhin. Welcher Plan versorgt das Beet an beiden Tagen ohne Wasser von außen? Warum?",
    widget:board({names:["Früh","Spät"],rows:[
      ["Start",[a.enter,b.enter]],["Zulauf",[a.inlet,b.inlet]],["Überlauf",[a.overflow,b.overflow]],
      ["Do abends",[a.end,b.end],[0,1]]
    ],alt:"Gleicher Vorrat, gleiche Regenmenge. 2 l Überlauf beim frühen und 4 l beim späten Plan.",
      explain:"Am Donnerstagabend sind es beim frühen Plan 6 l und beim späten 4 l. Am Freitag werden 5 l gebraucht.",
      before:"Freitag brauchen wir 5 l.",after:"Früh   ·   1 l übrig      Spät   ·   1 l fehlt"}),
    fields:[choice("choice","Donnerstag gießen",{early:"Morgens.",late:"Abends.",same:"Beide Pläne reichen."},"early",
      {wrong:"Vergleiche die beiden Vorräte am Abend mit dem Freitagsbedarf."}),
      choice("why","Meine Begründung",{loss:"Am Morgen brauchen die Pflanzen weniger.",amount:"Der Regen bringt morgens mehr Wasser.",space:"Beim Regen ist mehr Platz in der Tonne frei."},"space",
        {wrong:"Bedarf und Regen sind gleich. Was war beim Füllen der Tonne anders?"})],
    hint:"Was wäre, wenn die Tonne zehn Liter fassen würde? Überlege anschließend, welche Grenze hier tatsächlich gilt.",
    solution:"Beim frühen Gießen sind mittags zwei Liter mehr Platz frei. Deshalb geht weniger verloren und am Abend bleibt genug für Freitag. Bei einer 10-l-Tonne würden in beiden Plänen alle 6 l hineinpassen."},
  {title:"Die Vorhersage war zu hoch",tag:"Übergabe",
    question:"Du hast aus den 4 l morgens 2 l entnommen. Mittags zeigt der Regenmesser dann nur 1 mm auf den 2 m². Freitag bleibt trocken. Berechne Zulauf und fehlende Menge für die 5 l am Freitag. Schreibe eine Nachricht, die den ursprünglichen Plan, die neue Messung und eine konkrete Bitte verbindet.",
    widget:tank(measured,0,{title:"Gemessen",events:["− 2 l morgens","1 mm auf 2 m²"],
      alt:"Anfang 4 l. Morgens 2 l entnommen. Die neue Messung beträgt einen Millimeter.",
      explain:"2 l fließen zu. Es bleiben 4 l. Für das Beet am Freitag fehlt ein Liter.",
      before:"Freitag   ·   5 l benötigt",after:"Für Freitag fehlt noch 1 l."}),
    fields:[l("gain","Tatsächlicher Zulauf",c.inlet,"Verwende den Messwert 1 mm anstelle der erwarteten 3 mm."),
      l("short","Zusätzlich nötig",measured.missing,"Addiere zum Rest nach der frühen Runde nur den tatsächlichen Zulauf. Vergleiche mit 5 l."),
      writing("note","Meine Nachricht für Freitag")],
    criteria:["Ich habe begründet, warum frühes Gießen bei 3 mm mehr Wasser für Freitag gelassen hätte.",
      "Ich habe mit der neuen Messung den Vorrat für Freitag berechnet.",
      "Meine Bitte nennt die fehlende Menge und eine Möglichkeit, sie zu beschaffen."],
    hint:"Was galt vor dem Schauer? Was weißt du seit dem Ablesen? Gib der nächsten Person die Zahlen, die sie zum Handeln braucht.",
    solution:"Ich habe früh gegossen, damit von den erwarteten 6 l mehr in die Tonne passt. Der gemessene Millimeter liefert auf 2 m² aber nur 2 l. Mit den übrigen 2 l sind es jetzt 4 l. Das Beet braucht am Freitag 5 l. Bitte bringe noch 1 l Wasser mit."}
],ending:"Der Zeitplan hat eine Folge für die Wassermenge, sobald die Tonne voll wird. Nach einer Messung kannst du neu entscheiden, was noch zu tun ist."});
