import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { normalTable } from "../../shared/math/tasks/normal-table.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { normal } from "../../shared/math/models/normal.js";
import { plane } from "../../shared/math/models/plane.js";
import { changeOfScale } from "../../shared/math/models/change-of-scale.js";
import { densityFrame } from "../../shared/math/view/density-chart.js";
import { bell } from "../../shared/math/view/bell.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";
import { notation } from "../../shared/math/view/notation.js";
import { track } from "../../shared/math/core/motion.js";
import { chart } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";

const law=normal(0,2),z=changeOfScale(law),band=z.interval(-.5,.5),fine=z.interval(-.05,.05);
const ruler=brassRule(-3,3);
function scale({ctx,p,m,model}){
  const k=model.show?m.range(0,2.4):0,c=changeOfScale(law,0,1+k);
  const domain=plane([-6,6],[0,.46],[84,65,620,237]);
  chart(ctx,p,domain,{dx:1,dy:.1,yTitle:"Dichte",xTitle:k===0?"mm":k===1?"z":""});
  bell(ctx,p,domain,c.Y,{lo:c.map(-.5),hi:c.map(.5)});
  notation(ctx,p,["Teiler",decimal(c.unit,2)],355,368,{size:31});
}
const pct=event=>(100*event.mass).toFixed(2).replace(".",",");
function withTable(half,paper){
  return illustrated({widget:normalTable(null)},{paper,height:319,
    alt:"Die ursprüngliche Normaldichte mit dem Bereich von minus "+decimal(half)+" bis plus "+decimal(half)+" Millimeter.",
    paint({ctx,p}){
      const g=plane([-6,6],[0,.22],[90,57,616,191]);
      densityFrame(ctx,p,g,{unit:"mm",dx:2,dy:.05});
      bell(ctx,p,g,law,{lo:-half,hi:half});
    }});
}

exercise({lead:"Ein Gerät zeigt den Messfehler X auf den nächsten ganzen Millimeter gerundet an. Im Modell ist X normalverteilt mit μ = 0 mm und σ = 2 mm. Bei genau halben Schritten wählen wir die größere Zahl.",decoration:false,
  steps:[
    {tag:"Modell",title:"Was steckt hinter der Null?",question:"Das Display zeigt 0 mm. Welches Intervall möglicher Messfehler gehört dazu? Gib beide Grenzen und die genaue Zuordnung der Randwerte an.",
      widget:reveal({paper:"night",duration:3.7,alt:"Der Zeiger steht bei 0,28 mm und die Anzeige bei null.",
        explain:"Die Markierungen liegen jeweils auf halbem Weg zur benachbarten Anzeige.",
        paint({ctx,m,model}){
          const value=model.show?m.at(track([0,.28],[1.3,-.48],[2.5,.48],[3.6,.56])):.28;
          const x=Math.round(100*value)/100;
          ruler.paint(ctx,380,211,x,{caption:"Fehler   "+decimal(x)+" mm",readout:decimal(Math.floor(x+.5))+" mm",
            ...(model.show?{lo:-.5,hi:.5}:{})});
        }}),
      fields:[number("a","Linke Grenze",-.5,{unit:"mm",wrong:"Die Anzeige links neben null ist −1. Nimm die Mitte zwischen beiden Zahlen."}),
        number("b","Rechte Grenze",.5,{unit:"mm",wrong:"Die Anzeige springt auf 1, sobald die Mitte zwischen 0 und 1 erreicht ist."}),
        choice("bound","Beim halben Schritt",{left:"Nur der linke Rand gehört zur Anzeige 0.",right:"Nur der rechte Rand gehört dazu.",both:"Beide gehören dazu."},"left",
          {wrong:"Die größere der Zahlen −1 und 0 ist null. Was geschieht auf der anderen Seite?"})],
      hint:"Benutze je eine halbe Schrittweite nach links und rechts. Entscheide an beiden Enden anhand der Rundungsregel.",
      solution:"Die Nullanzeige gehört zu −0,5 ≤ X < 0,5 in Millimetern. Genau −0,5 rundet auf 0, genau 0,5 auf 1. Diese beiden Einzelwerte beeinflussen die Wahrscheinlichkeit nicht."},
    {tag:"Maßstab",title:"Wie breit ist ein Millimeter auf der z-Achse?",question:"Standardisiere die beiden Grenzen und gib an, wie sich die Dichtehöhe beim Übergang zur z-Skala ändert.",
      widget:reveal({paper:"linen",paint:scale,alt:"Die Schraffur reicht auf der Millimeterskala von −0,5 bis 0,5.",
        explain:"Die Breite halbiert sich, die Höhe verdoppelt sich. So bleibt die Fläche gleich."}),
      fields:[number("lo","Linke z-Grenze",band.lo,{wrong:"Teile −0,5 mm durch die Standardabweichung 2 mm."}),
        number("hi","Rechte z-Grenze",band.hi,{wrong:"Die Mittelwertverschiebung entfällt. Teile durch Sigma."}),
        number("factor","Faktor für die Höhe",2,{wrong:"Die Breite wird halb so groß. Welcher Faktor in der Höhe erhält die Fläche?"})],
      hint:"Hier ist z = X/2, wenn du X in Millimetern einsetzt. Das Verhältnis ist einheitenlos.",
      solution:"Die Grenzen sind −0,25 und 0,25. Die Breite wird von 1 auf 0,5 verkleinert. Die Dichtehöhe verdoppelt sich am zugehörigen Punkt."},
    {tag:"Chance",title:"Wie oft erscheint die Null?",question:"Nutze die digitale Tabelle für die Standardnormalverteilung. Berechne die Chance der Nullanzeige auf zwei Nachkommastellen in Prozent. Wie viele Nullen erwartet man bei 1 000 solchen Messungen ungefähr? Runde die erwartete Anzahl auf eine ganze Zahl.",
      ...withTable(.5,"meadow"),
      fields:[rounded("pct","Chance der Nullanzeige",pct(band),{unit:"%",wrong:"Die Tabelle erwartet Grenzen in z. Verwende die Differenz der beiden Φ-Werte und multipliziere sie mit 100."}),
        number("total","Gerundete erwartete Anzahl",197,{wrong:"Multipliziere die Wahrscheinlichkeit als Anteil mit 1 000 und runde anschließend."}),
        choice("meaning","Was folgt aus einer Nullanzeige?",{ideal:"Das Gerät misst immer fehlerfrei.",inside:"Der Fehler fällt in die Rundungsklasse um null. Er muss nicht genau null sein.",half:"Der Fehler ist mit Wahrscheinlichkeit ein halb genau null."},"inside",
          {wrong:"Wie würde das Display einen positiven Fehler von 0,28 mm anzeigen?"})],
      hint:"Verwende −0,25 und 0,25 in der Tabelle. Für den Erwartungswert zählt jede Messung mit derselben Trefferchance.",
      solution:"Φ(0,25) − Φ(−0,25) ≈ 0,5987063 − 0,4012937 = 0,1974126. Das sind rund 19,74 %. Von 1 000 Messungen erwarten wir etwa 197 Nullanzeigen. Eine Nullanzeige beweist keine Fehlerfreiheit."},
    {tag:"Rückbezug",title:"Wenn das Display eine Stelle mehr zeigt",question:"Das Gerät rundet nun auf 0,1 mm. Die tatsächliche Fehlerverteilung bleibt gleich. Berechne die halbe Schrittweite, die obere z-Grenze und die Chance der Anzeige 0,0 mm in Prozent mit drei Nachkommastellen. Warum ist es nicht genau ein Zehntel der bisherigen Chance?",
      ...withTable(.05,"tide"),
      fields:[number("half","Halbe Schrittweite","1/20",{unit:"mm",wrong:"Teile 0,1 mm durch zwei."}),
        number("z","z am rechten Rand",fine.hi,{wrong:"Teile die neue halbe Schrittweite durch σ. Die untere Grenze liegt symmetrisch dazu."}),
        rounded("new","Chance der Anzeige 0,0 mm",(100*fine.mass).toFixed(3).replace(".",","),{unit:"%",wrong:"Verwende beide neuen z-Grenzen. Die Tabelle gibt die Fläche als Anteil aus."}),
        choice("density","Vergleich mit einem Zehntel",{fixed:"Die Dichte ist konstant. Jede zehnmal schmalere Klasse trägt genau ein Zehntel.",higher:"Das engere Band liegt um den Gipfel. Seine mittlere Dichte ist größer. Die Chance liegt deshalb etwas über einem Zehntel.",device:"Eine feinere Anzeige verkleinert die tatsächliche Streuung."},"higher",
          {wrong:"Vergleiche die Höhe nahe der Mitte mit der Höhe an den Rändern des breiteren Streifens."})],
      hint:"Die Grenzen der neuen Klasse sind −0,05 und 0,05 mm. Der Quotient aus Fläche und Breite ist die mittlere Dichte im Intervall.",
      solution:"Aus ±0,05 mm wird z = ±0,025. Die Fläche beträgt rund 0,019945, also 1,995 %. Ein Zehntel der früheren Wahrscheinlichkeit wäre rund 1,974 %. Das engere Band lässt die flacheren Ränder weg. Die Anzeige verfeinert sich, die Messfehler selbst werden dadurch nicht kleiner."}
  ]});
