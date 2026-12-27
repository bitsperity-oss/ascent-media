import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { cancellation } from "../../shared/math/view/cancellation.js";
import { endpointSums } from "../../shared/math/models/rims.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { line,box,dot } from "../../shared/math/view/draw.js";

const r=endpointSums(x=>x.mul(x),0,1,6);
const terms=r.samples.map(q=>String(q.y.mul(36))).reverse();
function align({ctx,p,m,model}){
  const shift=model.show?m.range(.1,1.4):0,cross=model.show?m.range(1.7,4):0;
  cancellation(ctx,p,terms,{names:["R","L"],example:"n = 6     ·     Alle Beiträge in 1/216 l",shift,cross,
    result:"(36 − 0) / 216 l = 1/6 l"});
}
const g=plane([0,1],[0,1.25],[85,65,608,255]);
function hump({ctx,p,model}){
  chart(ctx,p,g,{dx:.25,dy:.25,yTitle:"Rate in l/min",xTitle:"Zeit in min"});
  if(model.done){
    box(ctx,g.x(.25),g.y(.75),g.sx/2,g.sy*.75,p.other+"58");
    line(ctx,[g.point(.25,0),g.point(.25,.75),g.point(.75,.75),g.point(.75,0)],p.other,3.8);
  }
  series(ctx,p,g,Array.from({length:121},(_,i)=>[i/120,4*i/120*(1-i/120)]),{r:0,ink:p.mark});
  for(const x of [0,1])dot(ctx,...g.point(x,0),7,p.glow,p.ink,2.1);
}
exercise({decoration:false,lead:"Wir teilen eine Minute in n gleich lange Streifen. Bei q(t) = t² in l/min nennen wir die linke Summe L und die rechte R.",steps:[
  {tag:"Sechs",title:"Welche Beiträge bleiben?",question:"Bei sechs Streifen liefert die Höhe (k/6)² zusammen mit 1/6 Minute den Beitrag k²/216 l. Die Liste beginnt am Ende der Minute. Die größten Werte stehen links. Welche Zähler bleiben bei R − L ungepaart?",
    widget:reveal({paint:align,paper:"meadow",duration:4.7,alt:"R hat Zähler 36, 25, 16, 9, 4, 1. L hat Zähler 25, 16, 9, 4, 1, 0.",
      explain:"Die untere Reihe rückt nach rechts. Fünf gleiche Paare streichen sich. 36 in R und 0 in L bleiben stehen."}),
    fields:[number("right","Übrig aus R",36),number("left","Übrig aus L",0),
      number("gap","R − L als Bruch in Litern",String(r.gap),{wrong:"Ziehe die übrig gebliebenen Zähler voneinander ab. Der gemeinsame Nenner bleibt 216."})],
    hint:"Suche 25, 16, 9, 4 und 1 in beiden Reihen. In welcher Reihe kommt 36 vor?",
    solution:"Jede innere Höhe ist rechts von einem und links vom nächsten Streifen. 36/216 − 0/216 = 1/6. Jetzt muss das Argument für beliebiges n tragen."},
  proof({tag:"Beweis",title:"Von sechs zu jedem n ≥ 1",question:"Beweise R − L = 1/n Liter und erkläre, weshalb das den Fehler von L begrenzt. Schreibe selbst oder ordne alle benötigten Aussagen. Es gilt tₖ = k/n.",
    cards:{
      finish:{text:"Nur die äußeren Werte bleiben. R − L = [q(1) − q(0)]/n = 1/n Liter.",needs:["cancel"]},
      increasing:{text:"q wächst auf [0,1]. Also liegt die Menge V zwischen L und R."},
      false:{text:"Der Betrag des Fehlers von L ist immer genau R − L.",error:"R − L ist eine obere Grenze. Der genaue Wert von V ist damit noch nicht bestimmt."},
      forms:{text:"Alle Breiten sind 1/n. Daher ist R − L gleich 1/n mal der Summe aller Differenzen q(tₖ) − q(tₖ₋₁) für k = 1 bis n."},
      bound:{text:"Aus L ≤ V ≤ R folgt 0 ≤ V − L ≤ 1/n Liter.",needs:["increasing","finish"]},
      equal:{text:"Nur weil beide Summen n Werte enthalten, heben sich alle n Terme weg.",error:"Vergleiche die ersten und letzten Werte. Die Anzahl allein genügt nicht."},
      cancel:{text:"Jeder innere Wert q(tₖ) tritt einmal mit Plus und einmal mit Minus auf. Er fällt weg.",needs:["forms"]}
    },
    hint:"Die Rechnung mit den Summen und die Aussage über die Lage der Kurve sind zwei Teile des Beweises. Erst im letzten Schritt brauchst du beide.",
    solution:"R − L = (1/n) · [(q(t₁)−q(t₀)) + … + (q(tₙ)−q(tₙ₋₁))]. Jeder innere Term kommt mit beiden Vorzeichen vor. Es bleibt (q(1)−q(0))/n = 1/n Liter. Wegen der Monotonie gilt L ≤ V ≤ R. So folgt 0 ≤ V−L ≤ 1/n Liter.",
    criteria:["Ich verwende die gemeinsame Breite 1/n und alle n Höhendifferenzen.","Ich begründe das Wegfallen der inneren Höhen und setze beide Endwerte ein.","Ich nutze die Monotonie ausdrücklich, um V − L nach oben zu begrenzen."]}),
  {tag:"Grenze",title:"Zwei gleiche Summen, null Fehler?",question:"Ein anderer Zufluss hat q(t) = 4t(1−t) auf [0,1]. Wähle nur einen Streifen. Die Rate beträgt von t = 1/4 bis t = 3/4 mindestens 3/4 l/min. Welche Untergrenze liefert schon dieser mittlere Abschnitt?",
    paint:hump,paper:"tide",alt:"Die Kurve steigt von null auf eins und fällt auf null. Auf der mittleren halben Minute beträgt sie mindestens drei Viertel.",
    fields:[number("diff","R − L in Litern",0,{wrong:"Lies für den einen Streifen nur den ersten und letzten Wert ab."}),
      number("min","Menge des eingeschriebenen Rechtecks in Litern","3/8",{wrong:"Der mittlere Abschnitt dauert eine halbe Minute. Multipliziere diese Breite mit 3/4 l/min."}),
      choice("fault","Was bricht zusammen?",{sub:"Das Wegheben der inneren Terme.",order:"Die Randwerte schließen den Zufluss im Innern nicht mehr ein."},"order",{wrong:"Die Identität für R − L gilt auch ohne Monotonie. Aber garantiert sie allein die Lage von V?"})],
    hint:"Die Randwerte sind beide null. Trotzdem fließt während der mittleren halben Minute Wasser.",
    solution:"L = R = 0. Trotzdem ist V ≥ 1/2 · 3/4 l = 3/8 l. Das Teleskopieren der Differenzen stimmt weiterhin. Ohne Monotonie können die Endpunkte als Schranken versagen."}
]});
