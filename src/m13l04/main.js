import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { exactRoot } from "../../shared/math/tasks/surd.js";
import { overflowRun } from "../../shared/math/models/overflow-run.js";
import { overflowHistory } from "../../shared/math/view/overflow-history.js";
import { overflowTrace } from "../../shared/math/view/overflow-trace.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,parens } from "../../shared/math/view/notation.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

const r=overflowRun(),chart=overflowHistory(r),both=overflowTrace(r);
const second=4+Math.SQRT2,returnToLevel=decimalTrack(2,[0,4],[2,second]);
const start=reveal({paper:"tide",duration:3,
  alt:"Äußere Rate als fallende Gerade. Zu Beginn vier Liter pro Minute, null bei Minute vier.",
  explain:"Über der Rate erscheint die Kurve ohne Rand. Sie beginnt bei fünf Litern und hat ihr Maximum nach vier Minuten.",
  paint({ctx,p,m,model}){both.paint(ctx,p,model.show?6*m.range(0,3):0,{actual:false,showRate:1,head:false,level:false,focus:false});
    if(!model.show){
      const q=both.q;
      line(ctx,[q.point(0,4),q.point(6,-2)],p.ink,4);
      dot(ctx,...both.g.point(0,r.I.number()),8,p.mark,p.ink,2);
      label(ctx,"Bestand ohne Rand?",377,146,{size:31,color:p.mark});
    }
  }});
const plus=sealed({paper:"linen",alt:"Die Kurve ohne Rand schneidet die Grenze auf dem Rückweg erneut.",
  explain:"Bei der zweiten Lösung der Gleichung enthält das wirkliche Becken bereits einen Liter weniger als die gedachte Kurve angibt.",
  paint({ctx,p,m,model}){
    chart.paint(ctx,p,model.open?m.at(returnToLevel):second,{real:model.open});
  }});
exercise({decoration:false,lead:"Wir kehren zum Becken mit 5 l Start und 12 l Fassungsvermögen zurück. Die äußere Nettorate lautet q(t) = 4 − t in l/min für 0 ≤ t ≤ 6. Überschuss läuft frei ab. t zählt Minuten.",
  steps:[{tag:"Vorrat",title:"Der Weg bis zum Rand",
    question:"W(t) sei der Inhalt in Litern bei beliebig hohen Wänden. Bilde den Term und berechne den höchsten Wert im Zeitfenster. Warum darfst du damit den ersten Kontakt suchen?",
    widget:start,
    fields:[term("w","W(t)","t","5+4t-t²/2",{wrong:"Prüfe W(0) = 5 und W′(t) = 4 − t. Die Stammfunktion von t enthält einen Faktor 1/2."}),
      number("max","Maximum von W",r.peak,{unit:"l",wrong:"W′ wechselt bei Minute vier von positiv zu negativ."}),
      choice("when","Gültigkeit",{same:"Bis einschließlich zum ersten Kontakt ist noch nichts verloren. Beide Kurven stimmen überein.",end:"Es reicht, W(6) mit 12 zu vergleichen.",all:"Beide Kurven stimmen auch nach jedem Überlauf überein."},"same",
        {wrong:"Ab wann geht eine positive Wassermenge für den Speicher verloren?"})],
    hint:"Integriere q ab dem Start und addiere die fünf Liter. Der größte Wert liegt dort, wo die äußere Rate ihr Vorzeichen wechselt.",
    solution:"W(t) = 5 + 4t − t²/2. Bis t = 4 steigt W, danach fällt W. Das Maximum von 13 l liegt über dem Rand. Davor gilt bis zum ersten Kontakt B = W. So finden wir den ersten Zeitpunkt mit W = 12."},
  {tag:"Wurzeln",title:"Beide Lösungen behalten",
    question:"Löse 5 + 4t − t²/2 = 12 durch quadratische Ergänzung. Welche Zahl steht in (t − 4)² = c rechts? Gib beide Zeitpunkte exakt an. Du kannst sqrt(…) für die Wurzel schreiben.",
    paper:"linen",alt:"Nach Multiplikation mit minus zwei lautet die Gleichung t² minus 8t plus 14 gleich null.",
    paint({ctx,p,m,model}){
      mathLines(ctx,p,m,[[0,["5 + 4t −",frac(pow("t",2),2),"= 12"]],
        [0,[pow("t",2),"− 8t + 14 = 0"]],
        [0,[pow(parens("t − 4"),2),"=",model.done?"2":"c"]]],{size:42});
    },
    fields:[number("c","c",r.radicand,{wrong:"Zum vollständigen Quadrat fehlt der konstante Term 16 anstelle von 14. Gleiche die Differenz aus."}),
      exactRoot("s","Früherer Zeitpunkt","4-√2",{unit:"min",wrong:"Der kleinere Wert liegt links von vier. Prüfe Vorzeichen und Radikand."}),
      exactRoot("t","Späterer Zeitpunkt","4+√2",{unit:"min",wrong:"Beide Lösungen sind gleich weit von vier entfernt."})],
    hint:"t² − 8t + 16 = (t − 4)². Nimm die Wurzel mit beiden Vorzeichen.",
    solution:"(t − 4)² − 2 = 0 ergibt t₁ = 4 − √2 und t₂ = 4 + √2. Die Uhr zeigt gerundet 2,59 und 5,41 Minuten. Beide Zahlen liegen in [0, 6]."},
  {tag:"Auswahl",title:"Welcher Schnitt zählt?",
    question:"Gib die äußere Rate beim ersten Kontakt exakt an. Entscheide, weshalb dort erstmals 12 l erreicht werden und danach für eine Weile Wasser überläuft.",
    paper:"meadow",alt:"Gestrichelt ist W. Zwei Schnittpunkte mit der horizontalen Grenze, einer vor und einer nach dem Maximum.",
    paint({ctx,p,model}){
      chart.paint(ctx,p,6,{real:false});
      for(const [i,t] of [r.first,second].entries()){
        const [x,y]=chart.g.point(t,12);
        dot(ctx,x,y,8,model.done&&!i?p.glow:p.paper,p.ink,2.4);
        label(ctx,i?"t₂":"t₁",x,y+27,{size:25,color:p.ink});
      }
    },
    fields:[exactRoot("q","q(4 − √2)","√2",{unit:"l/min",wrong:"Subtrahiere die ganze Klammer von 4."}),
      choice("first","Begründung",{no:"Nur die kleinere Zahl liegt im Zeitfenster.",half:"Ein quadratisches Modell hat immer nur eine physikalische Lösung.",
        sign:"W startet unter 12 und steigt bis Minute vier streng. Beim ersten Schnitt ist q positiv. Der zweite liegt auf dem fallenden Ast von W."},"sign",
        {wrong:"Prüfe beide Uhrzeiten und die Richtung, in der die Kurve die Grenze durchquert."})],
    hint:"Liegt 4 + √2 wirklich außerhalb der sechs Minuten? Untersuche das Vorzeichen von 4 − t vor und nach Minute vier.",
    solution:"Beim ersten Schnitt ist q = 4 − (4 − √2) = √2 > 0. Vorher ist der Vorrat kleiner als zwölf. Bis Minute vier bleibt q positiv, der weitere Zuwachs fließt über. Im Augenblick des ersten Kontakts selbst ist noch keine positive Menge verloren."},
  {tag:"Rückweg",title:"Was passiert bei der zweiten Wurzel?",
    question:"Ab Minute vier sinkt der wirkliche Vorrat von 12 l aus. Wie viel wird bis t₂ = 4 + √2 entnommen? Wie viel ist bei t₂ im Becken? Berechne die Dreiecksfläche unterhalb der Achse.",
    ...plus,
    fields:[number("out","Entnommene Menge",1,{unit:"l",wrong:"Breite und Betrag der Endrate haben beide den Zahlenwert √2. Halbiere ihr Produkt."}),
      number("actual","Wirklicher Vorrat bei t₂",11,{unit:"l",wrong:"Beginne am tatsächlich vollen Becken bei Minute vier. Der Überschuss ist nicht mehr verfügbar."})],
    hint:"Der Betrag von q nimmt von null bis √2 zu. Du kannst für das Produkt der beiden Wurzeln direkt 2 einsetzen.",
    solution:"In √2 Minuten werden √2 · √2 / 2 = 1 l entnommen. Tatsächlich bleiben 11 l. Nur W erreicht dann erneut 12 l. Der erste Kontakt liegt bei 4 − √2 Minuten."}]
});
