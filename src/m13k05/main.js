import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { gaugeCrossing } from "../../shared/math/scenes/gauge-crossing.js";
import { levelEnvelope } from "../../shared/math/models/level-envelope.js";
import { envelopePlot } from "../../shared/math/view/level-envelope.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac } from "../../shared/math/view/notation.js";
import { dot,line,group,label } from "../../shared/math/view/draw.js";
import { curve,decimal } from "../../shared/math/view/plot.js";

const crossing=gaugeCrossing();
const series=times=>levelEnvelope(times.map(t=>({t,value:2})),.4);
const E=series([0,2]),D=series([0,1,2]);
const board=envelopePlot(E,[.8,3.2],{dy:.4}),g=board.g;
const tighter=envelopePlot(D,[.8,3.2],{dy:.4});
const sweep=track([0,0],[6,.5],[12,.5],[16,1],[23,1],[29,2]);
function opening({ctx,m,index}){
  const h=index?3:2;
  crossing.draw(ctx,h,{time:m.reduced?0:m.t,mark:h===3,badge:index?"9 Uhr   ·   Entwurf mit 3 m":"8 Uhr   ·   2 m"});
}
function bound({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"|h(t) − h(s)| ≤ 0,4 · |t − s|"],
    [8,"|h(0,5) − 2| ≤ 0,4 · 0,5"],
    [16,"−0,2 ≤ h(0,5) − 2 ≤ 0,2"],
    [25,"1,8 ≤ h(0,5) ≤ 2,2"]],{size:39});
}
function focus(ctx,p,a,x,ink,m){
  const at=t=>g.point(t,2),height=2+.4*Math.abs(x-a);
  const u=g.point(x,height),v=g.point(x,4-height);
  group(ctx,{opacity:m},()=>{
    line(ctx,[at(a),at(x)],ink,3,[4,6]);
    line(ctx,[u,v],ink,4.7);
    for(const z of [u,v])dot(ctx,...z,6,p.glow,p.ink,2.1);
    label(ctx,decimal(4-height)+" ≤ h("+decimal(x)+") ≤ "+decimal(height),90,371,{size:25,color:ink,align:"left"});
  });
}
function forward({ctx,p,m,index}){
  board.paint(ctx,p,{marks:1,fans:[m.range(0,7,linear)],title:"Ab der ersten Messung"});
  if(index<2)focus(ctx,p,0,.5,p.other,m.range(6,9));
  else focus(ctx,p,0,index===2?1:2,p.other,1);
}
function backward({ctx,p,m,index}){
  const k=m.range(0,7);
  board.paint(ctx,p,{marks:1+k,fans:[index>1?1:0,k],title:index>1?"Beide Bedingungen":"Zurück von t = 2"});
  if(index===1||index===2)focus(ctx,p,2,.5,p.mark,1);
  if(index===3)focus(ctx,p,0,.5,p.other,1);
}
function overlap({ctx,p,m}){
  const t=Math.round(20*m.at(sweep))/20;
  board.paint(ctx,p,{fans:[1,1],intersection:m.range(0,3),time:t,title:"Gemeinsamer Bereich"});
}
function limit({ctx,p,m,index}){
  board.paint(ctx,p,{intersection:1,top:m.range(0,3),title:"Oberer Rand"});
  group(ctx,{opacity:m.range(3,5)},()=>{
    const [x,y]=g.point(1,2.4);
    dot(ctx,x,y,8,p.mark,p.paper,2.3);
    label(ctx,"2,4 m",x,y-26,{color:p.mark,size:26});
  });
  if(index>1)curve(ctx,g,()=>2,p.other,{width:3.3,dash:[8,5]});
  if(index===1)label(ctx,"|Δh| ≤ 0,4 · Δt₁ + 0,4 · Δt₂",90,370,{size:25,color:p.mark,align:"left"});
}
function calculus({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"s < t      ·      |h′| ≤ 0,4"],
    [6,[frac("h(t) − h(s)","t − s"),"= h′(ξ)"]],
    [12,["s < ξ < t"]],
    [17,"|h(t) − h(s)| ≤ 0,4(t − s)"]],{size:37});
}
function refine({ctx,p,m,index}){
  if(m.t<1)board.paint(ctx,p,{intersection:1-m.range(0,1),top:1-m.range(0,1)});
  if(m.t>=1)tighter.paint(ctx,p,{intersection:m.range(1,4),top:m.range(4,7),title:"Zusätzlicher Messwert"});
  if(index){
    for(const t of [.5,1.5]){
      const [x,y]=g.point(t,D.at(t).hi.number());
      dot(ctx,x,y,7,p.mark,p.paper,2);
      label(ctx,"2,2 m",x,y-28,{color:p.mark,size:26});
    }
  }
}
sequence([
  {paint:opening,lines:[
    [0,"Um acht und um zehn liegen zwei exakte Messungen von je zwei Metern vor. Was fehlte uns am Steg?"],
    [7,"Um neun könnte das Wasser drei Meter hoch stehen. Welche zusätzliche Annahme würde das ausschließen?"]]},
  {paper:"linen",paint:bound,lines:[
    [15,"Nimm an, der Pegel ändert sich in jedem Zeitstück um höchstens 0,4 Meter je Stunde. Nach oben wie nach unten.","h in m   ·   t und s in h seit 8 Uhr"],
    [23,"Setze s = 0 und t = 0,5. Vom ersten Messpunkt aus bleibt eine halbe Stunde für den Weg."],
    [31,"Der Betrag beschränkt beide Richtungen. Der Unterschied liegt zwischen minus und plus zwanzig Zentimetern."],
    [40,"Addiere die gemessenen zwei Meter. Nach einer halben Stunde muss die Höhe in diesem Intervall liegen."]]},
  {paper:"tide",paint:forward,lines:[
    [48,"Trage alle erlaubten Höhen über ihrer Zeit auf. Der größte Anstieg und der größte Rückgang bilden zwei Geraden."],
    [55,"Ein senkrechter Schnitt zeigt die möglichen Werte für einen Zeitpunkt. Hier liest du wieder 1,8 bis 2,2 Meter."],
    [63,"Nach einer Stunde darf die Höhe vom Anfangswert schon um vierzig Zentimeter abweichen."],
    [70,"Zwei Stunden erlauben achtzig Zentimeter Unterschied. Jetzt erinnern wir uns an die zweite Messung."]]},
  {paper:"tide",paint:backward,lines:[
    [78,"Zähle die Zeit vom Ende zurück. Wer um zehn bei zwei Metern ankommen soll, kann kurz davor kaum weit entfernt sein."],
    [86,"Um halb neun bleiben noch anderthalb Stunden. Der zweite Fächer erlaubt dort 1,4 bis 2,6 Meter."],
    [93,"Was ist mit 2,5 Metern um halb neun? Zum zweiten Punkt kämst du rechtzeitig."],
    [100,"Vom ersten aus könntest du 2,5 Meter aber gar nicht erreichen. Beide Bedingungen müssen gelten."]]},
  {paper:"tide",paint:overlap,lines:[
    [108,"Der gemeinsame Bereich ist schraffiert. Jede erlaubte Spur muss in ihm bleiben."],
    [115,"Links begrenzt der erste Punkt stärker. Seine Nähe lässt weniger Zeit für eine Änderung."],
    [123,"Genau in der Mitte sind beide Wege eine Stunde lang. Nirgends ist der nähere Punkt weiter entfernt."],
    [131,"Rechts übernimmt die zweite Messung. Könnte das Wasser mit diesen Regeln die Brücke berühren?"]]},
  {paper:"meadow",paint:limit,lines:[
    [140,"Die größte erlaubte Höhe ist 2,4 Meter. Bis zur Brücke bei drei Metern fehlen mindestens sechzig Zentimeter."],
    [148,"Der Rand selbst ist erlaubt. Teile am Knick. Der Betrag der Gesamtänderung ist höchstens die Summe der beiden Einzelbeträge."],
    [156,"Auch ein konstanter Pegel passt. Die Grenze sagt, was möglich ist. Der tatsächliche Höchststand bleibt offen."]]},
  {paper:"linen",paint:calculus,lines:[
    [163,"Woher könnte die Regel kommen? Für einen stetigen Verlauf mit beschränkter Ableitung im Inneren hilft der Mittelwertsatz."],
    [170,"Für jedes Teilintervall gibt es innen eine Stelle ξ, an der die momentane Steigung der mittleren entspricht."],
    [177,"Nimm Beträge und multipliziere mit der Zeitspanne. So folgt die Schranke für jedes Paar von Zeitpunkten."],
    [184,"Die Umkehrung braucht Vorsicht. Der gezeichnete obere Rand hält die Schranke ein, hat am Knick aber keine Ableitung."]]},
  {paper:"tide",paint:refine,lines:[
    [192,"Miss nun auch um neun exakt zwei Meter. Wie verändert sich der größtmögliche Stand?"],
    [200,"Zur nächsten Messung ist es höchstens eine halbe Stunde. Jetzt liegt die Grenze bei 2,2 Metern. Das gilt weiter nur unter unserer Annahme."]]}
],{cover:126});
