import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { overflowRun } from "../../shared/math/models/overflow-run.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { overflowTrace } from "../../shared/math/view/overflow-trace.js";
import { chart } from "../../shared/math/view/chart.js";
import { plane } from "../../shared/math/models/plane.js";
import { line,label } from "../../shared/math/view/draw.js";

const trial=overflowRun(),fresh=overflowRun({initial:9,a:3});
function graph(r){
  const pair=overflowTrace(r,{rateRange:[-4,4]}),clock=decimalTrack(2,[0,0],[4.7,6]);
  const g=plane([0,6],[-4,4],[88,73,581,248]);
  return reveal({paper:r===trial?"tide":"meadow",duration:5,
    alt:"Die Gerade der äußeren Rate beginnt bei "+r.A+" und endet bei "+r.final.q+" Litern pro Minute.",
    explain:"Im oberen Diagramm trennen sich die Bestände am Rand. Die markierte positive Fläche ab dem ersten Kontakt geht in den Überlauf.",
    paint({ctx,p,m,model}){
      if(model.show)return pair.paint(ctx,p,m.at(clock),{compare:true,spill:true});
      chart(ctx,p,g,{yTitle:"Äußere Rate in l/min",xTitle:"Zeit in min",dx:1,dy:2});
      line(ctx,[g.point(0,0),g.point(6,0)],p.ink,2.4);
      line(ctx,[g.point(0,r.A.number()),g.point(6,r.final.q.number())],p.other,4.5);
      label(ctx,"Rand bei 12 l",656,43,{color:p.mark,size:27,align:"right"});
    }});
}
const lost=r=>number("lost","Übergelaufene Menge",r.final.lost,{unit:"l",
  wrong:"Prüfe die höchste gedachte Füllung im ganzen Zeitraum. Welcher Teil läge oberhalb des Randes?"});
const final=r=>number("end","Wirklicher Inhalt nach 6 min",r.final.volume,{unit:"l",
  wrong:"Die Entnahme beginnt am wirklichen Höchststand. Der Teil im Auffangglas fließt nicht zurück."});
shortTest({decoration:false,lead:"Das 12-l-Becken enthält 5 l. Für die nächsten sechs Minuten gilt q(t) = 4 − t in l/min. Positive Werte beschreiben den Zufluss, negative eine Entnahme. Überschuss läuft frei ab.",
  steps:[{title:"Passen elf Liter als Ergebnis?",
    question:"Eine Mitschülerin addiert das Integral über die sechs Minuten zum Anfangsbestand. Sie erhält 11 l und vermutet, nichts sei übergelaufen. Prüfe ihren Schluss. Trage die Entnahme als positive Menge ein.",
    widget:graph(trial),
    fields:[number("in","Gesamter Zufluss",trial.final.added,{unit:"l",wrong:"Berechne die positive Dreiecksfläche bis zum Vorzeichenwechsel."}),
      number("out","Spätere Entnahme",trial.final.removed,{unit:"l",wrong:"Der Betrag der Fläche ab dem Vorzeichenwechsel ist gesucht."}),
      lost(trial),final(trial),
      choice("audit","Wie beurteilst du den Rechenweg?",{wrong:"Negative Raten darf man nie integrieren.",ok:"Der Schluss stimmt, weil elf Liter in das Becken passen.",
        limit:"Das Integral erfasst die äußere Bilanz korrekt. Die Rechnung übersieht einen früheren Überschuss am Rand."},"limit",
        {wrong:"Unterscheide die Bilanz am Rohr von der Bilanz am Becken. An welchem Weg verlässt sonst noch Wasser den Speicher?"})],
    hint:"Bei Minute vier wechselt das Vorzeichen. Vergleiche den Bestand bis dahin mit zwölf Litern, bevor du die spätere Entnahme abziehst.",
    solution:"Bis zur vierten Minute fließen 4 · 4/2 = 8 l hinein. 5 + 8 = 13 l, also läuft 1 l über. Danach werden 2 · 2/2 = 2 l entnommen. Es bleiben 12 − 2 = 10 l. Die 11 l beschreiben das gedachte Becken ohne Überlauf."}]},
  {title:"Am Ende so voll wie zu Beginn?",
    question:"Jetzt sind im 12-l-Becken anfangs 9 l. Für sechs Minuten gilt q(t) = 3 − t in l/min. Überschuss läuft wieder frei ab. Berechne die äußere Nettobilanz einschließlich Vorzeichen, die höchste Füllung ohne Rand und die beiden Mengen am Schluss.",
    widget:graph(fresh),
    fields:[number("net","Integral der äußeren Rate",fresh.final.free.sub(fresh.I),{unit:"l",wrong:"Vergleiche die beiden Dreiecke links und rechts von Minute drei. Beachte ihre Vorzeichen."}),
      number("peak","Höchste gedachte Füllung",fresh.peak,{unit:"l",wrong:"Addiere zum Startwert die Fläche bis Minute drei. In dieser Frage gibt es noch keinen Rand."}),
      lost(fresh),final(fresh),
      choice("why","Kann eine äußere Nettobilanz von null mit sinkendem Endbestand zusammenpassen?",{never:"Nein, sonst würde Wasser verschwinden.",loss:"Ja, der Unterschied ist im Auffangglas. Der Überlauf wird in q nicht mitgezählt.",last:"Ja, jede negative Endrate erzwingt einen niedrigeren Endbestand als zu Beginn."},"loss",
        {wrong:"Ziehe eine gemeinsame Bilanzgrenze um Becken und Auffangglas. Was bleibt zusammen erhalten?"})],
    hint:"Die positive Fläche zählt vor dem ersten Abzug. Prüfe zuerst, wie viel Platz zu Beginn frei ist.",
    solution:"Zwei gleich große Dreiecke ergeben +4,5 − 4,5 = 0 l. Ohne Rand wären bis Minute drei 13,5 l erreicht. 1,5 l laufen über und 12 − 4,5 = 7,5 l bleiben. Zusammen mit dem Auffangglas sind das wieder 9 l."});
