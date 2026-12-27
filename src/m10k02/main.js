import { sequence } from "../../shared/math/stage/sequence.js";
import { channel } from "../../shared/math/scenes/channel.js";
import { plane,interpolate } from "../../shared/math/models/plane.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { secant } from "../../shared/math/models/rates.js";
import { chart } from "../../shared/math/view/chart.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { secantView,changePair } from "../../shared/math/view/rates.js";
import { group,dot,label,line,box } from "../../shared/math/view/draw.js";
import { notation,frac } from "../../shared/math/view/notation.js";
import { decimal } from "../../shared/math/view/plot.js";

const render=channel({maximum:10});
const f=quadratic(.125,.25,0),path=x=>f.value(x);
const g=plane([0,8],[0,10],[72,56,403,260]);
const axes={xTitle:"Zeit t in s",yTitle:"Ort s in m",dy:2};
const section=secant(path,2,6);
function run({ctx,p,m,index}){
  const time=2*m.range(1,7,u=>u)+4*m.range(17,26,u=>u)+2*m.range(30,36,u=>u);
  const marks=Array.from({length:Math.floor(time)+1},(_,t)=>[t,path(t)]);
  render(ctx,p,{time,place:path(time),marks});
  for(const [t,name] of [[2,"A"],[6,"B"]]){
    if(t>time)continue;
    const x=62+path(t)*63.6;
    dot(ctx,x,321,13,null,p.mark,3);
    label(ctx,name,x,346,{color:p.mark,size:24});
  }
}
function axesPlot(ctx,p){
  chart(ctx,p,g,axes);
}
function transfer({ctx,p,m,index}){
  axesPlot(ctx,p);
  for(const [i,[t,y]] of [[2,1],[6,6]].entries()){
    const x=620,b=130+126*i;
    const a=interpolate([x-91,b],g.point(t,y),m.stagger(i,11,1,3));
    box(ctx,x-70,b-31,160,62,p.soft,12);
    label(ctx,"("+t+" | "+y+")",x+10,b,{size:31,color:p.ink});
    dot(ctx,...a,10,i?p.mark:p.other,p.paper,2);
  }
  if(index===2)group(ctx,{opacity:m.range(23,26)},()=>parabola(ctx,p,g,f,{ink:p.other}));
}
function graph({ctx,p,m,index}){
  axesPlot(ctx,p);
  parabola(ctx,p,g,f,{ink:p.other,width:3});
  const base=m.range(0,4),rise=m.range(10,14),through=m.range(20,25);
  secantView(ctx,p,g,section,{base,rise,through,guides:true,pointNames:["A","B"]});
  changePair(ctx,p,617,85,section,{xUnit:"s",yUnit:"m",run:base,rise});
  if(index>=3)notation(ctx,p,frac("5 m","4 s"),621,240,{size:35});
  if(index>=4)label(ctx,"1,25 m/s",621,344,{color:p.mark,size:32});
}
function alongside({ctx,p,index,m}){
  const t=2+4*m.range(0,10,u=>u);
  const x=s=>93+91*s;
  for(const [i,fn] of [path,section.at].entries()){
    const y=113+173*i;
    label(ctx,i?"gleichmäßig":"Feder im Modell",380,y-70,{size:26,color:i?p.mark:p.other});
    line(ctx,[[x(0),y],[x(6),y]],p.ink,3);
    for(let s=0;s<=6;s++){
      line(ctx,[[x(s),y-6],[x(s),y+9]],p.ink,2.1);
      label(ctx,s,x(s),y+36,{size:22,color:p.ink});
    }
    label(ctx,"m",685,y+36,{size:24,color:p.ink});
    for(let j=2;j<=Math.min(6,Math.floor(t));j++)dot(ctx,x(fn(j)),y,7,i?p.mark:p.other);
    dot(ctx,x(fn(t)),y,16,i?p.mark:p.other,p.ink,2.5);
  }
  if(index===1)label(ctx,"Gleicher Anfang und gleiches Ende",380,370,{size:25,color:p.ink});
}
function compare({ctx,p,m,index}){
  const ranges=[[2,6],[2,4],[4,6],[6,2],[2,6],[2,6]];
  const [a,b]=ranges[index],q=secant(path,a,b);
  axesPlot(ctx,p);
  parabola(ctx,p,g,f,{ink:p.other,width:3.5});
  secantView(ctx,p,g,q,{through:1,pointNames:["A","B"]});
  changePair(ctx,p,616,96,q,{xUnit:"s",yUnit:"m"});
  notation(ctx,p,frac(decimal(q.dy)+" m",decimal(q.dx)+" s"),616,246,{size:34});
  label(ctx,decimal(q.slope)+" m/s",616,344,{size:31,color:p.mark});
}
sequence([
 {paper:"linen",paint:run,lines:[
   [0,"Die Feder kehrt zurück. Die Uhr läuft im Zeitlupenfilm langsamer. Auf dem Streifen entsteht jede Modellsekunde ein neuer Punkt."],
   [9,"A ist unsere erste ausgewählte Beobachtung. Nach zwei Sekunden liegt die Feder einen Meter vom Nullpunkt entfernt.","A   2 s und 1 m"],
   [17,"Wir lassen die Feder weiterziehen. Die Lücken zwischen benachbarten Marken werden größer."],
   [27,"Die zweite Messung B erfolgt nach sechs Sekunden am sechsten Meter. Die Feder ist nun schneller unterwegs.","B   6 s und 6 m"]
 ]},
 {paper:"meadow",paint:transfer,lines:[
   [38,"Lege die Zeit auf die waagerechte Achse. Die senkrechte Achse trägt den Ort. Aus der ersten Marke wird ein Punkt mit zwei Koordinaten.","A = (2 | 1)"],
   [49,"Die zweite Marke hat zufällig zweimal die Zahl sechs. Die Größen sind trotzdem verschieden. Die Uhr misst Sekunden, der Streifen Meter.","B = (6 | 6)"],
   [60,"Die Kurve zeigt das Modell für die ganze Bewegung. Mit zwei Messpunkten allein könnten wir ihren Verlauf dazwischen nicht bestimmen.","s(t) = t²/8 + t/4"]
 ]},
 {paper:"tide",paint:graph,lines:[
   [70,"Gehe vom ersten Punkt waagerecht bis unter den zweiten. Das griechische Delta steht hier für eine Differenz.","Δt = 6 s − 2 s = 4 s"],
   [80,"Steige jetzt senkrecht bis B. Die Höhe dieser Strecke gibt an, um wie viele Meter sich der Ort verändert hat.","Δs = 6 m − 1 m = 5 m"],
   [90,"Die Gerade durch die beiden Kurvenpunkte heißt Sekante. Waagerechte und Senkrechte bilden mit ihr ein Steigungsdreieck.","Steigung = Höhenänderung / waagerechte Änderung"],
   [101,"Teile die Ortsänderung durch die verstrichene Zeit. Verwende beide Male Ende minus Anfang.","Δs / Δt = 5 m / 4 s"],
   [111,"Das Ergebnis hat die Einheit Meter pro Sekunde. Es ist die mittlere Geschwindigkeit in dieser Richtung im gewählten Abschnitt.","5 : 4 = 1,25"],
   [122,"Die Rechnung 6 durch 6 würde die Bewegung vom Nullpunkt bei Sekunde null betrachten. Unser Abschnitt beginnt später.","Startwerte nicht vergessen"]
 ]},
 {paper:"linen",paint:alongside,lines:[
   [132,"Starte bei A eine zweite Marke. Sie bewegt sich gleichmäßig mit 1,25 Metern pro Sekunde. Verfolge beide Spuren bis B."],
   [143,"Am Ende treffen sie sich. Dazwischen haben sie verschiedene Orte. Die mittlere Geschwindigkeit beschreibt den gesamten Abschnitt.","Gleiche Ortsänderung in gleicher Zeit"]
 ]},
 {paper:"meadow",paint:compare,lines:[
   [154,"Betrachte noch einmal das ganze Intervall von Sekunde zwei bis sechs. Seine Sekante steigt um 1,25 Meter je Sekunde."],
   [165,"In der ersten Hälfte geht es von Meter eins bis Meter drei. In zwei Sekunden gewinnt die Feder zwei Meter.","Von 2 bis 4 s   1 m/s"],
   [176,"In der zweiten Hälfte kommen drei Meter in zwei Sekunden hinzu. Diese Sekante ist steiler.","Von 4 bis 6 s   1,5 m/s"],
   [187,"Vertausche zum Rechnen die beiden Punkte des ganzen Abschnitts. Beide Differenzen wechseln das Vorzeichen. Der Quotient bleibt gleich.","(−5 m) / (−4 s) = 1,25 m/s"],
   [198,"Die Zeitintervalle der beiden Hälften waren gleich lang. Hier ist die Gesamtgeschwindigkeit deshalb auch das Mittel beider Teilwerte.","(1 + 1,5) / 2 = 1,25"],
   [209,"Bei ungleichen Zeiten zählen die längeren Abschnitte stärker. Die sichere Rechnung bleibt die Änderung zwischen den Endpunkten geteilt durch die gesamte Dauer.","Mittlere Geschwindigkeit = Sekantensteigung"]
 ]}
],{cover:20});
