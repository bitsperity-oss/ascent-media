import { sequence } from "../../shared/math/stage/sequence.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { massView,stepCDF } from "../../shared/math/view/cumulative.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { box,line,label,dot,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { landscape } from "../../shared/math/material/valley.js";

const law=binomialLaw(10,.3),view=massView(law),tray=seedTray(10),sky=landscape();
const order=[3,8,2,6,9,0,5,4,1,7];
function opening({ctx,m}){
  sky(ctx,760,400,"dawn",42);
  box(ctx,0,0,760,400,"#173a3857");
  const times=[3,5,7,13,16,19];
  const bits=order.map(a=>a<6?m.range(times[a],times[a]+1.2):0);
  tray(ctx,380,179,677,bits);
  const x=bits.filter(t=>t===1).length;
  box(ctx,252,282,256,61,"#143736ed",22);
  label(ctx,"X = "+x,380,312,{size:35,color:"#ffefca",face:"Fraunces"});
  for(let i=0;i<10;i++)dot(ctx,94+63.5*i,76,15,bits[i]===1?"#fae09b":"#154e49","#ffe5b1",2.3);
}
function exact({ctx,p,m}){
  const k=m.t<15?4:5;
  view.paint(ctx,p,{pick:i=>i===k,title:"Genau "+k,active:b=>b.i===k,strip:m.range(4,9),total:m.t>=9,
    phase:b=>m.range(b.i*.29,2.4+b.i*.29)});
}
function collect({ctx,p,m}){
  const k=Math.floor(m.at(track([0,0],[12,3,linear],[18,3],[25,4,linear],[30,4],[42,10,linear])));
  view.paint(ctx,p,{pick:i=>i<=k,title:"P(X ≤ "+k+")",active:b=>b.i===k});
}
const small=binomialLaw(4,.5),g=plane([-1,5],[0,1.1],[82,61,608,263]);
function stairs({ctx,p,m}){
  const boundary=m.at(track([0,-1],[16,5,linear]));
  const t=Math.round(100*m.at(track([16,1.25],[21,1.95],[23,2],[27,2],[33,2.85],[38,3.55])))/100;
  coordinateWindow(ctx,p,g,{dy:.25,size:20,yTitle:"F(x)"});
  const k=Math.floor(t);
  stepCDF(ctx,p,g,small,{through:Math.floor(boundary),mark:m.t>=16?k:null});
  const y=small.through(k).number();
  group(ctx,{opacity:m.range(16,18)},()=>{
    const X=g.x(t),Y=g.y(y);
    line(ctx,[[X,g.y(0)],[X,Y],[g.x(0),Y]],p.mark,2.4,[4,5]);
    dot(ctx,X,Y,7,p.glow,p.mark,2.5);
    label(ctx,"F("+decimal(t,2)+") = "+String(small.through(k)),431,24,{color:p.mark,size:29});
  });
}
function tail({ctx,p,m}){
  const i=m.t<12?0:m.t<23?1:m.t<34?2:3;
  const words=["Weniger als 4","Mindestens 4","Mehr als 4","Mindestens 4"];
  view.paint(ctx,p,{pick:k=>i===0?k<4:i===2?k>4:k>=4,title:words[i],active:b=>b.i===4});
  const {grid:g}=view;
  const x=g.x(i===2?4.5:3.5);
  line(ctx,[[x,g.y(0)],[x,g.y(.39)]],p.ink,2.5,[4,6]);
}
function interval({ctx,p,m}){
  const k=m.t<9?0:m.t<17?1:2;
  view.paint(ctx,p,{title:["F(4)","F(1)","F(4) − F(1)"][k],pick:i=>k===0?i<=4:k===1?i<=1:i>=2&&i<=4});
}
function audit({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"P(X ≤ k) = F(k)"],[7,"P(X < k) = F(k − 1)"],[14,"P(X ≥ k) = 1 − F(k − 1)"],
    [22,"P(X > k) = 1 − F(k)"],[30,"P(X = k) = F(k) − F(k − 1)"]],{size:37});
}
sequence([
  {paper:"night",paint:opening,lines:[
    [0,"Aus zehn Saatplätzen sollen wir vier Jungpflanzen abgeben können. Nimm unabhängig voneinander eine Keimchance von 30 % je Platz an.","X ∼ B(10, 0,3)"],
    [7,"Drei würden nicht reichen. Was passiert, wenn mehr als vier wachsen?"],
    [14,"Sobald die vierte Pflanze wächst, ist das Ziel erreicht. Jede größere Keimzahl reicht ebenfalls.","X ≥ 4"],
    [21,"Wir brauchen also die Wahrscheinlichkeit einer ganzen Gruppe von Ausgängen. Das einzelne Beet zeigt nur ein mögliches Ergebnis."]
  ]},
  {paper:"linen",paint:exact,lines:[
    [28,"Die elf Säulen zeigen die Wahrscheinlichkeiten für null bis zehn Keimlinge. Ihre Breite ist eins."],
    [34,"Wir legen die Wahrscheinlichkeiten nebeneinander in einen Streifen der Länge eins. Die Länge jedes Stücks entspricht der Fläche seiner Säule."],
    [39,"Genau vier bedeutet nur diese eine Säule mit ungefähr 20 Prozent Wahrscheinlichkeit.","P(X = 4) ≈ 0,2001"],
    [44,"Auch bei fünf Keimlingen gelingt die Lieferung. Die Fälle vier und fünf schließen einander aus. Ihre Wahrscheinlichkeiten dürfen wir addieren.","P(X = 5) ≈ 0,1029"]
  ]},
  {paper:"meadow",paint:collect,lines:[
    [53,"Wir sammeln die Wahrscheinlichkeiten zunächst von links. Die Summe bis zur Grenze k nennen wir F(k). Sie schließt k ein.","F(k) = P(X ≤ k)"],
    [60,"Bei jedem Schritt kommt die Fläche einer Säule hinzu. Das heißt kumulieren, also schrittweise aufsummieren."],
    [66,"F(3) enthält null, eins, zwei und drei. In allen diesen Fällen fehlt uns mindestens eine Pflanze.","F(3) ≈ 0,6496"],
    [72,"Von F(3) nach F(4) kommt genau der Balken für vier dazu.","F(4) − F(3) = P(X = 4)"],
    [79,"Jetzt sind auch die Beete mit genau vier Pflanzen in der Summe.","F(4) ≈ 0,8497"],
    [85,"Weiter rechts kommt immer weniger hinzu. Ganz rechts haben wir alle Möglichkeiten. Die Summe ist exakt eins.","F(10) = 1"],
    [92,"Links von null liegt dagegen keine mögliche Keimzahl. Dort ist F gleich null."]
  ]},
  {paper:"tide",paint:stairs,lines:[
    [98,"Für einen näheren Blick nehmen wir vier Plätze mit p = 1/2. Über jeder Grenze x tragen wir F(x) = P(X ≤ x) auf.","X ∼ B(4, 1/2)"],
    [106,"Zwischen zwei aufeinanderfolgenden ganzen Zahlen ändert sich die Summe nicht. Die Verteilungsfunktion ist eine Treppe."],
    [114,"Hinter eins und vor zwei zählen weiterhin nur die Muster mit null oder einem Keimling. Ihr Gewicht ist 5/16."],
    [121,"Direkt bei zwei kommt die Wahrscheinlichkeit 6/16 hinzu. Der ausgefüllte Punkt gehört zur Treppe, der offene Punkt darunter bleibt ausgeschlossen.","F(2) = 11/16"],
    [129,"Die Sprunghöhe ist die Einzelwahrscheinlichkeit. Eine schräge Verbindung würde fälschlich Masse zwischen zwei Keimzahlen verteilen."]
  ]},
  {paper:"linen",paint:tail,lines:[
    [137,"Zurück zu zehn Plätzen mit p = 0,3. Wenn wir weniger als vier Pflanzen haben, reicht es nicht. Der letzte erlaubte Wert für diesen Misserfolg ist drei.","X < 4  ⇔  X ≤ 3"],
    [144,"Die Trennlinie liegt zwischen den Balken drei und vier. Ihr linker Teil hat Gewicht F(3)."],
    [150,"Was rechts übrig bleibt, ist genau die Chance auf mindestens vier Pflanzen. Wir ziehen die linke Summe von eins ab.","P(X ≥ 4) = 1 − F(3) ≈ 0,3504"],
    [161,"Wer stattdessen 1 − F(4) rechnet, entfernt auch die vier. Übrig bleiben nur Fälle mit mehr als vier Pflanzen.","P(X > 4) ≈ 0,1503"],
    [171,"Nimm den markierten Balken wieder hinzu. Die Differenz von rund 20 Prozentpunkten entspricht genau dem Fall mit vier Pflanzen.","P(X ≥ 4) − P(X > 4) = P(X = 4)"]
  ]},
  {paper:"meadow",paint:interval,lines:[
    [179,"Wie wahrscheinlich sind zwei bis vier Keimlinge, beide Grenzen eingeschlossen? Nimm zunächst alles bis einschließlich vier."],
    [188,"Davon müssen wir nur die Fälle unter zwei entfernen. Das sind null und eins.","F(1) ≈ 0,1493"],
    [196,"Übrig bleiben die drei Balken zwei, drei und vier. Die Rechnung verwendet die ungerundeten Werte.","P(2 ≤ X ≤ 4) = F(4) − F(1) ≈ 0,7004"]
  ]},
  {paper:"linen",paint:audit,lines:[
    [205,"Für ganzzahliges k genügt eine Frage. Gehört der Balken an der Grenze dazu? Bei „höchstens“ gehört er dazu."],
    [212,"Bei „weniger als“ fehlt der Grenzbalken. Die linke Summe endet schon einen Schritt vorher."],
    [219,"Bei „mindestens“ rechnen wir über das Gegenteil „weniger als“. Der Grenzbalken bleibt erhalten."],
    [227,"Bei „mehr als“ dürfen wir die ganze linke Summe einschließlich des Grenzbalkens abziehen."],
    [235,"Und die Differenz zweier benachbarter Summen führt vom Ganzen zurück zur Wahrscheinlichkeit eines einzigen Wertes."]
  ]}
],{cover:155});
