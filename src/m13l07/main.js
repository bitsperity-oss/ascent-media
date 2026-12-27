import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { plane } from "../../shared/math/models/plane.js";
import { cuboidTank } from "../../shared/math/models/catchment.js";
import { stockBand } from "../../shared/math/models/stock-band.js";
import { overflowRun } from "../../shared/math/models/overflow-run.js";
import { stockBandPlot } from "../../shared/math/view/stock-band.js";
import { rimGlass } from "../../shared/math/view/rim-glass.js";
import { trough } from "../../shared/math/view/trough.js";
import { label,box } from "../../shared/math/view/draw.js";
import { roofJourney } from "../../shared/math/scenes/roof-journey.js";

const band=stockBand({initial:5,rate:3,low:0,high:1.2,end:6});
const rates=plane([0,6],[-4,5],[90,65,608,249]);
const stocks=plane([0,6],[4,15],[90,64,600,242]);
const tank=cuboidTank(40,30),need=band.upper.peak.y,height=tank.level(need);
const short=overflowRun({capacity:tank.volume(11.51),a:4.2});
const spare=tank.volume(11.52).sub(need);
const story=roofJourney();
function zoom({ctx,p,m,model}){
  if(!model.show){
    trough(ctx,p,{x:137,y:303,scale:10,length:40,depth:30,height:12,level:height.number()});
    label(ctx,"Spitze ohne Überlauf   ·   Skala in cm",380,52,{color:p.ink,size:28});
    return;
  }
  for(const [x,h] of [[189,11.51],[571,11.52]]){
    rimGlass(ctx,p,x,height.number(),h,{show:m.range(.15,2.4)});
  }
}
function peaks({ctx,p,m,model}){
  if(!model.show)return stockBandPlot(ctx,p,rates,band,{rate:true,dy:1,peaks:false,size:23});
  stockBandPlot(ctx,p,stocks,band,{t:6*m.range(0,3.8),size:23});
  label(ctx,"Ohne Rand",97,365,{size:24,color:p.ink,align:"left"});
}
const pfield=(id,name,val,wrong)=>expression(id,name,val,{symbols:["a"],wrong});
exercise({decoration:false,
  lead:"Entwirf den Speicher am Gewächshaus. Er startet mit 5 l. Sechs Minuten lang ist die äußere Rate q(t) = a − t in l/min. Dabei bleibt a fest, aber jeder Wert von 3 bis 4,2 ist möglich. Der waagerechte Boden misst innen 40 cm × 30 cm. Die Wände stehen senkrecht. Es darf kein Wasser überlaufen. Berührung allein ist erlaubt.",
  steps:[{tag:"Modell",title:"Ein Entwurf für alle Zuflüsse",
    question:"Modelliere den Vorrat W(t) in Litern zunächst ohne Rand. Bestimme den Zeitpunkt t* und die Menge M am Hochpunkt für ein beliebiges erlaubtes a. Verwende a und t als Buchstaben.",
    paper:"tide",alt:"Alle möglichen Raten liegen zwischen den parallelen Geraden 3 − t und 4,2 − t. Jede einzelne hat die Steigung −1.",
    paint:({ctx,p})=>stockBandPlot(ctx,p,rates,band,{rate:true,dy:1,peaks:false,size:23}),
    fields:[expression("w","W(t)","5+a*t-t²/2",{symbols:["t","a"],wrong:"Prüfe W(0) = 5 und die Ableitung nach t. Behandle a als Konstante."}),
      pfield("tmax","t* in min","a","An der gesuchten Stelle wechselt die Rate von positiv zu negativ."),
      pfield("M","M(a) in l","5+a²/2","Ersetze t durch den Zeitpunkt der Spitze. Die Anfangsmenge bleibt erhalten.")],
    hint:"Die äußere Rate ist die Steigung von W. Überlege, ob ihre Nullstelle für jedes a in den sechs Minuten liegt.",
    solution:"W(t) = 5 + at − t²/2. Die Rate wechselt bei t = a von positiv zu negativ. Die Stelle liegt stets im Intervall. Einsetzen liefert M(a) = 5 + a²/2. Am Schluss gilt W(6) = 6a − 13 ≥ 5. Auch der kleinere der beiden Randbestände bleibt positiv."},
  proof({tag:"Beweis",title:"Warum reicht ein einziger Extremfall?",
    question:"Zeige, welche Kapazität für alle Zeiten und alle erlaubten a ausreicht und warum keine kleinere genügt. Ordne die tragenden Aussagen oder schreibe einen eigenen Beweis.",
    cards:{
      endpoint:{text:"Nur der größte Schlusswert W(6) entscheidet, ob im ganzen Zeitraum Wasser verloren geht.",error:"Vor dem Ende ist die Rate bereits negativ. Welche frühere Stelle könnte einen höheren Wert liefern?"},
      all:{text:"Damit reicht eine Kapazität von M(4,2) für sämtliche zulässigen Verläufe.",needs:["top","order"]},
      time:{text:"Für jedes feste a gilt W(t) = 5 + a²/2 − (t − a)²/2."},
      sharp:{text:"Bei a = 4,2 und t = 4,2 wird M(4,2) erreicht. Jede kleinere Kapazität lässt in diesem Fall Wasser überlaufen.",needs:["top"]},
      order:{text:"Für 3 ≤ a ≤ 4,2 ist a² ≤ 4,2². Also ist M(a) ≤ M(4,2)."},
      top:{text:"Das abgezogene Quadrat ist nichtnegativ und verschwindet bei t = a in [0, 6]. Der größte Wert für dieses a ist M(a).",needs:["time"]},
      random:{text:"Das Intervall von 3 bis 4,2 bedeutet, dass gleich lange Teilintervalle gleich wahrscheinlich sind.",error:"Wo ist eine Verteilung vorgegeben? Ein Wertebereich allein legt keine Wahrscheinlichkeiten fest."}},
    hint:"Trenne zwei Fragen. Wie groß kann W für ein einziges a werden? Wie groß kann anschließend dieser Höchststand werden? Gib für die notwendige Größe ein erreichbares Beispiel an.",
    solution:"Für alle t gilt W(t) = 5 + a²/2 − (t − a)²/2 ≤ M(a). Gleichheit gilt bei t = a. Auf dem positiven Parameterintervall wächst M streng. Daraus folgt W(t) ≤ M(4,2) für alle Paare. Das Paar (4,2 | 4,2) aus Parameter und Zeit erreicht diese Grenze. Jede kleinere Kapazität wäre dort zu klein.",
    criteria:["Ich behandle die ganze Zeitspanne und den ganzen Parameterbereich.","Ich begründe beide oberen Schranken und nenne einen Fall mit Gleichheit.","Ich zeige sowohl, dass die Kapazität reicht, als auch, dass eine kleinere scheitert."]}),
  {tag:"Dimension",title:"Aus dem Hochpunkt wird eine Wand",
    question:"Berechne die größte erforderliche Menge und zum Vergleich den größten Schlusswert ohne Rand. Bestimme die Mindesthöhe exakt als Bruch in Zentimetern. Nenne außerdem die kleinste ausreichende Innenhöhe in Schritten von 0,01 cm.",
    widget:calculation(reveal({paint:peaks,paper:"meadow",duration:4,
      alt:"Das gesamte Band der äußeren Raten, vom schwächsten bis zum stärksten Zufluss.",
      explain:"Die freien Bestände erreichen ihre größten Werte vor der Schlusszeit. Die obere Spur hat ihre Spitze nach 4,2 Minuten."}),{example:"1000*12/1200"}),
    fields:[number("peak","Erforderliche Menge",need,{unit:"l",wrong:"Werte 5 + a²/2 bei a = 4,2 aus. Runde das Quadrat nicht."}),
      number("last","Größter Schlusswert",band.upper.final,{unit:"l",wrong:"Setze bei größtem a für die Zeit 6 ein, nicht die Zeit des Maximums."}),
      number("h","Mindesthöhe als Bruch",height,{unit:"cm",wrong:"Multipliziere Liter mit 1 000, teile durch 40 · 30 und lass das Ergebnis als Bruch stehen."}),
      number("plan","Kleinste Höhe im Raster",11.52,{unit:"cm",wrong:"Du darfst die exakte Mindesthöhe nicht unterschreiten. Prüfe den nächstkleineren Rasterwert."})],
    hint:"Die Grundfläche hat 1 200 cm². Jeder Zentimeter Höhe bringt 1,2 l. Aus 6a − 13 ergibt sich nur die Schlussmenge.",
    solution:"M(4,2) = 5 + 4,2²/2 = 13,82 l. Der größte Schlusswert beträgt nur 12,20 l. 13 820 cm³ geteilt durch 1 200 cm² ergibt 691/60 cm = 11,5166… cm. Auf dem vorgegebenen Raster sind mindestens 11,52 cm nötig."},
  {tag:"Gegenprobe",title:"Was entscheidet ein Hundertstel?",
    question:"Vergleiche die Angebote 11,51 cm und 11,52 cm beim größten Zufluss. Wie viel läuft beim ersten über, wie viel Platz bleibt beim zweiten im ungünstigsten Augenblick? Gib beide Mengen positiv in ml an.",
    widget:reveal({paint:zoom,paper:"linen",duration:2.6,
      alt:"Der gedachte Höchststand liegt nur knapp unter 12 cm. Die Angebote lassen sich in der Gesamtansicht kaum unterscheiden.",
      explain:"Zwei gleich vergrößerte Randstücke. Die Linie für den Bedarf liegt bei 11,51 cm über der Kante und bei 11,52 cm darunter."}),
    fields:[number("loss","Verlust bei 11,51 cm",short.final.lost.mul(1000),{unit:"ml",wrong:"Multipliziere 11,51 mit 1 200. Wie viel fehlt zu 13 820 cm³?"}),
      number("space","Reserve bei 11,52 cm",spare.mul(1000),{unit:"ml",wrong:"Rechne in Kubikzentimetern. Wie viel liegt die Kapazität über 13 820?"}),
      choice("test","Weshalb genügt das als Gegenprobe für das Raster?",{small:"Das niedrigere Angebot ist fast so gut.",mono:"Die Kapazität wächst streng mit der Höhe. Der direkt kleinere Rasterwert ist schon zu niedrig.",avg:"Im Mittel passen beide."},"mono",
        {wrong:"Wie verändert sich das Volumen, wenn die Wand bei gleicher Grundfläche noch niedriger wird?"})],
    hint:"0,01 cm Höhenänderung ergibt 12 cm³ Unterschied. Beide gesuchten Beträge müssen zusammen 12 ml ergeben.",
    solution:"11,51 cm fassen 13 812 ml. Es fehlen 8 ml. 11,52 cm fassen 13 824 ml und lassen 4 ml frei. Der kleinere Nachbar scheitert. Weil V(h) = 1 200h in cm³ streng wächst, scheitert auch jeder niedrigere Wert."},
  {tag:"Toleranz",title:"Die Werkstatt widerspricht",
    question:"Die tatsächliche Innenhöhe darf bis zu 1 mm unter der bestellten Höhe liegen. Die übrigen Größen bleiben exakt. Welche kleinste Bestellhöhe im Raster garantiert weiterhin das Ziel? Was lässt sich ohne Verteilung von a über ein bloß 10 cm hohes Becken sagen?",
    paper:"clay",alt:"Ein Vergleich von Bestandskurven ohne Rand mit der alten Zwölf-Liter-Grenze. Das Band enthält Verläufe darunter und darüber.",
    paint({ctx,p}){stockBandPlot(ctx,p,stocks,band,{capacity:12,size:23});},
    fields:[number("order","Kleinste Bestellung",11.62,{unit:"cm",wrong:"1 mm entspricht 0,1 cm. Berücksichtige die größte mögliche Unterschreitung."}),
      choice("p","Risiko bei genau 10 cm Innenhöhe",{same:"30 % wie bei den zwei Wetterlagen.",either:"Manche zulässigen a führen zu Überlauf und andere nicht. Das Risiko in Prozent ist unbekannt.",
        always:"Bei jedem erlaubten a läuft Wasser über."},"either",
        {wrong:"Vergleiche a = 3 mit a = 4,2. Wo steht, wie oft welcher Wert vorkommt?"})],
    hint:"Ziehe von deiner vorgeschlagenen Höhe zuerst die volle Toleranz ab. Für das niedrige Becken darfst du Wahrscheinlichkeiten aus anderen Aufgaben nicht übernehmen.",
    solution:"Bei 11,62 cm Bestellung bleiben mindestens 11,52 cm. Eine Stufe tiefer wären nur 11,51 cm garantiert. Bei 10 cm Innenhöhe fasst das Becken 12 l. Für a = 3 reichen sie, für a = 4,2 nicht. Die Häufigkeit ist offen."},
  {tag:"Gutachten",title:"Deine Entscheidung für das Tal",
    question:"Schreibe der Werkstatt eine Empfehlung. Verteidige deine Wahl gegenüber dem Vorschlag, nur den Schlusswert zu beachten. Erkläre, warum diese Rechnung zunächst plausibel wirkt. Schlage eine Alternative bei begrenzter Höhe vor und nenne eine Grenze der Übertragbarkeit.",
    alt:"Das Gewächshaus vom Beginn der Reise. Der Regen erreicht die Dachrinne. Der Entwurf soll den größten Zwischenstand aufnehmen.",
    paint({ctx,m,model}){
      if(model.done)story.bead(ctx,m);
      else{
        story.roof(ctx,m.after(-11));
        box(ctx,19,320,722,61,"#102d2dea",12);
        label(ctx,"Welchen Spielraum braucht das Tal?",380,351,{size:30,color:"#ffefca",face:"Fraunces"});
      }
    },
    fields:[writing("advice","Meine Empfehlung mit Begründung und Modellgrenze")],
    hint:"Unterscheide gesammelte Menge, zeitlichen Verlauf und Platz im Gefäß. Welche Änderung der Grundfläche könnte bei 10 cm tatsächlicher Höhe genügen?",
    solution:"Ich bestelle mindestens 11,62 cm einschließlich 1 mm Toleranz. Die Schlussbilanz zählt Zu- und Abfluss richtig, doch Platz wird schon vor der Entnahme gebraucht. Die gedachte Spitze von 13,82 l übertrifft selbst den größten Schlusswert von 12,2 l. Bei genau 10 cm tatsächlicher Höhe wären stattdessen mindestens 1 382 cm² Boden nötig, etwa 46,1 cm × 30 cm. Wellen, ungenaue Bodenmaße oder ein stärkerer Zufluss sind nicht erfasst. Vor einem realen Bau müsste die Gruppe diese Einflüsse prüfen und eine passende zusätzliche Reserve wählen.",
    criteria:["Ich unterscheide erforderliche Innenhöhe und Bestellung unter Toleranz.","Ich erkläre den Denkfehler mit dem zeitlichen Verlauf und einer Rechnung.","Ich verteidige eine Alternative und benenne eine Annahme, die in der Wirklichkeit geprüft werden muss."]}],
  ending:"Das Dach von damals ist noch dasselbe. Aus einer Fläche wurde eine Menge, aus einer Menge ein zeitlicher Verlauf. Jetzt kannst du begründen, welche Entscheidung für eine ganze Familie möglicher Verläufe trägt."});
