import { sequence } from "../../shared/math/stage/sequence.js";
import { waterline } from "../../shared/math/scenes/waterline.js";
import { lineChart } from "../../shared/math/models/line-chart.js";
import { bisection } from "../../shared/math/models/bisection.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sub,pow,frac } from "../../shared/math/view/notation.js";

const gauge=waterline({mean:4,light:"dawn"});
const A=lineChart([[0,2],[2,3.8],[3,3.5],[6,5]]);
const B=lineChart([[0,2],[2,5],[4,3],[6,5]]);
const C=lineChart([[0,2],[1,3],[2,2.5],[3,4],[5,4],[6,5]]);
const g=plane([0,6],[0,6],[76,54,610,246]);
const caption=(ctx,p,t)=>label(ctx,t,326,367,{color:p.ink,max:529,size:26});

function lake({ctx,m,index}){
  const u=Math.round(10*[0,2*m.range(8,13),2+m.range(16,19),3+3*m.range(23,30)][index])/10;
  gauge(ctx,A.at(u),m.reduced?0:m.t,{title:"Stunde "+decimal(u,1)});
}
function graph(ctx,p){
  chart(ctx,p,g,{yTitle:"Höhe in m",xTitle:"Zeit in h"});
  line(ctx,[g.point(0,4),g.point(6,4)],p.mark,3,[9,8]);
}
function route(model,footer){
  return ({ctx,p,m})=>{
    graph(ctx,p);
    const t=6*m.range(1,11);
    series(ctx,p,g,model.until(t),{marks:[[0,2],[6,5]],width:5});
    dot(ctx,...g.point(t,model.at(t)),7,p.glow,p.ink,2.3);
    for(const [a,b] of model.times(4)){
      if(a>t)continue;
      if(a!==b)line(ctx,[g.point(a,4),g.point(Math.min(b,t),4)],p.mark,9);
      dot(ctx,...g.point(a,4),8,p.mark,p.paper,2.5);
    }
    caption(ctx,p,t<6?"Gleiche Randwerte · 2 m und 5 m":footer);
  };
}
function jump({ctx,p,m}){
  graph(ctx,p);
  for(const [a,b,y] of [[0,3,2],[3,6,5]])line(ctx,[g.point(a,y),g.point(b,y)],p.other,5);
  dot(ctx,...g.point(3,2),8,p.paper,p.other,3.4);
  dot(ctx,...g.point(3,5),8,p.other,p.paper,2.5);
  const t=6*m.range(2,12);
  dot(ctx,...g.point(t,t<3?2:5),7,p.glow,p.ink,2);
  caption(ctx,p,"Anzeige · Sprung von 2 auf 5 m");
}
const brackets=[bisection(x=>A.at(x.number())-4,0,6)];
for(let i=0;i<6;i++)brackets.push(brackets.at(-1).halve().next);
function halves({ctx,p,m,index}){
  const times=[0,9,18,27,31,34,37];
  const i=times.findLastIndex(t=>m.t>=t),s=brackets[i],{test}=s.halve();
  const a=s.a.x.number(),b=s.b.x.number(),c=test.x.number();
  const q=m.range(times[i]+.5,times[i]+2.5);
  box(ctx,g.x(a),g.y(6),g.sx*(b-a),g.sy*6,p.other+"28");
  graph(ctx,p);
  series(ctx,p,g,A.until(6),{marks:[],width:4});
  for(const u of [a,b])line(ctx,[g.point(u,0),g.point(u,6)],p.ink,2.6);
  group(ctx,{opacity:q},()=>{
    line(ctx,[g.point(c,0),g.point(c,6)],p.mark,2.1,[7,6]);
    dot(ctx,...g.point(c,A.at(c)),9,p.glow,p.ink,2.5);
  });
  const result=test.y.n>0n?"über":"unter";
  caption(ctx,p,index<3?"Mitte bei "+decimal(c)+" h · "+result+" 4 m":"Breite des Zeitfensters    "+decimal(b-a,6)+" h");
}
function proof({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[sub("a","n"),"≤ t* ≤",sub("b","n")],"geschachtelt"],
    [9,[sub("b","n"),"−",sub("a","n"),"=",frac(6,pow(2,"n")),"→ 0"],"beide zu t*"],
    [18,["h(",sub("a","n"),") ≤ 4 ≤ h(",sub("b","n"),")"],"an den Rändern"],
    [27,["h(t*) ≤ 4 ≤ h(t*)"],"Stetigkeit"],
    [36,["h(t*) = 4"],"Treffer"]
  ],{size:37});
}
function finish({ctx,m}){gauge(ctx,4,m.reduced?0:m.t,{title:"Die Kerbe"});}
sequence([
 {paper:"linen",paint:lake,lines:[
   [0,"Am alten Pegelstab steht das Wasser zwei Meter hoch. Die dunkle Kerbe liegt bei vier Metern."],
   [8,"Das Wasser steigt. Die Kerbe bleibt vorerst trocken."],
   [16,"Jetzt fällt der Pegel sogar ein Stück. Die Höhe muss also nicht die ganze Zeit zunehmen."],
   [23,"Sechs Stunden nach Beginn messen wir fünf Meter. Wir nehmen an, dass der Wasserstand während der ganzen Zeit stetig verläuft."],
 ]},
 {paper:"tide",paint:route(A,"Genau ein Zeitpunkt · t = 4 h"),lines:[
   [33,"Die beiden großen Punkte sind Anfang und Ende. Dazwischen liegt ein möglicher Verlauf. Die gestrichelte Linie gehört zur Kerbe."],
   [41,"In diesem Modell ist der kurze Rückgang schon vorbei, bevor das Wasser die Marke vier erreicht."],
   [49,"Nach vier Stunden trifft die Linie die Marke, danach bleibt sie darüber. Das ergibt genau einen Zeitpunkt."]
 ]},
 {paper:"linen",paint:route(B,"Drei verschiedene Zeitpunkte"),lines:[
   [58,"Zweiter Verlauf, dieselben Randwerte. Hier steigt die Höhe zuerst über vier Meter, sinkt darunter und steigt erneut darüber."],
   [67,"Einmal aufwärts, einmal abwärts, noch einmal aufwärts. Die Kerbe wird dreimal getroffen."],
   [75,"Aus Anfang und Ende allein können wir also keine genaue Trefferzahl ableiten."]
 ]},
 {paper:"dusk",paint:route(C,"Jeder Zeitpunkt von Stunde 3 bis Stunde 5"),lines:[
   [83,"Es geht noch anders. Der Wasserstand verharrt auf der Marke, bevor er weiter steigt."],
   [92,"Ein ganzes Zeitintervall liefert unendlich viele Treffer. Der Zwischenwertsatz garantiert mindestens einen, wenn die Funktion auf dem geschlossenen Intervall stetig ist und der Zielwert zwischen den Randwerten liegt."]
 ]},
 {paper:"clay",paint:jump,lines:[
   [105,"Eine grobe Anzeige speichert dagegen nur zwei Stufen. Nach drei Stunden springt sie von zwei direkt auf fünf."],
   [114,"Die Anzeige hat dieselben Randwerte und zeigt nie vier. Ein senkrechter Verbindungsstrich würde dem Gerät mehrere Werte gleichzeitig zuschreiben."],
   [124,"Der Zwischenwertsatz gilt für unsere stetige Modellhöhe. Für die springende Anzeige fehlt eine Voraussetzung."]
 ]},
 {paper:"tide",paint:halves,lines:[
   [133,"Warum ist bei einem stetigen Verlauf ein Treffer sicher? Kehren wir zum ersten Modell zurück. In der Mitte des Zeitfensters liegen wir noch unter der Marke."],
   [142,"Behalte die rechte Hälfte. Sie beginnt unter und endet über der Marke. In ihrer Mitte, nach viereinhalb Stunden, sind wir schon darüber."],
   [151,"Behalte diesmal die linke Hälfte. Wieder liegt der Zielwert zwischen den beiden Höhen. Falls die Mitte genau trifft, sind wir fertig."],
   [160,"Andernfalls halbiere immer weiter. Für die Entscheidung reichen die Randwerte und die Mitte. Dazwischen dürfte der Pegel mehrmals fallen."],
   [168,"Nach jeder Entscheidung liegt das neue Zeitfenster im alten. Beide Ränder rücken immer näher zusammen."]
 ]},
 {paper:"linen",paint:proof,lines:[
   [176,"Die geschachtelten geschlossenen Intervalle enthalten einen gemeinsamen Zeitpunkt. Das sichert die Vollständigkeit der reellen Zahlen, wie bei den Intervallschachtelungen zu Wurzeln."],
   [185,"Nach n Halbierungen beträgt die Länge sechs durch zwei hoch n. Sie geht gegen null. Darum gibt es nur einen gemeinsamen Zeitpunkt dieser Schachtelung. Beide Ränder streben dorthin."],
   [194,"An jedem linken Rand ist die Höhe höchstens vier, an jedem rechten mindestens vier. Das bleibt für die Grenzwerte der Höhen so."],
   [203,"Hier brauchen wir Stetigkeit. Beide Folgen von Höhen streben gegen die Höhe am gemeinsamen Zeitpunkt. Sie ist also zugleich höchstens und mindestens vier."],
   [212,"Damit hat die Höhe dort den Wert vier. Die Schachtelung findet einen Treffer. Andere Treffer können außerhalb der gewählten Hälften liegen."]
 ]},
 {paper:"tide",paint:finish,lines:[
   [222,"Die Kerbe steht für einen beliebigen Zwischenwert. Wann genau er erreicht wird und wie oft, verrät der Satz allein nicht."]
 ]}
],{cover:20});
