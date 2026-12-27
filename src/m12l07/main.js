import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { plane } from "../../shared/math/models/plane.js";
import { stockBand } from "../../shared/math/models/stock-band.js";
import { stockBandPlot } from "../../shared/math/view/stock-band.js";
import { reservoir } from "../../shared/math/models/water.js";
import { label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const family=stockBand({initial:5,rate:4,low:-.2,high:.2,end:6});
const {lower,upper}=family;
const rate=plane([0,6],[-3,5],[79,66,607,256]),zoom=plane([3,5],[11,14],[84,61,594,237]);
const g=plane([0,6],[4,15],[84,63,594,235]);
const tank=t=>reservoir(t,5,upper.zero.number(),13);

function crests({ctx,p,m,model}){
  if(!model.show){stockBandPlot(ctx,p,rate,family,{rate:true,dy:1,peaks:false});return;}
  stockBandPlot(ctx,p,zoom,family,{dx:.2,dy:.5,t:3+2*m.range(0,3.8)});
  label(ctx,"Ausschnitt rund um Minute 4",380,370,{size:24,color:p.ink});
}
function spill({ctx,p,m,model}){
  const t=model.show?6*m.range(0,5):6,water=tank(t);
  stockBandPlot(ctx,p,g,family,{t,capacity:13,actual:model.show?x=>tank(x).volume:null});
  const text=model.show?"Übergelaufen   "+decimal(water.lost,2)+" l     ·     Verblieben   "+decimal(water.volume,2)+" l":
    "Rechnerisches Band ohne Überlauf";
  label(ctx,text,380,374,{size:24,color:p.ink,max:703});
}
const dfield=(id,name,expected,wrong)=>expression(id,name,expected,{symbols:["d"],wrong});

exercise({lead:"Ein Speicher startet mit genau 5 l. Für 0 ≤ t ≤ 6 Minuten ist der wahre Nettozufluss q(t) = 4 − t + δ in l/min. Die Abweichung δ von der Nennrate bleibt während des ganzen Versuchs gleich. Es gilt −0,2 ≤ δ ≤ 0,2. Rechne zunächst ohne Überlauf. Schreibe d für δ.",decoration:false,
  steps:[{tag:"Modell",title:"Eine Kurve für jeden Versatz",
    question:"Gib V(t) mit den Variablen t und d an. Finde die Zeit des Maximums und den zugehörigen Höchststand jeweils als Term in d. Was unterscheidet einen festen Versatz von neu gezogenen Messfehlern?",
    paper:"tide",paint:({ctx,p})=>stockBandPlot(ctx,p,rate,family,{rate:true,dy:1,peaks:false}),
    alt:"Die fallenden Geraden q = 3,8 − t und q = 4,2 − t begrenzen die möglichen Raten. Dazwischen verlaufen parallele Geraden.",
    fields:[expression("V","V(t)","5+(4+d)t-t²/2",{symbols:["t","d"],wrong:"Die konstante Abweichung d wirkt über t Minuten. Prüfe V(0) und die Ableitung."}),
      dfield("when","Zeitpunkt in min","4+d","Löse q(t) = 0 nach t auf. d darf in der Lösung stehen."),
      dfield("M","Höchststand in l","5+(4+d)^2/2","Setze die veränderte Zeit ein. Das positive Dreieck hat die Grundseite und Anfangshöhe 4 + d."),
      choice("type","Möglicher Verlauf",{change:"Ich darf in jeder Minute eine neue Gerade wählen.",one:"Ein Versuch bleibt auf einer einzigen Geraden. Ein Wahrscheinlichkeitsgesetz ist nicht gegeben."},"one",
        {wrong:"Unbekannt und zeitlich veränderlich sind verschiedene Eigenschaften."})],
    hint:"Integriere 4 + d − t. Ersetze anschließend t durch die Nullstelle der Rate. Prüfe, ob diese für alle d im Zeitfenster liegt.",
    solution:"V(t) = 5 + (4+d)t − t²/2. q wechselt bei t = 4+d von positiv zu negativ. Die Stelle liegt zwischen 3,8 und 4,2 min, also im Inneren. Dort ist M(d) = 5 + (4+d)²/2. Jedes d legt eine ganze Kurve fest."},
  {tag:"Grenzen",title:"Die Spitze wandert mit",
    question:"Bestimme für die beiden Randwerte von d jeweils den Zeitpunkt und den Höchststand. Um wie viel unterschätzt der Wert bei genau vier Minuten das tatsächliche Maximum bei d = 0,2?",
    widget:reveal({paint:crests,paper:"linen",duration:4,alt:"Der Bereich möglicher Raten schneidet die Nullachse in der Nähe von Minute vier.",
      explain:"Die Vergrößerung zeigt zwei verschiedene Hochpunkte bei (3,8 | 12,22) und (4,2 | 13,82)."}),
    fields:[number("early","Zeit bei d = −0,2",String(lower.peak.x),{unit:"min",wrong:"Die schwächere Rate erreicht zuerst null."}),
      number("low","Maximum bei d = −0,2",String(lower.peak.y),{unit:"l",wrong:"Setze 3,8 für 4 + d in den quadratischen Term ein."}),
      number("late","Zeit bei d = +0,2",String(upper.peak.x),{unit:"min",wrong:"Ein größerer Anfangswert verschiebt die Nullstelle nach rechts."}),
      number("high","Maximum bei d = +0,2",String(upper.peak.y),{unit:"l",wrong:"Rechne mit 4,2 statt 4. Runde das Quadrat nicht vorher."}),
      number("gap","Unterschätzung",String(upper.peak.y.sub(upper.stock.exact(4))),{unit:"l",wrong:"Von 4 bis 4,2 bleibt ein kleines positives Dreieck übrig."})],
    hint:"Der Basisterm 13 + 4d ist nur der Wert bei t = 4. Entwickle das Quadrat in M(d) vollständig.",
    solution:"Bei d = −0,2 erhalten wir 5 + 3,8²/2 = 12,22 l nach 3,8 min. Bei d = +0,2 sind es 5 + 4,2²/2 = 13,82 l nach 4,2 min. Bei Minute 4 waren es erst 13,8 l. Das fehlende Dreieck hat 0,2 · 0,2/2 = 0,02 l."},
  proof({tag:"Beweis",title:"Gibt es Lücken zwischen den Spitzen?",
    question:"Zeige, dass genau alle Höchststände von 12,22 bis 13,82 l möglich sind. Begründe auch, weshalb das kein 95-Prozent-Intervall ist. Ordne die passenden Aussagen oder schreibe selbst.",
    cards:{
      range:{text:"Die beiden Randwerte sind 12,22 und 13,82 l. Wegen des Anstiegs bleibt M zwischen ihnen.",needs:["up"]},
      chance:{text:"Die Grenzen für d sind vorgegeben. Ohne Verteilungsannahme ergibt sich daraus keine 95-Prozent-Wahrscheinlichkeit."},
      false:{text:"Zwei berechnete Randwerte schließen auch ohne Untersuchung der Funktion jede Lücke aus.",error:"Eine Sprungfunktion könnte Zwischenwerte überspringen. Welches Merkmal von M schließt einen Sprung aus?"},
      all:{text:"Nach dem Zwischenwertsatz nimmt M auch jeden Wert zwischen den Grenzen an.",needs:["range","smooth"]},
      up:{text:"M′(d) = 4 + d ist im ganzen Intervall positiv. M ist also streng wachsend."},
      smooth:{text:"M(d) = 5 + (4+d)²/2 ist als Polynom auf dem ganzen Parameterintervall stetig."}},
    hint:"Monotonie liefert die äußeren Schranken. Was liefert die dazwischenliegenden Werte? Was müsste für eine prozentuale Aussage bekannt sein?",
    criteria:["Ich habe begründet, weshalb die Randwerte die kleinste und größte Spitze liefern.","Ich nutze Stetigkeit oder eine gültige Umkehrung, um jede Lücke auszuschließen.","Ich unterscheide die gegebenen Schranken von einem Wahrscheinlichkeitsmodell."],
    solution:"M wächst streng, weil M′(d) ≥ 3,8 > 0. Als Polynom ist M stetig. Aus den Randwerten und dem Zwischenwertsatz folgt die Menge aller Höchststände von 12,22 bis einschließlich 13,82 l. Die Schranken gelten für jede erlaubte konstante Abweichung. Über deren Häufigkeit wurde nichts vorausgesetzt."}),
  {tag:"Rückbezug",title:"Eine Kante bei 13 Litern",
    question:"Beim stärksten Zufluss ist d = 0,2. Der Speicher fasst nur 13 l. Alles über der Kante geht verloren. Die vorgegebene Rate beschreibt weiterhin den Anschluss. Vergleiche den Endbestand ohne Kante mit dem wirklichen Endbestand. Welche Kapazität hätte jeden zulässigen Verlauf ohne Verlust aufgenommen?",
    widget:reveal({paint:spill,duration:5.2,paper:"meadow",
      alt:"Das Band der freien Vorratskurven berührt und überschreitet die gestrichelte Grenze von dreizehn Litern.",
      explain:"Die wirkliche Kurve bleibt zunächst am Rand und fällt dann dauerhaft unter die freie Kurve. Bis zum Ende fehlen 0,82 Liter."}),
    fields:[number("free","Endstand ohne Kante",String(upper.final),{unit:"l",wrong:"Berechne V(6) mit d = 0,2. Die Schlussmarke liegt hinter dem Hochpunkt."}),
      number("lost","Übergelaufen",String(upper.peak.y.sub(13)),{unit:"l",wrong:"Was liegt am höchsten Punkt der freien Kurve über dem Rand?"}),
      number("actual","Wirklicher Endstand",tank(6).volume.toFixed(2),{unit:"l",wrong:"Bereits verlorenes Wasser fehlt auch später. Ziehe es von der freien Schlussmarke ab."}),
      number("capacity","Kleinste sichere Kapazität",String(upper.peak.y),{unit:"l",wrong:"Betrachte den größten aller möglichen Höchststände."}),
      choice("claim","Reichen 13 Liter?",{never:"Sie reichen in keinem Fall.",yes:"Ja, alle Endwerte liegen darunter.",no:"Sie reichen für manche Verläufe. Bei positiver Abweichung entsteht ein Verlust vor dem Ende."},"no",
        {wrong:"Bei d = 0 erreicht der Vorrat den Rand gerade. Was bewirkt ein etwas größerer Wert?"})],
    hint:"Prüfe die höchste Stelle vor der Endzeit. Nach dem Maximum fließt ein Dreieck von 1,8 · 1,8/2 Litern ab.",
    solution:"Ohne Kante wäre V(6) = 5 + 4,2 · 6 − 18 = 12,2 l. Vorher gingen bereits 13,82 − 13 = 0,82 l verloren. Am Ende sind 11,38 l da, ebenso 13 − 1,8²/2. Für alle Fälle sind mindestens 13,82 l nötig. Das gilt im Modell ohne Wellen und mit dem angegebenen konstanten Versatz."}]});
