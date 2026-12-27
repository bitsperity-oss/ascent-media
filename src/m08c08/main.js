import { exercise } from "../../shared/math/tasks/exercise.js";
import { segment } from "../../shared/math/tasks/segment.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { linear } from "../../shared/math/models/linear.js";
import { interval,commonRange,solutionRange } from "../../shared/math/models/interval.js";
import { plane } from "../../shared/math/models/plane.js";
import { beaker } from "../../shared/math/view/amount.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { label,line,box } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";

const sky=landscape(),grid=plane([0,10],[0,20],[64,47,632,143]);
const upper=t=>20-2*t,lower=t=>5+t;
const allowed=commonRange(interval(0,10),solutionRange(linear("20-2t",">","5+t","t").solution));
const period=segment({min:0,max:10,from:2,to:8,expected:allowed,unit:"min",paper:"linen",
  labelLeft:"A · von",labelRight:"B · bis",alt:"Im Diagramm fällt die durchgezogene Linie des oberen Fasses von 20 auf 0 l. Die gestrichelte steigt von 5 auf 15 l. Darunter verläuft die Zeitachse von 0 bis 10 min.",
  leftHint:"Gilt 20 > 5 schon zu Beginn?",
  rightHint:"Bei gleicher Menge hat kein Fass mehr als das andere. Was verlangt das Zeichen >?",
  wrongLeft:"Vergleiche gleich am Start. Die beiden Ventile werden bei t = 0 geöffnet.",
  wrongRight:"B gehört an die Zeit, an der die beiden Graphen einander schneiden.",
  paint({ctx,p,model}){
    chart(ctx,p,grid,{dy:5,yTitle:"Inhalt in l",size:21});
    label(ctx,"Zeit in min",694,22,{color:p.ink,size:22,align:"right"});
    for(const t of Object.values(model.positions)){
      const x=grid.x(t);
      line(ctx,[[x,47],[x,190]],p.ink+"94",2,[3,6]);
    }
    series(ctx,p,grid,[[0,20],[10,0]],{ink:p.mark,r:5});
    series(ctx,p,grid,[[0,5],[10,15]],{ink:p.other,dash:[14,8],r:5});
  }});
exercise({decoration:false,lead:"Oben fließen 2 l pro Minute aus einem Fass. Unten füllt eine Quelle ein zweites mit 1 l pro Minute. Wir beobachten beide von 0 bis 10 min.",
  steps:[{tag:"Gleichstand",title:"Wann steckt gleich viel in beiden?",
    question:"Oben sind anfangs 20 l, unten 5 l. Beide Ventile öffnen gleichzeitig. Wie schnell schrumpft der Vorsprung des oberen Fasses bis zum Gleichstand? Wann ist er weg und wie viel ist dann in jedem Fass?",
    paper:"linen",alt:"Die Fässer zu Beginn. Oben 20 Liter, unten 5 Liter. Der obere Vorrat nimmt ab, der untere zu.",
    paint({ctx,p}){
      sky(ctx,760,400,"lake",113);
      box(ctx,24,18,712,364,"#fff9eede",21);
      for(const [i,x] of [240,520].entries()){
        const ink=i?p.other:p.mark;
        label(ctx,i?"Unten":"Oben",x,54,{color:p.ink,size:29});
        beaker(ctx,p,{x,y:297,unit:10,capacity:21,w:139,volume:i?lower(0):upper(0),markers:[0,5,10,15,20],size:23,parts:.2,tickRight:!!i,fill:ink});
        label(ctx,i?"5 + t":"20 − 2t",x,346,{color:ink,size:34});
      }
    },
    fields:[number("closing","Vorsprung schrumpft um",3,{unit:"l/min",wrong:"Oben fehlen nach einer Minute 2 l, unten ist 1 l dazugekommen. Wie groß ist der neue Abstand?"}),
      number("when","Gleichstand nach",5,{unit:"min",wrong:"Teile den anfänglichen Unterschied durch den Abbau je Minute."}),
      number("each","In jedem Fass dann",10,{unit:"l",wrong:"Setze dieselbe Zeit in beide Formeln ein. Die beiden Ergebnisse müssen übereinstimmen."})],
    hint:"Oben − unten ergibt (20 − 2t) − (5 + t). Das Minus vor der zweiten Klammer wirkt auf beide Summanden.",
    solution:"Der Vorsprung beträgt 15 − 3t Liter. Jede Minute baut sich 3 l davon ab. Bei t = 5 sind oben 20 − 10 = 10 l und unten 5 + 5 = 10 l."},
  {tag:"Strenger Vergleich",title:"Wann enthält das obere Fass mehr?",
    question:"Markiere auf der unteren Zeitachse alle passenden Zeiten. Die durchgezogene Linie gehört zum oberen Fass. Lege für beide Ränder fest, ob sie dazugehören. Prüfe deinen Bereich zusätzlich bei 4½ min.",
    ...period,fields:[...period.fields,choice("probe","Bei 4½ min ist …",{less:"unten noch ein halber Liter mehr.",more:"oben noch anderthalb Liter mehr.",tie:"der Gleichstand schon erreicht."},"more",{wrong:"In einer halben Minute vor dem Gleichstand verändert sich der Unterschied um die Hälfte von 3 l."})],
    hint:"Wo liegt die durchgezogene Linie über der gestrichelten? Prüfe die beiden Ränder einzeln. Die Beobachtung beginnt bei Minute 0.",
    solution:"20 − 2t > 5 + t bedeutet 15 > 3t und damit t < 5. Mit der Beobachtungszeit gilt 0 ≤ t < 5. Bei 4½ min sind oben 11 l und unten 9,5 l. Nach 5 min sind es genau gleich viele Liter."}],
  ending:"Das Zeichen entscheidet über den Rand. Bei »mindestens so viel« wäre auch der Zeitpunkt 5 min dabei."});
