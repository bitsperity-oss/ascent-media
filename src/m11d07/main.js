import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve } from "../../shared/math/view/plot.js";
import { line,dot,label } from "../../shared/math/view/draw.js";

function pair(names,dom,functions,ys){
  return ({ctx,p,model})=>{
    for(const [j,fn] of functions.entries()){
      const g=plane([0,dom],ys[j],[57+j*361,70,275,243]),ink=j?p.other:p.mark;
      chart(ctx,p,g,{dx:dom/2,dy:1,size:21,xTitle:dom===1?"x":"t",yTitle:names[j]});
      line(ctx,[g.point(0,0),g.point(dom,0)],p.ink,2.4);
      if(j&&!model.done){
        label(ctx,"?",g.x(dom/2),g.y((g.y0+g.y1)/2)-25,{size:50,color:ink,face:"Fraunces"});
        continue;
      }
      curve(ctx,g,fn,ink,{width:5});
      for(const x of [0,dom])dot(ctx,...g.point(x,fn(x)),7.6,p.paper,ink,3.8);
      if(model.done)dot(ctx,...g.point(dom/2,fn(dom/2)),7,p.glow,p.ink,2.9);
    }
  };
}
shortTest({decoration:false,lead:"Eine Spur f hat die Gleichung f(x) = 2 − x für 0 < x < 1. Die offenen Kreise gehören jeweils nicht zum Graphen.",
  steps:[{title:"Zwei getrennte Skalen",question:"Gib bei x = 0,5 den Wert und die Steigung an. Welche Aussage trifft auf das gesamte offene Intervall zu?",
    paper:"meadow",paint:pair(["Wert f","Steigung f′"],1,[x=>2-x,()=>-1],[[-1,3],[-2,2]]),alt:"Links die Gerade von (0 | 2) nach (1 | 1) mit offenen Enden. Rechts eine eigene Skala für die Steigung.",
    fields:[number("f","f(0,5)",1.5,{wrong:"Ziehe eine halbe Einheit von der Starthöhe zwei ab."}),
      number("df","f′(0,5)",-1,{wrong:"Der Koeffizient vor x ist die Steigung der Geraden. Denke an die Richtung."}),
      choice("direction","Auf dem ganzen Abschnitt",{a:"Die Werte sind positiv. Darum muss die Spur steigen.",b:"Die Werte sind negativ, denn der Graph fällt.",c:"Die Werte liegen zwischen 1 und 2. Die Änderung pro x-Einheit ist −1."},"c",{wrong:"Prüfe für 0 < x < 1 zuerst die Grenzen von 2 − x. Betrachte dann den Koeffizienten von x."})],
    hint:"Die linke Skala liest du an der Stelle 0,5 ab. Für die rechte Skala vergleiche die Änderung mit der waagerechten Strecke.",
    solution:"f(0,5) = 1,5 und f′(0,5) = −1. Für 0 < x < 1 gilt 1 < 2 − x < 2. Gleichzeitig ist für jedes zulässige h ≠ 0 die Änderung −h und ihr Quotient durch h gleich −1. Ein positiver Wert verträgt sich mit einer negativen Steigung."}]},
  {title:"Eine Sonde unter der Oberfläche",question:"Die Höhe einer Sonde relativ zum Wasserspiegel ist g(t) = t² − 5 in Metern für 0 < t < 2 Sekunden. Bestimme g(1) und den ganzen Term g′(t). Was gilt während des gesamten offenen Zeitabschnitts?",
    paper:"tide",paint:pair(["Höhe · m","Rate · m/s"],2,[t=>t*t-5,t=>2*t],[[-6,1],[-1,5]]),alt:"Höhe einer Sonde vom offenen Endpunkt (0 | −5) zum offenen Endpunkt (2 | −1). Die zweite Skala gibt die Rate an.",
    fields:[number("h","Höhe nach einer Sekunde",-4,{unit:"m",wrong:"Die Höhe ist relativ zum Wasserspiegel gemessen. Unter Wasser hat sie ein Minuszeichen."}),
      term("rate","Geschwindigkeit g′(t)","t","2t",{unit:"m/s",wrong:"Die konstante Zahl trägt nichts zur Veränderung bei. Wende die Potenzregel an."}),
      choice("water","Während der Messung",{up:"Die Sonde bleibt unter Wasser und bewegt sich die ganze Zeit nach oben.",stop:"Die Sonde hält innerhalb des Abschnitts an.",cross:"Die Sonde überquert den Wasserspiegel."},"up",{wrong:"Nutze 0 < t² < 4 für die Höhe. Prüfe außerdem, wo 2t null werden könnte."})],
    hint:"Welche Schranken für t² erhältst du aus 0 < t < 2? Vergleiche die Höhe mit null und unabhängig davon die Geschwindigkeit mit null.",
    solution:"g(1) = −4 m und g′(t) = 2t in m/s. Aus 0 < t² < 4 folgt −5 < g(t) < −1. Trotzdem ist die gerichtete Geschwindigkeit im ganzen Intervall positiv. Die Sonde steigt, ohne aufzutauchen."});
