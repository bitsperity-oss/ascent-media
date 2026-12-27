import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { rootCircle } from "../../shared/math/tasks/root-circle.js";
import { unitRoots } from "../../shared/math/models/unit-roots.js";
import { complex } from "../../shared/math/models/complex.js";
import { streamBank } from "../../shared/math/material/stream-bank.js";

const bank=streamBank(),i=complex(0,1);
const rows=["1","i","−1","−i"].map((s,k)=>{
  const v=i.pow(k);
  return [s,number("a"+k,"("+s+")²",String(v.pow(2).re),{wrong:"Quadriere die ganze Zahl. Bei i oder −i gilt i² = −1."}),
    number("b"+k,"("+s+")⁴",String(v.pow(4).re),{wrong:"Nimm das Quadrat aus der mittleren Spalte und quadriere es noch einmal."})];
});
exercise({decoration:false,lead:"Ein Licht steht für eine komplexe Zahl auf dem Einheitskreis. Beginne rechts bei 1. Die Winkel wachsen gegen den Uhrzeigersinn.",
  steps:[
    {tag:"Kreis",title:"Wer trifft die 1?",question:"Markiere alle Winkel, für die z⁴ = 1 gilt. Du kannst jedes Licht durch erneutes Tippen löschen.",
      ...rootCircle(unitRoots(4),{bank,title:"z⁴ = 1"}),fields:[],
      hint:"Die vierte Potenz vervierfacht den Winkel. Wie viele ganze Umdrehungen sind bei 0° ≤ α < 360° dann möglich?",
      solution:"0°, 90°, 180° und 270° führen zu 0°, 360°, 720° und 1080°. Das ist viermal dieselbe Zielrichtung."},
    {tag:"Probe",title:"Zweimal quadrieren",question:"Trage zu jeder Zahl ihr Quadrat und ihre vierte Potenz ein. In dieser Tabelle sind alle Ergebnisse reell.",
      ...ledger({caption:"Die vier markierten Richtungen",columns:["z","z²","z⁴"],rows}),fields:[],
      hint:"Beim Quadrieren von −i werden beide Minuszeichen miteinander multipliziert, ebenso die beiden Faktoren i.",
      solution:"1 und −1 haben das Quadrat 1. Die beiden anderen Zahlen haben das Quadrat −1. Ein zweites Quadrieren liefert jedes Mal 1."},
    proof({tag:"Beweis",title:"Auch zwischen den Lichtern?",question:"Eine Auswahl aus zwölf Winkeln lässt Lücken. Beweise für alle komplexen Zahlen, dass genau die vier gefundenen Punkte z⁴ = 1 erfüllen.",
      cards:{
        split:{text:"Division des Winkels durch 4 liefert 0°, 90°, 180° und 270° als einzige Kandidaten.",needs:["range"]},
        length:{text:"Aus |z|⁴ = 1 und |z| ≥ 0 folgt |z| = 1."},
        visible:{text:"Kein weiteres Licht war im Bild. Also kann es keine weiteren Lösungen geben.",error:"Die Zeichnung zeigt nur zwölf Richtungen. Warum reicht deine Rechnung für jede Richtung und jeden Radius?"},
        finish:{text:"Zu diesen vier Winkeln gehört bei Betrag 1 genau je eine Zahl. Die Probe bestätigt alle vier.",needs:["length","split"]},
        angle:{text:"Mit 0° ≤ α < 360° gilt 4α = 360° · k für ein ganzzahliges k.",needs:["length"]},
        single:{text:"Das Ziel hat Winkel null. Deshalb muss auch 4α genau 0° sein.",error:"Ein voller Umlauf führt zum selben Punkt. Nimm alle ganzzahligen Vielfachen von 360° auf."},
        range:{text:"Wegen 0° ≤ 4α < 1440° sind nur k = 0, 1, 2, 3 möglich.",needs:["angle"]}
      },hint:"Schränke zuerst den Radius ein. Beschränke dann den Startwinkel auf eine Runde und zähle die erlaubten Endwinkel.",
      solution:"Der Betrag muss 1 sein. Für 0° ≤ α < 360° liegt 4α zwischen 0° eingeschlossen und 1440° ausgeschlossen. Unter den Vielfachen von 360° bleiben nur 0°, 360°, 720°, 1080°. Division durch 4 gibt genau die vier geprüften Richtungen.",
      criteria:["Ich schließe alle anderen Radien aus.","Ich beachte volle Umläufe und zähle 360° beim Start nicht doppelt.","Ich begründe die Notwendigkeit und prüfe, dass alle Kandidaten genügen."]}),
    {tag:"Wechsel",title:"Das Ziel wandert nach links",question:"Markiere alle Lösungen von z³ = −1. Welcher kleinste positive Winkelabstand liegt zwischen benachbarten Lösungen?",
      ...rootCircle(unitRoots(3,180),{bank,title:"z³ = −1"}),
      fields:[number("gap","Abstand",120,{unit:"°",wrong:"Teile eine volle Umdrehung durch die Anzahl der verschiedenen Lösungen."})],
      hint:"Das Ziel hat Winkel 180°. Addiere vor dem Teilen durch drei auch volle Umdrehungen.",
      solution:"Der Betrag bleibt 1. Die verdreifachten Winkel sind 180°, 540° und 900°. Division durch 3 ergibt 60°, 180° und 300°. Der Abstand ist 120°, auch über 0° hinweg."}
  ],ending:"Bei einem Ziel auf dem Einheitskreis teilen die n-ten Wurzeln den Kreis in n gleich lange Bögen."});
