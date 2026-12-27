import { sequence } from "../../shared/math/stage/sequence.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { secant } from "../../shared/math/models/rates.js";
import { plane } from "../../shared/math/models/plane.js";
import { secantView,slopeLine } from "../../shared/math/view/rates.js";
import { chart } from "../../shared/math/view/chart.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { notation,pow,frac,parens } from "../../shared/math/view/notation.js";
import { label,dot,line,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track } from "../../shared/math/core/motion.js";

const f=quadratic(2,0,0),A=[1,2],g=plane([0,2],[0,8],[74,60,394,258]);
const axes={xTitle:"t in s",yTitle:"s(t) in m",dx:.5,dy:2};
const move=track([0,1],[9,1],[16,.5],[20,.5],[26,.1],[30,.1],[36,.01],[42,.01]);
function approach({ctx,p,m,index}){
  const h=m.at(move),s=secant(f.value,1,1+h);
  chart(ctx,p,g,axes);parabola(ctx,p,g,f,{ink:p.other});
  secantView(ctx,p,g,s,{pointNames:index<2?["A","B"]:["A"],r:7});
  label(ctx,"h = "+decimal(h,3),618,97,{size:32,color:p.ink});
  notation(ctx,p,frac("s(1 + h) − s(1)","h"),618,191,{size:30,width:241});
  label(ctx,"≈ "+decimal(s.slope,3)+" m/s",618,291,{size:30,color:p.mark});
}
const expr=[
  frac("s(1 + h) − s(1)","h"),
  frac([2,pow(parens("1 + h"),2),"− 2"],"h"),
  frac(["2 + 4h +",2,pow("h",2),"− 2"],"h"),
  frac(["h",parens("4 + 2h")],"h"),
  "4 + 2h"
];
function derive({ctx,p,beat,index}){
  const i=Math.min(index,3);
  label(ctx,"h ≠ 0",380,34,{size:27,color:p.mark});
  notation(ctx,p,expr[i],380,124,{size:40,height:123});
  group(ctx,{opacity:beat.range(0,2.4)},()=>{
    notation(ctx,p,["=",expr[i+1]],380,295,{size:42,height:145,ink:p.other});
  });
}
function sides({ctx,p,m,index}){
  const h=m.at(track([0,.5],[9,.5],[19,.1],[24,.1],[32,.005]));
  chart(ctx,p,g,axes);parabola(ctx,p,g,f,{ink:p.ink,width:3});
  for(const d of [-1,1]){
    const q=secant(f.value,1,1+d*h);
    const ink=d===1?p.mark:p.other;
    const y=d===1?258:98;
    slopeLine(ctx,p,g,A,q.slope,{ink,dash:d===1?[10,6]:[],width:4});
    dot(ctx,...g.point(q.b,q.v),7,ink,p.paper,1.9);
    label(ctx,d===1?"von rechts":"von links",610,y,{color:ink,size:27});
    label(ctx,"≈ "+decimal(q.slope,3)+" m/s",610,y+48,{color:ink,size:31});
  }
  dot(ctx,...g.point(...A),6,p.glow,p.ink,2);
  if(index>=3)slopeLine(ctx,p,g,A,4,{width:2.5,ink:p.ink});
}
function magnify({ctx,p,m,index}){
  const d=m.at(track([0,.5],[9,.5],[18,.25],[27,.1],[33,.1],[41,.025]));
  const grid=plane([1-d,1+d],[2-5*d,2+5*d],[94,55,358,266]);
  chart(ctx,p,plane([-1,1],[-5,5],[94,55,358,266]),{...axes,dx:1,dy:4,size:20,
    xLabel:x=>decimal(1+x*d,3),yLabel:y=>decimal(2+d*y,3)});
  parabola(ctx,p,grid,f,{ink:p.other,width:5});
  slopeLine(ctx,p,grid,A,4,{ink:p.mark,dash:[11,8],width:3.5});
  dot(ctx,...grid.point(...A),8,p.glow,p.ink,2);
  line(ctx,[[490,81],[544,81]],p.other,5);
  label(ctx,"Parabel",560,81,{size:26,color:p.other,align:"left"});
  line(ctx,[[490,138],[544,138]],p.mark,4,[9,6]);
  label(ctx,"Tangente",560,138,{size:26,color:p.mark,align:"left"});
  notation(ctx,p,"2 + 4(t − 1)",612,217,{size:34,width:252,ink:p.mark});
  if(index>0)notation(ctx,p,["Fehler =",2,pow("h",2)],612,298,{size:31,width:255});
}
sequence([
 {paper:"tide",paint:approach,lines:[
   [0,"Für t in Sekunden beschreibt s(t) = 2t² den Ort in Metern. Bei Sekunde eins liegt A am zweiten Meter. B ist eine Sekunde später bei acht.","6 m in 1 s   →   6 m/s"],
   [9,"A bleibt fest. B rückt bis zur Sekunde 1,5 heran. Das Zeitfenster h ist halb so groß. Die Sekante verändert ihre Richtung.","(4,5 − 2) / 0,5 = 5"],
   [20,"Nun liegen die Messungen nur noch eine Zehntelsekunde auseinander. Der Quotient ist eine mittlere Geschwindigkeit über dieses kleine Intervall.","(2,42 − 2) / 0,1 = 4,2"],
   [30,"Bei einer Hundertstelsekunde werden es 4,02 Meter pro Sekunde. Die Werte scheinen auf vier zuzulaufen. Ist das mehr als eine Vermutung?","Was passiert für beliebig kleines h?"]
 ]},
 {paper:"linen",paint:derive,lines:[
   [42,"Rechne mit einem veränderlichen h. Setze an beiden Messstellen die Modellformel ein. Wir rechnen mit den Zahlenwerten in Metern und Sekunden.","1 + h ≥ 0 und h ≠ 0"],
   [53,"Die Klammer wird zuerst quadriert. Eins plus zweimal h plus h zum Quadrat. Der Faktor zwei multipliziert alle drei Teile.","(1 + h)² = 1 + 2h + h²"],
   [64,"Plus zwei und minus zwei heben sich auf. In den übrigen Summanden steckt immer der Faktor h.","4h + 2h² = h(4 + 2h)"],
   [75,"Weil h von null verschieden ist, dürfen wir kürzen. Die Steigung hängt jetzt ganz einfach von h ab.","Mittlere Geschwindigkeit   4 + 2h"]
 ]},
 {paper:"meadow",paint:sides,lines:[
   [86,"Auch ein Punkt kurz vor Sekunde eins ist erlaubt. Links ist h negativ, rechts positiv. Beide Messungen benutzen denselben festen Punkt A.","h = −0,5 und h = +0,5"],
   [96,"Von links steigen die Werte, von rechts fallen sie. Für gleich große Abstände zu A liegen die Steigungen gleich weit unter und über vier.","3,8   und   4,2"],
   [108,"Der Abstand der Steigung zu vier beträgt genau 2|h|. Halbierst du den Abstand in der Zeit, halbiert sich auch dieser Fehler.","|(4 + 2h) − 4| = 2|h|"],
   [119,"Du kannst ihn beliebig klein machen. Für weniger als 0,01 Meter pro Sekunde Abweichung genügt ein Zeitabstand unter 0,005 Sekunden.","0 < |h| < 0,005"],
   [129,"Dieser gemeinsame Grenzwert ist die momentane Geschwindigkeit bei t = 1. Im ursprünglichen Bruch wäre h = 0 eine Division durch null.","Grenzwert   4 m/s"]
 ]},
 {paper:"clay",paint:magnify,lines:[
   [140,"Zeichne durch A die Gerade mit der Grenzsteigung vier. Sie heißt Tangente. Bei t = 1 beginnt ihre lokale Rechnung mit dem Wert zwei.","T(t) = 2 + 4(t − 1)"],
   [150,"Für t = 1 + h sagt die Gerade 2 + 4h voraus. Die Parabel liefert noch ein kleines Zusatzstück.","s(1 + h) − T(1 + h) = 2h²"],
   [161,"Bei h = 0,1 liefert die Gerade 2,4 Meter, die Parabel 2,42 Meter. Die Abweichung beträgt nur zwei Zentimeter.","2 · 0,1² m = 0,02 m"],
   [172,"Halbiere h, dann schrumpft diese Ortsabweichung auf ein Viertel. Darum wird die Gerade beim Hineinzoomen so präzise.","2 · 0,05² m = 0,005 m"],
   [183,"Der enge Bildausschnitt macht beide fast ununterscheidbar. Sie stimmen trotzdem nur im Berührpunkt exakt überein."],
   [192,"Die Sekante misst über eine Spanne. Die Tangente beschreibt die Richtung am Punkt. Was könnte an einer scharfen Ecke schiefgehen?"]
 ]}
],{cover:18});
