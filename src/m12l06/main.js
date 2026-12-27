import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve } from "../../shared/math/view/plot.js";
import { line } from "../../shared/math/view/draw.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";

function drawing(coefficients,end,alt,explain,paper){
  const tank=quadraticStock(coefficients,0,end);
  const g=plane([0,end],[-2,4],[84,57,602,261]);
  const panels=stockPanels(tank,{stockRange:[4,14],rateRange:[-4,4]});
  return reveal({paper,alt,explain,duration:4.5,paint({ctx,p,m,model}){
    if(model.show){
      panels.paint(ctx,p,end*m.range(0,4.4),{full:false,marks:[0,tank.turn,end]});return;
    }
    chart(ctx,p,g,{yTitle:"q in l/min",xTitle:"Zeit in min"});
    line(ctx,[g.point(0,0),g.point(end,0)],p.ink,2.1);
    curve(ctx,g,tank.rate.value,p.other,{width:5.5});
  }});
}
shortTest({lead:"Ein Tank enthält 5 l. Der Nettozufluss q(t) = 4 − t in l/min gilt für 0 ≤ t ≤ 6 Minuten. Es gibt keinen Überlauf und keine weiteren Verluste.",decoration:false,
  steps:[{title:"Reicht der Blick auf die Schlussmarke?",
    question:"Gib V(t) in Litern an. Wann steht das Wasser am höchsten? Nenne die Menge zu diesem Zeitpunkt, die anschließend abfließende Menge als positiven Wert und den Endbestand. Begründe, warum der höchste Stand wirklich der größte im ganzen Zeitraum ist.",
    widget:drawing([5,4,-.5],6,"Die Rate fällt von vier auf minus zwei Liter pro Minute.","Der Vorrat steigt von 5 bis 13 Liter und fällt danach auf 11 Liter.","linen"),
    fields:[term("V","V(t)","t","5+4t-t²/2",{wrong:"Prüfe die Ableitung und V(0). q(t) ist der Nettozufluss."}),
      number("t","Zeit des Höchststands",4,{unit:"min",wrong:"Wann wechselt q das Vorzeichen?"}),
      number("high","Höchststand",13,{unit:"l",wrong:"Das positive Dreieck kommt zum Startwert hinzu."}),
      number("loss","Danach abgeflossen",2,{unit:"l",wrong:"Bestimme den Betrag der negativen Dreiecksfläche."}),
      number("end","Endbestand",11,{unit:"l",wrong:"Kontrolliere dein Ergebnis durch Einsetzen von t = 6 in V."}),
      choice("why","Begründung",{rate:"q hat am Anfang den größten Wert.",zero:"Jede Nullstelle von q ist ein Maximum von V.",sign:"V steigt bis zur Nullstelle von q und fällt danach bis zum rechten Rand."},"sign",
        {wrong:"Untersuche auf beiden Seiten der Nullstelle die Richtung der Änderung."})],
    hint:"Welche Fläche kommt bis zur Nullstelle hinzu? Welche Fläche zählt anschließend mit einem Minuszeichen?",
    solution:"V(t) = 5 + 4t − t²/2. q ist bis Minute 4 positiv und danach negativ. Zum Startwert kommen 4 · 4/2 = 8 l. Das Maximum beträgt 13 l bei 4 min. Danach gehen 2 · 2/2 = 2 l verloren. V(6) = 11 l. Das Maximum übertrifft beide Randwerte."}]},
  {title:"Eine Pumpe läuft an",question:"Ein anderer Tank startet mit 8 l. Die Rate ist jetzt q(t) = t − 2 in l/min für 0 ≤ t ≤ 5 Minuten. Der Tank bleibt im zulässigen Bereich. Bestimme seine Vorratsfunktion, den kleinsten und den größten Bestand sowie die Zeit des Maximums. Woran erkennst du es?",
    widget:drawing([8,-2,.5],5,"Die Rate wächst von minus zwei bis drei Liter pro Minute.","Das Minimum von sechs Litern liegt bei Minute zwei. Der rechte Rand ist mit 10,5 Litern höher als der linke.","tide"),
    fields:[term("V","V(t)","t","8-2t+t^2/2",{wrong:"Die Konstante ist der neue Anfangsbestand. Die Ableitung soll t − 2 sein."}),
      number("low","Kleinster Bestand",6,{unit:"l",wrong:"Bis Minute zwei geht Wasser verloren. Bestimme das negative Dreieck."}),
      number("max","Größter Bestand","10,5",{unit:"l",wrong:"Vergleiche den Anfang mit dem Wert nach fünf Minuten."}),
      number("when","Zeit des Maximums",5,{unit:"min",wrong:"Ist die Nullstelle der Rate diesmal eine Hochstelle?"}),
      choice("why","Nachweis",{middle:"Die Rate ist in der Mitte null, dort ist der Vorrat am größten.",ends:"Innen liegt nur ein Minimum. Der Endwert übertrifft den Anfangswert.",last:"Positive Rate am Ende genügt immer für ein absolutes Maximum dort."},"ends",
        {wrong:"Ein Anstieg am Ende muss frühere Verluste nicht ausgleichen. Rechne beide Randwerte aus."})],
    hint:"Prüfe das Vorzeichen von q auf den beiden Seiten von 2. Die letzten drei Minuten bringen ein positives Dreieck.",
    solution:"V(t) = 8 − 2t + t²/2. Zunächst fallen 2 l weg, dann kommen 3 · 3/2 = 4,5 l hinzu. Das ergibt 6 l als Minimum bei t = 2. Von den beiden Randwerten 8 l und 10,5 l ist V(5) der größere. Das Maximum liegt bei 5 min."});
