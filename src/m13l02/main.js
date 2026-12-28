import { haloLabel } from "../../shared/math/view/halo.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimalTrack } from "../../shared/math/core/decimal-track.js";
import { spillBench } from "../../shared/math/scenes/spill-bench.js";
import { overflowRun } from "../../shared/math/models/overflow-run.js";
import { overflowTrace } from "../../shared/math/view/overflow-trace.js";
import { overflowHistory } from "../../shared/math/view/overflow-history.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { group,line,dot } from "../../shared/math/view/draw.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { pow,frac,notation } from "../../shared/math/view/notation.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve } from "../../shared/math/view/plot.js";
import { chart } from "../../shared/math/view/chart.js";
import { signedRegion } from "../../shared/math/view/accumulation.js";

const run=overflowRun({initial:6}),bench=spillBench(run);
const path=overflowTrace(run),compare=overflowHistory(run);
const value=decimalTrack(2,[0,0],[11,1],[19,2],[24,2]);
const wait=decimalTrack(2,[0,2],[6,2.5,linear],[14,3,linear],[21,3],[27,4,linear]);
const empty=decimalTrack(2,[0,4],[12,6,linear]);
function observe(time){
  return ({ctx,p,m})=>bench.draw(ctx,p,run.at(m.at(time)),m.reduced?0:m.t,{golden:true});
}
function rate({ctx,p,m,index}){
  const g=plane([0,6],[-2,4],[89,74,584,241]);
  const t=m.at(track([0,0],[7,4,linear],[10,4],[16,6,linear]));
  chart(ctx,p,g,{yTitle:"Äußere Rate in l/min",xTitle:"Zeit in min",dy:1});
  signedRegion(ctx,p,g,x=>4-x,0,t,{zeros:[4]});
  line(ctx,[g.point(0,0),g.point(6,0)],p.ink,2.6);
  curve(ctx,g,x=>4-x,p.ink,{width:4.3});
  dot(ctx,...g.point(t,4-t),8,p.glow,p.ink,2.3);
  if(index)haloLabel(ctx,p,"+8 l",g.x(1.1),g.y(1.15),{size:29,color:p.other});
  if(index===2)haloLabel(ctx,p,"−2 l",g.x(5.5),g.y(-.6),{size:25,color:p.mark});
}
const primitive=x=>["4",x,"−",frac(pow(x,2),2)];
function virtual({ctx,p,m}){
  integralLine(ctx,p,["W(t) = 6 +",integral("0","t","(4 − u)","u",p.other)],380,69,{size:35,height:109});
  group(ctx,{opacity:m.range(6,8)},()=>integralLine(ctx,p,["= 6 +",evaluateAt("0","t",primitive("u"),p.other)],380,204,{size:36,height:108}));
  group(ctx,{opacity:m.range(14,16)},()=>notation(ctx,p,["= 6 +",...primitive("t")],380,333,{size:43,ink:p.mark}));
}
function free({ctx,p,m}){
  const t=m.at(decimalTrack(2,[0,0],[8,2],[13,2],[19,4]));
  compare.paint(ctx,p,t,{real:false});
}
function spill({ctx,p,m}){
  const t=m.at(decimalTrack(2,[0,2],[10,3],[19,4]));
  path.paint(ctx,p,t,{compare:true,spill:true});
}
function amounts({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"q(3) = 1","l/min"],
    [6,["B(3) = 12"],"l im Becken"],
    [12,["L(3) =",frac("2 + 1",2),"· 1 = 1,5"],"l im Glas"],
    [20,"B′(3) = 1 − 1 = 0","l/min"]],{size:36});
}
function memory({ctx,p,m}){
  compare.paint(ctx,p,m.at(decimalTrack(2,[0,2],[7,4],[11,4],[19,6])));
}
function book({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"W(6) = 6 + 8 − 2 = 12","ohne Rand"],
    [7,"L(6) = 14 − 12 = 2","schon verloren"],
    [14,"B(6) = 12 − 2 = 10","im Becken"]],{size:36});
}
function rule({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"M(t) = max { W(s)  |  0 ≤ s ≤ t }"],
    [8,"L(t) = max { 0, M(t) − 12 }"],
    [16,"B(t) = W(t) − L(t)"]],{size:37});
}
sequence([
  {paint:observe(value),lines:[
    [0,"Für den Versuch starten wir jetzt mit sechs Litern. Der Rand liegt weiter bei zwölf. Das kleine Auffangglas beginnt leer.","Neuer Start   ·   6 l"],
    [8,"Behalte drei Größen im Blick. Die äußere Rate q, den Bestand B im Becken und den bisherigen Überlauf L."],
    [16,"B und L messen wir in Litern. q beschreibt, wie viele Liter pro Minute von außen hinzukommen oder entnommen werden.","Überlauf zählt separat"]]},
  {paper:"linen",paint:rate,lines:[
    [24,"Die Rate vor dem Überlauf heißt q(t) = 4 − t. t zählt Minuten seit Beginn. Oberhalb der Achse kommt Wasser hinzu.","0 ≤ t ≤ 6"],
    [32,"Das positive Dreieck hat Grundseite vier und Höhe vier. Acht Liter kommen bis Minute vier an.","4 min · 4 l/min ÷ 2 = 8 l"],
    [40,"Unter der Achse liegt die spätere Entnahme. Das kleine Dreieck zählt mit negativem Vorzeichen.","−(2 min · 2 l/min) ÷ 2 = −2 l"]]},
  {paper:"tide",paint:virtual,lines:[
    [48,"Stell dir zuerst beliebig hohe Wände vor. W ist der Bestand in diesem Gedankenbecken. Zum Startwert kommt die vorzeichenbehaftete Fläche."],
    [56,"Die obere Grenze ist unsere Uhrzeit t. Im Integral nennen wir die laufende Zeit u."],
    [63,"Die Stammfunktion an null liefert null. Ableiten der fertigen Formel gibt wieder die äußere Rate.","W′(t) = 4 − t"]]},
  {paper:"linen",paint:free,lines:[
    [71,"Lege die Zwölf-Liter-Grenze in die Zeichnung. Wann stößt der gedachte Vorrat erstmals an sie?"],
    [79,"Schon bei Minute zwei ergibt die Rechnung zwölf. Die Rate ist da noch positiv.","W(2) = 6 + 8 − 2 = 12"],
    [86,"Mit hohen Wänden kämen bis Minute vier noch zwei Liter dazu. Das echte Becken ist schon voll.","W(4) = 14"]]},
  {paint:observe(wait),lines:[
    [94,"Kehre an den Steg zurück. Wir nehmen einen freien Überlauf ohne Verzögerung an. Was nicht mehr hineinpasst, landet rechts."],
    [102,"Während der Rand erreicht ist und q positiv bleibt, wächst der Überlauf genau so schnell wie der äußere Zufluss."],
    [109,"Halte bei Minute drei gedanklich an. Die äußere Rate beträgt einen Liter pro Minute. Wie viel steht jetzt rechts?"],
    [116,"Der bisherige Überlauf ist die ganze Menge seit dem ersten Kontakt. Seine momentane Rate allein verrät sie nicht."]]},
  {paper:"night",paint:spill,lines:[
    [123,"Unten beginnt bei Minute zwei der goldene Teil der Fläche. Er misst die Menge im kleinen Glas."],
    [131,"Bis Minute drei ist die Fläche ein Trapez. Die Rate fällt in einer Minute von zwei auf einen Liter pro Minute."],
    [139,"Bis Minute vier wird daraus ein Dreieck. Dann versiegt der Überlauf.","2 min · 2 l/min ÷ 2 = 2 l"]]},
  {paper:"meadow",paint:amounts,lines:[
    [146,"Nimm die Momentaufnahme bei Minute drei auseinander. Außen kommt noch ein Liter pro Minute dazu."],
    [152,"Im Becken stehen zwölf Liter."],
    [158,"Im Glas stehen anderthalb Liter. Mittlere Rate mal Dauer gibt hier die Trapezfläche."],
    [166,"Der Bestand wächst gerade um null Liter pro Minute. Die äußere Rate geht vollständig in den Überlauf.","B′ = q − L′"]]},
  {paint:observe(empty),lines:[
    [173,"Ab Minute vier wird q negativ. Es läuft Wasser aus dem Becken. Das Auffangglas bleibt unberührt."],
    [180,"Für die Entnahme stehen zwölf Liter bereit. Zwei werden gebraucht. Der Boden spielt hier keine Rolle."]]},
  {paper:"linen",paint:memory,lines:[
    [187,"Der senkrechte Abstand der Kurven ist die bereits übergelaufene Menge. Während das Becken voll ist, wächst er."],
    [196,"Danach sinken beide Kurven mit derselben Steigung. Der Abstand bleibt. Die verlorenen Liter fließen nicht zurück."]]},
  {paper:"clay",paint:book,lines:[
    [205,"Wer nur die Schlussbilanz auf zwölf Liter begrenzt, erhält hier zwölf. Warum scheitert das?"],
    [212,"Der höchste gedachte Bestand lag schon früher bei vierzehn Litern. Die zwei Liter über dem Rand sind fort."],
    [219,"Im Becken bleiben zehn Liter. Dazu zwei im Glas. Zusammen stimmen sie mit der äußeren Bilanz überein."]]},
  {paper:"linen",paint:rule,lines:[
    [226,"Solange alle Entnahmen möglich sind, genügt ein Gedächtnis für das bisherige Maximum M der gedachten Kurve."],
    [234,"Nur sein positiver Überschuss über zwölf zählt zum bisherigen Überlauf. Bei bloßer Berührung ist er null."],
    [242,"Ziehe diesen Verlust vom gedachten Vorrat ab. So wird aus einer Flächenrechnung ein Modell mit Rand."]]}
],{cover:110});
