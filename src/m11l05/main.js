import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";
import { pierGauge,pondBench } from "../../shared/math/scenes/pond-bench.js";
import { box,label } from "../../shared/math/view/draw.js";

const pond=pondBench();
function compare(stock,stockRange,rateRange,explain){
  const board=stockPanels(stock,{stockRange,rateRange,view:[324,53,366,290]});
  return reveal({paper:"night",duration:4.5,alt:"Am Steg steht das Messglas mit dem Anfangsbestand von "+stock.stock.value(0)+" Litern. Der Verlauf wird nach deinem Versuch sichtbar.",explain,
    paint({ctx,p,m,model}){
      pond(ctx,p,model.show&&!m.reduced?m.t:0);
      const t=stock.to*m.range(.1,4.35);
      pierGauge(ctx,model.show?114:345,stock.stock.value(t),{capacity:25,marks:[0,5,10,15,20,25]});
      if(!model.show)return;
      box(ctx,248,14,491,369,"#092b2ff3",16,"#fbd08d");
      board.paint(ctx,p,t,{areas:0,marks:[0,stock.turn,stock.to]});
      label(ctx,"t = "+String(+t.toFixed(2)).replace(".",",")+" min",549,188,{size:23,color:p.mark});
    }});
}
const a=quadraticStock([10,6,-1],0,4),b=quadraticStock([9,-2,1],0,5);
shortTest({decoration:false,lead:"Im ersten Becken gilt V(t) = 10 + 6t − t² in Litern auf 0 ≤ t ≤ 4 min. An den Rändern gelten die einseitigen Raten.",
  steps:[{title:"Zwei Rekordzeiten",question:"Gib die Rate und beide Maxima mit ihren Zeiten an. Vergleiche die Scheitelhöhe auch mit den beiden Randwerten.",
    widget:compare(a,[8,20],[-2,6],"Die Wassermenge steigt auf 19 l und sinkt dann auf 18 l. Die Rate fällt von 6 auf −2 l/min."),
    fields:[term("rate","V′(t)","t","6-2t",{wrong:"Der Anfangsbestand ist konstant. Was wird aus dem quadratischen Term?"}),
      number("when","Zeit des höchsten Bestands",3,{unit:"min",wrong:"Wo wechselt V′ von positiv nach negativ?"}),
      number("stock","Höchster Bestand",19,{unit:"l",wrong:"Setze die Scheitelzeit in V ein und vergleiche mit 10 und V(4)."}),
      number("start","Zeit des stärksten Nettozuflusses",0,{unit:"min",wrong:"Wo ist die fallende Gerade am höchsten?"}),
      number("max","Stärkster Nettozufluss",6,{unit:"l/min",wrong:"Wie groß ist die Steigung am linken Rand?"}),
      choice("test","Vergleich in Litern",{a:"V(0) < V(4) < V(3)",b:"V(4) < V(0) < V(3)",c:"V(0) < V(3) < V(4)"},"a",{wrong:"Setze die Randzeiten in V ein. Der Abfall nach dem Scheitel dauert hier nur eine Minute."})],
    hint:"V(t) = 19 − (t − 3)². Die Rate hat eine andere Form. Sie ist affin.",
    solution:"V(0) = 10, V(3) = 19, V(4) = 18. Die Scheitelzeit 3 min gibt den höchsten Bestand von 19 l. V′(t) = 6 − 2t fällt von rechtsseitig 6 auf linksseitig −2 l/min. Der stärkste Nettozufluss liegt bei t = 0."}]},
  {title:"Ein zweites Becken",question:"W(t) = 9 − 2t + t² in Litern auf 0 ≤ t ≤ 5 min. Vergleiche wieder die Ränder und die stationäre Stelle. Wann ist die Wassermenge am größten, wann der Nettozufluss? Berücksichtige die einseitigen Raten an den Rändern.",
    widget:compare(b,[7,25],[-2,8],"Das zweite Becken verliert zuerst Wasser. Am rechten Rand sind Wassermenge und Nettozufluss am größten."),
    fields:[number("t","Zeit des höchsten Bestands",5,{unit:"min",wrong:"Der Scheitel ist diesmal ein Tiefpunkt. Prüfe die Ränder."}),
      number("volume","Höchster Bestand",24,{unit:"l",wrong:"Vergleiche W(0), W(1) und W(5)."}),
      number("s","Zeit des stärksten Nettozuflusses",5,{unit:"min",wrong:"In welche Richtung steigt die Gerade W′(t) = −2 + 2t?"}),
      number("speed","Stärkster Nettozufluss",8,{unit:"l/min",wrong:"Die Rate ergibt sich durch Ableiten. Werte sie am entsprechenden Rand aus."}),
      choice("why","Grund für das Ergebnis",{never:"Beide Maxima liegen immer bei einer Nullstelle der Rate.",edge:"Am rechten Rand kann die Wassermenge am größten sein und dort noch steigen.",fall:"Die Menge fällt bis zur letzten Minute."},"edge",{wrong:"Die notwendige Bedingung für eine differenzierbare Extremstelle im Inneren setzt Platz auf beiden Seiten voraus."})],
    hint:"W(t) = 8 + (t − 1)². Wo ist der Abstand von 1 am größten?",
    solution:"W(0) = 9, W(1) = 8, W(5) = 24. Am rechten Rand ist der Bestand mit 24 l am höchsten. W′(t) = −2 + 2t wächst von −2 auf 8 l/min. Somit ist auch die Rate bei 5 min am größten. Die Forderung nach einer waagerechten Tangente gilt für differenzierbare innere Extremstellen."});
