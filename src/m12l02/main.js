import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { primitive } from "../../shared/math/models/primitive.js";
import { extremes } from "../../shared/math/models/sign-chart.js";
import { stripEdges,strips } from "../../shared/math/models/strips.js";
import { pondBench,pierGauge } from "../../shared/math/scenes/pond-bench.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";
import { sampleBars } from "../../shared/math/view/sample-bars.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { signedRegion } from "../../shared/math/view/accumulation.js";
import { notation,tint,pow,frac,parens } from "../../shared/math/view/notation.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { line,group,dot,box,label } from "../../shared/math/view/draw.js";
import { table } from "../../shared/math/view/table.js";

const model=quadraticStock([6,2,-.5],0,4),q=model.rate.value;
const g=plane([0,4],[-2,2],[302,66,409,264]),bench=pondBench();
const travel=track([0,0],[4,0],[10,1,linear],[16,2,linear],[20,2],[30,4,linear]);
const reading=(m,f)=>m.reduced?Math.floor(f(m.t)*2)/2:f(m.t);
function sensor({ctx,p,m}){
  const t=reading(m,travel);
  bench(ctx,p,m.reduced?0:m.t);
  pierGauge(ctx,104,model.at(t).value,{capacity:10,h:258,y:344,marks:[0,2,4,6,8,10]});
  box(ctx,232,8,522,384,p.paper,24);
  chart(ctx,p,g,{xTitle:"t in min",yTitle:"q in l/min"});
  line(ctx,[g.point(0,0),g.point(4,0)],p.ink,2.4);
  curve(ctx,g,q,p.other,{end:t,width:5});
  const tip=g.point(t,q(t));
  line(ctx,[g.point(t,0),tip],p.mark,3,[4,5]);
  dot(ctx,...tip,9,p.glow,p.ink,3);
  label(ctx,"q = "+decimal(q(t),2),703,44,{align:"right",size:25,color:p.mark});
}

const wide=plane([0,4],[-2,2],[78,60,604,220]);
function slices({ctx,p,m,index,beat}){
  const n=index<3?4:index===3?8:index===4?32:64,dx=4/n;
  const s=strips(q,stripEdges(0,4,dx));
  const pick=index<2?0:index===2?(beat.t<3.5?1:2):-1;
  const phase=c=>n===4?m.stagger(c.i,1.35,0,1.7):beat.stagger(c.i,4/n,.3,1.1);
  chart(ctx,p,wide,{yTitle:"Nettozufluss in l/min",xTitle:"Minuten",size:21});
  line(ctx,[wide.point(0,0),wide.point(4,0)],p.ink,2.7);
  if(index<5)sampleBars(ctx,p,wide,s.cells,{active:pick,mark:n<16,values:n===4,phase});
  else signedRegion(ctx,p,wide,q,0,4,{zeros:[2],opacity:.48});
  curve(ctx,wide,q,p.ink,{width:3.2});
  const txt=pick>=0?decimal(s.cells[pick].height)+" l/min   ·   1 min   =   "+decimal(s.cells[pick].amount)+" l":
    index===5?"2 l − 2 l = 0 l":n+" Streifen   ·   je "+decimal(dx,3)+" min";
  label(ctx,txt,380,359,{size:31,face:"Fraunces",color:p.ink});
}
function readOff({ctx,p,m}){
  const ant=t=>["2"+t,"−",frac(pow(t,2),2)];
  const lines=[
    ["V(t)","=",tint("V(0)",p.mark),"+",integral(0,"t","q(s)","s",p.other)],
    ["V(t)","=",tint(6,p.mark),"+",integral(0,"t",parens("2 − s"),"s",p.other)],
    ["V(t)","=",tint(6,p.mark),"+",evaluateAt(0,"t",ant("s"),p.other)],
    ["V(t)","=",tint(6,p.mark),"+",...ant("t")]];
  for(const [i,t] of [0,11,21,32].entries()){
    group(ctx,{opacity:t?m.range(t,t+2):1},()=>{
      if(i)line(ctx,[[59,100*i],[701,100*i]],p.grid,1.9);
      integralLine(ctx,p,lines[i],380,50+100*i,{size:41,width:684,height:89});
    });
  }
}
const pair=stockPanels(model,{stockRange:[0,10],rateRange:[-2,2],view:[78,49,595,291]});
const clock=track([0,0],[11,2,linear],[17,2],[28,4,linear]);
function link({ctx,p,m}){
  const t=reading(m,clock);
  const k=m.range(31,36),s=pair.paint(ctx,p,t,{marks:[0,4],full:false,tangent:1-k});
  if(k)group(ctx,{opacity:k},()=>{
    curve(ctx,pair.upper,x=>model.stock.value(x)-3,p.mark,{dash:[10,5],width:4});
    for(const z of [0,2,4])line(ctx,[pair.upper.point(z,model.stock.value(z)-3),pair.upper.point(z,model.stock.value(z))],p.ink,1.9,[2,6]);
    label(ctx,"Start bei 3 l",369,148,{color:p.mark,size:21});
  });
  label(ctx,"+"+decimal(s.gain,2)+" l   −   "+decimal(s.loss,2)+" l",380,382,{color:p.ink,size:24});
}

const turned=extremes(model.stock,[2],0,4);
const flatRate=schoolPolynomial("3(x-1)^2"),flat=primitive(flatRate,1);
const flatCases=extremes(flat,[1],0,2);
const draining=quadraticStock([6,-1,.5],0,4),other=extremes(draining.stock,[1],0,4);
const tip=track([0,0],[8,1,linear],[14,1],[23,2,linear]);
function check({ctx,p,m,data,index}){
  const {entries,highest}=data||turned;
  const last=data===other;
  const window=plane([0,4],[4,10],[85,54,596,166]);
  const stock=last?draining.stock:model.stock;
  chart(ctx,p,window,{dx:1,dy:2,yTitle:"Bestand in Litern",size:21});
  curve(ctx,window,stock.value,p.other,{width:5});
  const visible=i=>last?m.stagger(i,3,1,2):i===1?1:m.stagger(i/2,4,6,2);
  const peak=index>=2;
  for(const [i,node] of entries.entries()){
    const win=highest.includes(node)&&peak,point=window.point(node.x.number(),node.y.number());
    group(ctx,{opacity:visible(i)},()=>dot(ctx,...point,win?12:7,win?p.glow:p.paper,p.ink,3));
  }
  table(ctx,p,[["Zeit in min",...entries.map(c=>c.x.number())],["V in l",...entries.map(c=>c.y.number())]],{
    y:264,h:60,key:191,size:28,show:i=>visible(i),active:peak?entries.indexOf(highest[0]):-1});
}
function still({ctx,p,m}){
  const t=reading(m,tip),w=plane([0,2],[0,3],[74,71,614,239]),y=flat.value(t);
  chart(ctx,p,w,{dx:.5,dy:1,xTitle:"Minuten",size:22});
  label(ctx,"q in l/min",143,32,{color:p.other,size:26});
  label(ctx,"V in l",603,32,{color:p.mark,size:26});
  curve(ctx,w,flatRate.value,p.other,{dash:[11,6],width:4.7});
  curve(ctx,w,flat.value,p.mark,{end:t,width:4.7});
  slopeLine(ctx,p,w,[t,y],flatRate.value(t),{ink:p.ink,width:2.6});
  dot(ctx,...w.point(t,y),9,p.glow,p.ink,3);
  dot(ctx,...w.point(t,flatRate.value(t)),7,p.paper,p.other,3);
  if(m.t>=12)for(const e of flatCases.entries)dot(ctx,...w.point(e.x.number(),e.y.number()),5,p.glow,p.mark,2);
  notation(ctx,p,["q(t)","=","3",pow(parens("t − 1"),2)],230,367,{size:31});
}
sequence([
  {paint:sensor,paper:"linen",lines:[
    [0,"Im Glas stehen sechs Liter. Wir beginnen beim zweiten Versuch am Wehr. Das Glas ist groß genug, kein Tropfen läuft über."],
    [7,"Der Sensor misst Zufluss minus Abfluss. Die Rate beginnt bei 2 l/min und sinkt jede Minute um 1 l/min.","q(t) = 2 − t   für 0 ≤ t ≤ 4"],
    [15,"Nach zwei Minuten steht hier null. Das Glas ist gut gefüllt. Die Null gehört zur momentanen Änderung."],
    [22,"Sobald der Sensor negative Werte meldet, fließt mehr hinaus als hinein. Wie lässt sich die Anzeige in Liter übersetzen?"]
  ]},
  {paint:slices,paper:"tide",lines:[
    [32,"Die erste Minute ist ein Streifen. Links ist die Rate zwei, rechts eins. In der Mitte lesen wir anderthalb Liter pro Minute ab."],
    [40,"Bei einer Geraden gleicht das überstehende Dreieck das fehlende exakt aus. Die Mittelpunkthöhe ist die mittlere Rate.","(2 + 1) / 2 = 1,5"],
    [48,"Die zweite Minute bringt einen halben Liter. In der dritten liegt das Rechteck unter der Achse. Sein Beitrag ist negativ."],
    [56,"Ein halbes Zeitstück pro Streifen halbiert die Breite. Die Höhe kommt nun aus der Mitte jeder neuen Teilstrecke."],
    [64,"Für gekrümmte Verläufe sind solche Rechtecke meist Näherungen. Bei stetiger Rate führt die Verfeinerung zum Integral."],
    [72,"Hier messen die beiden Dreiecke je zwei Liter. Vier Liter gingen insgesamt durch den Anschluss. Ihre Bilanz ist null."]
  ]},
  {paint:readOff,paper:"linen",lines:[
    [80,"Das Integral liefert die Änderung seit dem Start. Erst mit dem Anfangsbestand ergibt sie den Vorrat. s läuft durch die Messzeiten, t ist das Ziel."],
    [91,"Wir setzen die sechs Liter und die gemessene Gerade ein. Mit Minuten und Litern als festen Einheiten können wir die Zahlenwerte rechnen."],
    [101,"Eine Stammfunktion von 2 − s ist 2s − s²/2. Ableiten bringt beide Summanden zurück. Wir nehmen den Wert oben minus den Wert unten."],
    [112,"Bei null ergibt die Klammer null. Zur Kontrolle setzen wir t gleich null in den gesamten Term ein. Es bleiben sechs Liter.","V′(t) = 2 − t     und     V(0) = 6"]
  ]},
  {paint:link,paper:"meadow",lines:[
    [124,"Der Zeiger wandert erneut. Eine positive Höhe unten bedeutet eine steigende Tangente oben. Die Fläche wächst."],
    [133,"An der Nullstelle wird die Tangente waagerecht. Die positive Fläche hat bis dahin zwei Liter hinzugefügt."],
    [141,"Anschließend sinkt die Kurve. Bis Minute vier zählt das zweite Dreieck mit minus zwei Litern. Der Vorrat ist wieder sechs."],
    [154,"Mit drei Litern am Anfang läge die ganze Kurve um drei Liter tiefer. Der Sensor sähe genau denselben Verlauf."],
    [163,"Eine konstante Verschiebung verschwindet beim Ableiten. Für einen Alarm am oberen Rand brauchen wir daher auch eine verlässliche Startmessung."]
  ]},
  {paint:check,paper:"linen",lines:[
    [172,"Welcher Wert ist insgesamt der größte? Innen muss die Ableitung an einem Maximum null sein, sofern sie dort existiert."],
    [181,"Zum Vergleich gehören beide Randzeiten. Dort ist ein Maximum auch mit schräger Tangente möglich."],
    [190,"Die acht Liter übertreffen beide Randwerte. Hier reicht auch das Vorzeichenargument. Der Vorrat steigt bis zwei und fällt danach durchgehend."],
    [198,"Das funktioniert auf dem ganzen abgeschlossenen Intervall. Bei Knicken im Inneren müssten wir auch die Stellen ohne Ableitung untersuchen."]
  ]},
  {paint:still,paper:"clay",lines:[
    [207,"Ein Gegenversuch beginnt mit einem Liter. Die gestrichelte Rate ist jetzt ein Quadrat mal drei. Bei Minute eins erreicht sie null."],
    [215,"Die Tangente liegt waagerecht. Links und rechts ist die Rate aber positiv. Der Vorrat steigt auf beiden Seiten."],
    [223,"Die Nullstelle liefert also nur einen Kandidaten. Der Vorrat steigt von eins über zwei bis drei Liter. Erst ganz rechts erreicht er sein Maximum.","V(t) = 2 + (t − 1)³"]
  ]},
  {paint:f=>check({...f,data:other}),paper:"linen",lines:[
    [234,"Zurück zu sechs Litern am Anfang. Jetzt gilt q(t) = t − 1. Erst fließt Wasser hinaus, dann hinein. Die Nullstelle liegt wieder bei eins."],
    [244,"Aus der neuen Rate folgt V(t) = 6 − t + t²/2. Bei Minute eins sind nur noch fünfeinhalb Liter im Glas."],
    [253,"Der größte Vorrat liegt am rechten Rand. Zehn Liter bei Minute vier. Wer nur nach Nullstellen sucht, findet ausgerechnet den Tiefstand."],
    [263,"Für die Vorhersage zählen also Startwert, Vorzeichen und Zeitfenster. Was geschieht, wenn der Sensor jede Minute ein wenig zu viel meldet?"]
  ]}
],{cover:10});
