import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { overflowRun } from "../../shared/math/models/overflow-run.js";
import { distribution } from "../../shared/math/models/distribution.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve } from "../../shared/math/view/plot.js";
import { rational } from "../../shared/math/models/triple.js";
import { dot,line,label,group } from "../../shared/math/view/draw.js";

const runs=[4,3].map(a=>overflowRun({a}));
const peaks=distribution(runs.map(r=>r.peak),[.3,.7]);
const risk=C=>peaks.probability(v=>v.sub(C).n>0n);
const losses=C=>peaks.map(v=>v.sub(C).n>0n?v.sub(C):0);
const storage=plane([0,6],[4,14],[91,66,572,246]);
const rates=plane([0,6],[-4,4],[91,66,572,246]);
function paths(ctx,p,{rate=false,capacity=12,t=6,show=false}={}){
  const g=rate?rates:storage;
  chart(ctx,p,g,{yTitle:rate?"q in l/min":"Ohne Rand in l",xTitle:"Zeit in min",dx:1,dy:2});
  const c=rate?0:capacity;
  line(ctx,[g.point(0,c),g.point(6,c)],p.ink,2.4,[4,5]);
  if(!rate)label(ctx,"Rand   "+String(capacity).replace(".",",")+" l",g.x(.83),g.y(c)-22,{size:23,color:p.ink});
  for(const [i,r] of runs.entries()){
    const ink=i?p.other:p.mark,fn=x=>rate?r.at(x).q:r.at(x).free;
    curve(ctx,g,fn,ink,{width:4.7,end:t,dash:i?[12,6]:[]});
    const v=r.A.number();
    if(show&&v<=t)dot(ctx,...g.point(v,fn(v)),7,p.glow,ink,3.2);
    if(t>=6)label(ctx,i?"B":"A",686,g.y(fn(6)),{size:26,color:ink});
  }
}
function chartOf(capacity){
  return reveal({paper:"tide",duration:3.4,alt:"Ohne Rand liegt die Spitze in A bei 13 Litern und in B bei 9,5 Litern.",
    explain:"Nur A übersteigt den Rand. Die Höhe über dem Rand misst die verlorene Menge.",
    paint({ctx,p,m,model}){paths(ctx,p,{capacity,show:true});
      const g=storage;
      if(model.show)group(ctx,{opacity:m.range(0,.8)},()=>{
        line(ctx,[g.point(4,capacity),g.point(4,capacity+(13-capacity)*m.range(0,2.4))],p.mark,6);
        label(ctx,"Überschuss nur in A",267,376,{size:24,color:p.mark});
      });
    }});
}
const cells=runs.map((r,i)=>{
  const key=i?"b":"a",name=i?"B":"A";
  return [name,i?"0,7":"0,3",number(key+"t","Spitzenzeit "+name,r.peakAt,{wrong:"Löse q(t) = 0. Vor diesem Zeitpunkt steigt W, danach sinkt W."}),
    number(key+"v","Spitze "+name,r.peak,{wrong:"Zum Anfang kommen die positiven Flächen bis zur Nullstelle der Rate. Lass die Begrenzung hier weg."})];
});
exercise({decoration:false,lead:"Das Becken startet mit 5 l. Genau eine Wetterlage gilt für die ganzen sechs Minuten. In A ist die äußere Rate q(t) = 4 − t, in B gilt q(t) = 3 − t, jeweils in l/min. Die Chance für A beträgt 0,3. Das Becken fasst zunächst 12 l.",
  steps:[{tag:"Spitzen",title:"Zwei mögliche Nachmittage",
    question:"Ergänze die Tabelle für ein gedachtes Becken ohne Rand. Bestimme außerdem, welche Fläche hier den Zuwachs bis zur Spitze misst.",
    ...ledger({caption:"Höchststände ohne Begrenzung",columns:["Fall","Chance","t in min","W in l"],rows:cells,
      visual:{paper:"meadow",alt:"Zwei fallende Geraden. A von 4 bis −2, B von 3 bis −3 in sechs Minuten.",
        paint:({ctx,p})=>paths(ctx,p,{rate:true})}}),
    fields:[choice("area","Für q(t) = a − t ist der Zuwachs bis zur Spitze …",{all:"das Integral über alle sechs Minuten.",triangle:"die positive Dreiecksfläche a²/2.",slope:"die Anfangsrate a."},"triangle",
      {wrong:"Behalte nur die Zeit, in der die äußere Rate positiv ist."})],
    hint:"Die Rate hat ihre Nullstelle bei t = a. Das Dreieck davor hat Grundseite a und Höhe a. Der Anfangsbestand gehört zusätzlich zur Spitze.",
    solution:"A erreicht bei Minute 4 den Wert 5 + 4²/2 = 13 l. B erreicht bei Minute 3 den Wert 5 + 3²/2 = 9,5 l. Diese Zeiten liegen beide im Modellfenster."},
  {tag:"Risiko",title:"Ein harmloser Durchschnitt?",
    question:"Berechne den Erwartungswert der beiden unbeschränkten Spitzen. Wie wahrscheinlich ist ein positiver Überlauf bei 12 l? Welche Überlaufmenge ist im Mittel pro Versuch zu erwarten?",
    widget:chartOf(12),
    fields:[number("mean","Erwartete Spitze ohne Rand",peaks.mean,{unit:"l",wrong:"Gewichte beide Spitzen mit ihren jeweiligen Wahrscheinlichkeiten."}),
      number("p","Risiko bei 12 l",risk(12).mul(100),{unit:"%",wrong:"In welchem Fall wird die Grenze tatsächlich überschritten? Addiere nur dessen Wahrscheinlichkeit in Prozent."}),
      number("meanLoss","Erwartete Überlaufmenge",losses(12).mean,{unit:"l",wrong:"Berechne für beide Fälle zuerst den positiven Überschuss. Gewichte die beiden Mengen danach."}),
      choice("order","Reihenfolge der Modellschritte",{avg:"12 l sind mehr als der Mittelwert. Das verhindert Überlauf.",event:"Zuerst in jedem Fall die Grenze prüfen, dann die Wahrscheinlichkeiten der Treffer addieren.",minute:"In jeder Minute neu zwischen A und B wählen."},"event",
        {wrong:"Ein einzelner Versuch hat für die ganzen sechs Minuten nur eine Wetterlage."})],
    hint:"Die Grenze ist kein Mittelwert. Schreibe je Fall ein Ja oder Nein zum Überlauf und daneben eine Menge in Litern.",
    solution:"Die erwartete Spitze beträgt 0,3 · 13 + 0,7 · 9,5 = 10,55 l. Nur A führt zu Überlauf. Seine Wahrscheinlichkeit ist 30 %. Ein Liter in A und null in B ergeben im Mittel 0,3 l. In keinem einzelnen Versuch laufen 0,3 l über."},
  {tag:"Umbau",title:"Ein halber Liter weniger Platz",
    question:"Ein anderes Becken fasst 11,5 l. Alle übrigen Angaben bleiben gleich. Wie ändern sich Risiko und mittlere Überlaufmenge? Was ergäbe ein Becken mit genau 13 l, wenn bloße Berührung noch kein Überlauf ist?",
    widget:chartOf(11.5),
    fields:[number("p2","Risiko bei 11,5 l",risk(rational(11.5)).mul(100),{unit:"%",wrong:"Prüfe, ob die niedrigere Grenze die Zahl der betroffenen Wetterlagen ändert."}),
      number("loss2","Erwartete Menge bei 11,5 l",losses(rational(11.5)).mean,{unit:"l",wrong:"In A sind es jetzt 13 − 11,5 Liter. Wie oft tritt A im Modell ein?"}),
      number("p3","Risiko bei genau 13 l",risk(13).mul(100),{unit:"%",wrong:"Die Spitze muss streng größer als das Fassungsvermögen sein."})],
    hint:"Das Risiko fragt, wie oft etwas überläuft. Die erwartete Menge bezieht auch ein, wie viel in jedem Fall überläuft.",
    solution:"Bei 11,5 l läuft in A eine Menge von 1,5 l über. B bleibt unter der Grenze. Das Risiko bleibt bei 30 %, der Erwartungswert steigt auf 0,45 l. Bei 13 l erreicht A den Rand gerade. Das Risiko für positiven Überlauf fällt im Modell auf null."}]
});
