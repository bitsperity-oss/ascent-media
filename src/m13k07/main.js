import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { levelEnvelope } from "../../shared/math/models/level-envelope.js";
import { envelopePlot } from "../../shared/math/view/level-envelope.js";
import { gaugeCrossing } from "../../shared/math/scenes/gauge-crossing.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { box,line,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const readings=[{t:0,value:2,error:.05},{t:2,value:2,error:.05}];
const windowFor=n=>{
  const E=levelEnvelope(readings,n/100);
  return {...envelopePlot(E,[1.4,2.6],{dy:.2}),E};
};
const initial=windowFor(30),crossing=gaugeCrossing();
const change=adjust({paper:"tide",
  controls:[{key:"speed",min:20,max:45,start:30,label:"Schranke v in m/h",format:n=>decimal(n/100)}],
  alt:"Verändere die Neigung der Randgeraden, bis die oberste mögliche Höhe die Marke gerade erreicht.",
  describe:({speed})=>"Bei deiner Schranke beträgt die Obergrenze "+decimal(windowFor(speed).E.peak.hi.number())+" m.",
  paint({ctx,p,model}){
    const b=windowFor(model.positions.speed);
    b.paint(ctx,p,{level:2.4,intersection:1,top:1,title:"Marke bei 2,40 m"});
    label(ctx,"Spitze   "+decimal(b.E.peak.hi.number())+" m",93,372,{size:26,color:p.mark,align:"left"});
  }});
const bounds=reveal({paper:"linen",duration:3.8,alt:"Die Kappen um die Messpunkte zeigen den möglichen Fehler in beide Richtungen. Die waagerechte Linie ist die Marke.",
  explain:"Die höchste Spitze liegt in der Mitte. Zu einer der Messungen ist es immer höchstens eine Stunde.",
  paint({ctx,p,m,model}){initial.paint(ctx,p,{level:2.4,title:"Die Marke bei 2,40 m",intersection:model.show?m.range(0,2):0,top:model.show?m.range(2,3.8):0});}});
exercise({decoration:false,lead:"Eine neue Messreihe am Steg. Um 8 und 10 Uhr werden jeweils 2,00 m gemeldet. Beide Ablesungen können um bis zu 0,05 m abweichen. Für jede Zeitspanne gilt |Δh| ≤ v · Δt mit v = 0,30 m/h. Eine Farbmarke bei 2,40 m soll zwischen den Messungen trocken bleiben. Berührung zählt als nass.",
  steps:[{tag:"Fehler",title:"Wie hoch könnte das Wasser schon am Anfang sein?",
    question:"Gehe von einer gemeinsamen Nullmarke und exakten Uhrzeiten aus. Gib die äußersten möglichen wahren Höhen bei jeder der beiden Ablesungen an. Darf man den möglichen Fehler halbieren, weil beide Anzeigen gleich sind?",
    paper:"linen",alt:"Eine rot markierte Höhe von 2,40 m liegt über der abgelesenen Höhe von 2 m.",
    paint({ctx}){
      crossing.draw(ctx,2,{badge:"Ablesung   ·   2 m"});
      const y=crossing.y(2.4);
      line(ctx,[[69,y],[208,y]],"#fff2d6",9);
      line(ctx,[[69,y],[208,y]],"#a03921",4);
      box(ctx,205,y-18,104,36,"#243c30ea",5);
      label(ctx,"2,40 m",256,y,{color:"#fff3d4",size:25});
    },
    fields:[number("low","Kleinste mögliche Höhe",initial.E.readings[0].lo,{unit:"m",wrong:"Auch eine zu hohe Anzeige ist möglich. Ziehe den maximalen Fehler ab."}),
      number("high","Größte mögliche Höhe",initial.E.readings[0].hi,{unit:"m",wrong:"Wie weit könnte der wahre Wert über 2 m liegen?"}),
      choice("err","Ist die Halbierung sicher?",{yes:"Ja, zwei Beobachtungen halbieren jede Unsicherheit.",no:"Nein. Beide Anzeigen könnten den wahren Pegel um denselben Betrag unterschätzen."},"no",
        {wrong:"Denke an eine falsch gesetzte Nullmarke. Welche Richtung hätten die beiden Fehler?"})],
    hint:"Der Abstand zwischen wahrer Höhe und Anzeige darf bei jeder Ablesung höchstens 5 cm sein. Auch die Grenzen sind erlaubt.",
    solution:"Für beide Zeitpunkte gilt 1,95 m ≤ h ≤ 2,05 m. Beide Ablesungen könnten zugleich um 5 cm zu niedrig sein. Es gibt keine Garantie für einen Ausgleich."},
  {tag:"Zeit",title:"Der ungünstigste Zeitpunkt",
    question:"Betrachte einen beliebigen Zeitpunkt zwischen 8 und 10 Uhr. Wie weit ist er höchstens von der näheren Messung entfernt? Begründe, wo diese Grenze erreicht wird.",
    paper:"meadow",alt:"t zählt Stunden seit 8 Uhr. Die Abstände zu den Messpunkten betragen t und 2 minus t.",
    paint({ctx,p,m}){mathLines(ctx,p,m,[[0,"0 ≤ t ≤ 2"],[0,"d(t) = min(t, 2 − t)"],[0,"d(t) ≤ ?"]],{size:42});},
    fields:[number("time","Größter Abstand zur näheren Messung",1,{unit:"h",wrong:"Vor 9 Uhr ist der erste Messpunkt näher, nach 9 Uhr der zweite."}),
      choice("reason","Beleg",{late:"Um zehn sind zwei Stunden seit der ersten Messung vergangen.",
        mid:"Bis neun ist t ≤ 1, danach 2 − t ≤ 1. Um neun sind beide Abstände eins.",
        exact:"Weil die Anzeigen übereinstimmen, ist der Abstand immer gleich."},"mid",
        {wrong:"Betrachte immer den kleineren der beiden zeitlichen Abstände."})],
    hint:"Teile das Zeitfenster in zwei Hälften. Die weiter entfernte Messung muss nicht die schärfere Grenze liefern.",
    solution:"d(t) = min(t, 2 − t) ist links der Mitte t und rechts davon 2 − t. Das Maximum von einer Stunde wird genau um neun erreicht."},
  {tag:"Grenze",title:"Was folgt für die Farbe?",
    question:"Berechne die kleinste garantiert ausreichende obere Schranke für die Höhe im ganzen Zeitfenster. Welche Luft bleibt mindestens bis zur Farbmarke? Begründe, ob die Schranke erreichbar ist.",
    widget:bounds,
    fields:[number("u","Schärfste obere Schranke",initial.E.peak.hi,{unit:"m",wrong:"Beginne am oberen Ende des Messintervalls. Addiere den möglichen Anstieg seit der näheren Messung."}),
      number("gap","Mindestabstand zur Marke",5,{unit:"cm",wrong:"Rechne in Zentimetern und ziehe deine Obergrenze von 240 cm ab."}),
      choice("path","Welche Spur belegt die Schärfe?",{a:"Start bei 2 m, zwei Stunden durchgehend steigen.",b:"Start bei 2,05 m, eine Stunde mit 0,30 m/h steigen und genauso schnell zurück.",c:"Die beiden Anzeigen durch eine Gerade verbinden."},"b",
        {wrong:"Die Spur muss beide Fehlerintervalle treffen und an der höchsten Stelle deine Schranke erreichen."})],
    hint:"Tatsächliche Höhe ≤ 2,05 m + 0,30 m/h · d. Kannst du auf beiden Seiten der Mitte Gleichheit herstellen?",
    solution:"Jederzeit gilt h ≤ 2,05 + 0,30 · 1 = 2,35 in Metern. Mit beiden wahren Randwerten bei 2,05 m und vollem Anstieg und Abfall trifft man die Grenze. Mindestens 5 cm bleiben frei. Die Marke bleibt im Modell trocken."},
  {tag:"Empfindlichkeit",title:"Wie weit trägt das Urteil?",
    question:"Verändere die Annahme v so, dass die Marke im ungünstigsten Fall gerade berührt wird. Der Messfehler bleibt gleich. Gib auch für beliebige reelle v ≥ 0 an, wann Trockenheit garantiert ist.",
    widget:change,validate:({speed=30})=>speed===35?null:speed<35?"Oben ist noch ein Abstand sichtbar.":"Die höchste Spitze liegt schon über der Marke.",
    fields:[number("critical","Kritische Schranke v",.35,{unit:"m/h",wrong:"Löse 2,05 + v · 1 = 2,40 in den gegebenen Einheiten."}),
      choice("strict","Garantie für …",{le:"v ≤ 0,35 m/h",lt:"v < 0,35 m/h",none:"nur v = 0,30 m/h"},"lt",
      {wrong:"Die Marke darf auch nicht berührt werden. Der Grenzverlauf ist als stückweise lineare Spur erlaubt."})],
    hint:"Eine Garantie muss auch für das ungünstigste erlaubte Beispiel stimmen. Ersetze in der letzten Rechnung 0,30 durch v.",
    solution:"Der Spielraum beträgt 2,40 − 2,05 = 0,35 m für eine Stunde. Bei v = 0,35 m/h ist Berührung möglich. Derselbe Verlauf ist auch bei jeder größeren Schranke erlaubt. Deshalb ist die Bedingung v < 0,35 m/h genau richtig."},
  {tag:"Bericht",title:"Schreibe der Messgruppe",
    question:"Verfasse ein kurzes Urteil für den ursprünglichen Wert v = 0,30 m/h. Nenne Zeitraum, Mindestabstand, Grenzen der Aussage und eine mögliche Fehlerquelle. Die Gruppe darf einmal zusätzlich messen. Wann wäre das günstig, und was ergäbe erneut dieselbe Anzeige mit demselben Fehler?",
    paper:"meadow",alt:"Drei Ablesungen bei t gleich 0, 1 und 2 Stunden sind als mögliche Verbesserung zu bedenken.",
    paint({ctx,p,m}){mathLines(ctx,p,m,[[0,"8 Uhr   bis   10 Uhr"],[0,"2,00 m ± 0,05 m"],[0,"v = 0,30 m/h"],[0,"Eine weitere Ablesung"]],{size:37});},
    fields:[writing("report","Mein Bericht")],
    hint:"Teile die längste Lücke in gleich große Stücke. Die Hälfte der neuen längsten Lücke bestimmt den Abstand zur nächsten Messung.",
    solution:"Von 8 bis 10 Uhr bleiben mindestens 5 cm bis zur Marke, sofern Fehler, Uhrzeiten, Bezugsniveau und maximale Änderung stimmen. Ein Sprung durch Öffnen eines Wehrs könnte die Annahme entkräften. Für den Rest des Tages folgt nichts. Um 9 Uhr teilt eine Ablesung die Lücke optimal in zwei Abschnitte von je einer Stunde. Bei jeder anderen Wahl wäre einer länger. Erneut 2,00 m ± 0,05 m gibt höchstens 2,05 + 0,30 · 0,5 = 2,20 m. Der garantierte Abstand wächst auf 20 cm.",
    criteria:["Ich habe die garantierten 5 cm dem richtigen Zeitraum und den Annahmen zugeordnet.","Ich nenne eine konkrete Fehlerquelle und eine Grenze der Übertragbarkeit.","Ich begründe den Messzeitpunkt über die längste Lücke und rechne die neue Garantie mit Fehler vor."]}]
});
