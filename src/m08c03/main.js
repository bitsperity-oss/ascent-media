import { sequence } from "../../shared/math/stage/sequence.js";
import { dial } from "../../shared/math/view/dial.js";
import { beaker } from "../../shared/math/view/amount.js";
import { group,box,line,label,dot } from "../../shared/math/view/draw.js";
import { chart,series,crosshair } from "../../shared/math/view/chart.js";
import { table } from "../../shared/math/view/table.js";
import { plane } from "../../shared/math/models/plane.js";
import { lineChart } from "../../shared/math/models/line-chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { morph,arrange } from "../../shared/math/view/algebra.js";
const pump=lineChart([[0,18],[6,0]]);
const minutes=[0,1,2,3,4,5,6];
const data=minutes.map(t=>[t,pump.at(t)]);
const clock=track([0,0],[9,0],[15,1,linear],[21,2,linear],[27,3,linear],[33,4,linear],[39,5,linear],[45,6,linear]);
const tableData=[["t in min",...minutes],["V in l",...minutes.map(pump.at)]];
function run({ctx,p,m}){
  const t=m.at(clock),v=pump.at(t);
  beaker(ctx,p,{x:219,y:197,w:237,capacity:18,unit:8,volume:v,markers:[0,6,12,18],size:21});
  line(ctx,[[337,187],[398,187],[398,209]],p.ink,15);
  line(ctx,[[337,187],[398,187],[398,209]],"#cd8c56",9);
  dot(ctx,369,187,17,p.glow,p.ink,2.1);
  group(ctx,{x:369,y:187,angle:t*2*Math.PI},()=>{
    line(ctx,[[-10,0],[10,0]],p.ink,4);
    line(ctx,[[0,-10],[0,10]],p.ink,4);
  });
  if(t>0&&t<6)line(ctx,[[398,216],[398,239]],p.other,6);
  dial(ctx,p,578,109,77,t/6,{ticks:6,readout:decimal(t,1)+" min"});
  table(ctx,p,tableData,{y:248,h:64,active:Math.floor(t),key:138,size:27,show:(i,j)=>j===0||i<=t?1:0});
}
const walk=track([0,0],[4,0],[26,6,linear],[36,6],[43,2.5]);
function graph({ctx,p,m}){
  const g=plane([0,6],[0,18],[87,65,608,243]);
  const t=m.at(walk);
  chart(ctx,p,g,{dx:1,dy:3,xTitle:"Zeit in min",yTitle:"Volumen in l",size:24});
  const first=data.slice(0,Math.floor(t)+1);
  const k=m.range(30,36);
  series(ctx,p,g,pump.until(k*6),{marks:k===1?data:first,r:7});
  if(k===1){
    crosshair(ctx,p,g,t,pump.at(t));
    group(ctx,{opacity:m.range(42,45)},()=>{
      box(ctx,421,66,247,62,p.soft,9);
      label(ctx,"(2,5 | 10,5)",545,97,{color:p.ink,size:32});
    });
  }
}
function rule({ctx,p,m}){
  const parts=[["start","18",p.other],["minus","−"],["rate","3",p.mark],["times","·"],["time","t"]];
  const layout=arr=>arrange(ctx,arr.map(([id,text,color])=>({id,text,color})),380,175,{size:56,maxWidth:673});
  const complete=[["f","V(t)"],["equals","="],...parts];
  const a=layout([["rate","3",p.mark],["times","·"],["time","t"]]),b=layout(parts),c=layout(complete);
  const d=layout(complete.map(v=>v[0]==="time"?["time","2,5"]:v[0]==="f"?["f","V(2,5)"]:v));
  label(ctx,m.t<8?"Entnommen":"Im Becken",380,60,{size:31,color:p.ink});
  if(m.t<13)morph(ctx,a,b,m.range(6,11),p);
  else if(m.t<24)morph(ctx,b,c,m.range(14,18),p);
  else morph(ctx,c,d,m.range(25,30),p);
  group(ctx,{opacity:m.range(30,33)},()=>{
    label(ctx,"= 18 − 7,5 = 10,5",380,292,{size:41,color:p.ink,face:"Fraunces"});
    label(ctx,"Liter nach zweieinhalb Minuten",380,357,{size:27,color:p.ink});
  });
}
function together({ctx,p,m}){
  const g=plane([0,7],[0,18],[338,64,351,235]);
  const t=6*m.range(3,25,linear),v=pump.at(t);
  chart(ctx,p,g,{dx:1,dy:3,xTitle:"Zeit in min",yTitle:"Volumen in l",size:22});
  series(ctx,p,g,pump.until(t),{marks:[[0,18]],r:7});
  crosshair(ctx,p,g,t,v);
  beaker(ctx,p,{x:153,y:298,w:156,capacity:18,unit:13,volume:v,markers:[0,9,18],size:21});
  label(ctx,"V(t) = 18 − 3t",147,34,{color:p.ink,size:30,face:"Fraunces"});
  label(ctx,decimal(v,1)+" l",151,345,{color:p.other,size:34});
  if(t===6)dot(ctx,...g.point(6,0),8,p.mark,p.ink,2.7);
}
sequence([
 {paper:"tide",paint:run,lines:[
  [0,"Im Becken stehen zu Beginn 18 Liter. Eine Pumpe entnimmt gleichmäßig drei Liter je Minute. Wasser kommt keines nach."],
  [9,"Der Zeiger misst sechs Minuten pro Runde. Nach einer Minute sind drei Liter fort.","18 l − 3 l = 15 l"],
  [16,"Wir halten die vollen Minuten in einer Tabelle fest. Oben steht die verstrichene Zeit t, unten das Volumen V."],
  [24,"Die vierte Spalte mit Wertepaaren gehört schon zu Minute drei. Unsere erste Messstelle war der Zeitpunkt null."],
  [32,"Ein Schritt von einer Minute nach rechts bedeutet immer drei Liter weniger."],
  [41,"Nach sechs Minuten ist das Becken leer. Dann schaltet die Pumpe ab."],
  [50,"Jede Spalte verbindet eine Zeit mit genau einem Volumen. So sehen wir die Zuordnung auch ohne Becken."],
  [58,"Was müsste zwischen den vollen Minuten stehen? Die Tabelle lässt dort Lücken, der Vorgang selbst läuft gleichmäßig."]
 ]},
 {paper:"linen",paint:graph,lines:[
  [66,"Zeichne für jede Zeit den zugehörigen Vorrat ein. Waagerecht zählen wir Minuten, senkrecht Liter."],
  [74,"Ein Punkt steht für ein Wertepaar. Die Reihenfolge ist wichtig. Die Zeit kommt zuerst.","(1 | 15)"],
  [82,"Zu drei Minuten gehören neun Liter. Zu vier Minuten gehören sechs Liter."],
  [90,"Die Punkte reichen vom Anfang oben links bis zum leeren Becken auf der Zeitachse."],
  [97,"Wir dürfen sie geradlinig verbinden, weil die Pumpe in gleich langen Zeitabschnitten gleich viel entnimmt."],
  [105,"Bei zweieinhalb Minuten lesen wir zwischen den Tabellenwerten zwölf und neun ab."],
  [113,"Der Funktionswert ist hier zehneinhalb Liter. Ohne die Annahme gleichmäßiger Entnahme wäre der Zwischenwert offen."]
 ]},
 {paper:"meadow",paint:rule,lines:[
  [122,"Pro Minute verlassen drei Liter das Becken. In t Minuten sind das 3 mal t Liter."],
  [130,"Gesucht ist der Rest. Vom Anfangsvolumen ziehen wir die entnommene Menge ab."],
  [138,"V von t bedeutet das Volumen zum Zeitpunkt t. Die Klammer nennt die Eingabe.","V(t) = 18 − 3t"],
  [147,"Setzen wir für jedes t dieselbe Zahl ein. Wir wählen zweieinhalb Minuten."],
  [155,"Die Rechnung bestätigt den Punkt im Diagramm. Die Pumpe hat siebeneinhalb Liter entnommen, zehneinhalb bleiben."],
  [163,"Auch eine Zeit wie zweieinhalb Minuten ist erlaubt. Die Definitionsmenge enthält alle Zeiten von null bis sechs Minuten."]
 ]},
 {paper:"tide",paint:together,lines:[
  [172,"Wir sehen jetzt dasselbe Geschehen im Becken und im Graphen. Der markierte Punkt gehört zur aktuellen Zeit."],
  [180,"Jede erlaubte Eingabe t liefert einen Wert V(t). Die Menge aller erreichten Ausgaben heißt Wertemenge."],
  [188,"Im Verlauf kommen alle Volumina zwischen null und achtzehn Litern vor. Beide Grenzen werden erreicht.","0 ≤ t ≤ 6     und     0 ≤ V(t) ≤ 18"],
  [197,"Die Gerade endet hier bei Minute sechs. Die Rechnung mit sieben Minuten ergäbe minus drei Liter. Das wäre kein Vorrat im Becken."],
  [204,"Für eine längere Beobachtung brauchen wir eine weitere Regel. Ohne neuen Zufluss bleibt das leere Becken leer."]
 ]}
],{cover:29});
