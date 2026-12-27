import { sequence } from "../../shared/math/stage/sequence.js";
import { geodesic } from "../../shared/math/models/geodesic.js";
import { pyramid } from "../../shared/math/models/pyramids.js";
import { facets } from "../../shared/math/view/geodesic.js";
import { fit,paintPanels } from "../../shared/math/view/panels.js";
import { dot,label,line,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { notation,pow,frac,sub,tint } from "../../shared/math/view/notation.js";

const nets=[0,1,2,3,4].map(t=>geodesic(t));
function split({ctx,p,m}){
  const gap=.56*(m.range(5,11)-m.range(18,23));
  const yaw=m.reduced?-.71:-.85+.031*m.t;
  facets(ctx,p,nets[0],{center:[364,198],scale:165/(1+gap),yaw,pitch:.42,gap});
}
function detail({ctx,p,index}){
  const f=nets[0].faces[7];
  const body=pyramid(f.vertices,[0,0,0]);
  const c=fit(body.panels,{x:40,y:39,w:323,h:313,yaw:.43,pitch:-.39});
  paintPanels(ctx,c,body.panels,(face,d)=>({fill:face.name==="base"?"#77b6aa":"#f2bd6d",glaze:"rgba(64,39,26,"+(.29*(1-Math.abs(d)))+")"}));
  const M=c.project(body.tip),F=c.project(f.normal.map(x=>x*f.h)),P=c.project(f.vertices[2]);
  line(ctx,[M,P],p.ink,3.8);
  line(ctx,[M,F],p.mark,4.2,[7,5]);
  dot(ctx,...M,7,p.glow,p.ink,2.4);dot(ctx,...F,5,p.mark);
  label(ctx,"r",(M[0]+P[0])/2-19,(M[1]+P[1])/2,{size:31,color:p.ink});
  label(ctx,"h",(M[0]+F[0])/2-9,(M[1]+F[1])/2-24,{size:30,color:p.mark});
  label(ctx,"eine Pyramide",560,60,{size:27,color:p.ink});
  notation(ctx,p,["V","=",frac(["G","·",tint("h",p.mark)],3)],559,164,{size:47});
  if(index>0)notation(ctx,p,["h","<","r"],563,290,{size:44,ink:p.mark});
}
function measure({ctx,p,m,data}){
  const g=nets[data];
  const yaw=m.reduced?-.62:-.69+m.t*.017;
  facets(ctx,p,g,{center:[194,201],scale:155,yaw,pitch:.44});
  label(ctx,g.faces.length+" Dreiecke",562,64,{size:32,color:p.ink});
  label(ctx,"kleinste Höhe",562,141,{size:25,color:p.other});
  label(ctx,"≈ "+decimal(g.min,4)+" r",562,187,{size:34,color:p.ink,face:"Fraunces"});
  label(ctx,"Fläche bei r = 1",562,262,{size:25,color:p.other});
  label(ctx,"≈ "+decimal(g.area,4),562,308,{size:34,color:p.ink,face:"Fraunces"});
}
function limits({ctx,p,m,index}){
  notation(ctx,p,[3,sub("V","n"),"=","Σ",sub("G","i"),sub("h","i")],380,57,{size:41});
  group(ctx,{opacity:m.range(4,6)},()=>notation(ctx,p,[sub("h","min"),sub("A","n"),"≤","3",sub("V","n"),"≤","r",sub("A","n")],380,154,{size:41}));
  group(ctx,{opacity:m.range(11,14)},()=>notation(ctx,p,[frac(["3",sub("V","n")],"r"),"≤",sub("A","n"),"≤",frac(["3",sub("V","n")],sub("h","min"))],380,264,{size:43,ink:p.mark,height:91}));
  if(index>=2)label(ctx,"beide Grenzen → 3V/r",380,363,{size:27,color:p.ink});
}
function solve({ctx,p,index,m}){
  const g=nets[4];
  facets(ctx,p,g,{scale:148,yaw:m.reduced?-.79:-.8+.015*m.t});
  notation(ctx,p,["A","=",frac("3V","r")],560,70,{size:40});
  if(index>=1)notation(ctx,p,["A","=",frac([3,"·",frac(4,3),"π",pow("r",3)],"r")],560,197,{size:37,height:125});
  if(index>=2)notation(ctx,p,["A","=","4π",pow("r",2)],560,327,{size:47,ink:p.mark});
}
sequence([
 {paint:split,paper:"linen",lines:[
  [0,"Was verbindet die Oberfläche einer Kugel mit ihrem Volumen? Beginne mit einem Oktaeder. Seine sechs Ecken liegen auf der Kugel."],
  [8,"Verbinde jedes der acht Dreiecke mit dem Mittelpunkt. Das sind acht Pyramiden. Wir ziehen sie auseinander."],
  [16,"Zusammengeschoben füllen sie das ganze Vielflach. Die Dreiecke außen sind die Grundflächen der Pyramiden."]]},
 {paint:detail,paper:"clay",lines:[
  [24,"Betrachte eine Pyramide. Ihre Spitze ist der Kugelmittelpunkt. Der Weg zu einer Ecke des Dreiecks hat die Länge r."],
  [32,"Die senkrechte Höhe zur Fläche ist kürzer. Wer hier schon h durch r ersetzt, überschätzt das Volumen.","V = Gh/3"]]},
 {paint:measure,paper:"tide",lines:[
  [41,"Wir zerlegen jedes Dreieck in vier und schieben die neuen Kantenmitten vom Zentrum aus auf die Kugel. Die neuen Seiten bleiben eben.",null,1],
  [50,"Wiederhole das an jeder Fläche gleichmäßig. Die neuen Pyramiden können verschiedene Höhen haben. Wir beobachten die kleinste.",null,2],
  [59,"Bei dieser regelmäßigen Verfeinerung bleiben die Dreiecke gut geformt. Sie werden klein, ohne zu langen, schmalen Nadeln zu werden.",null,3],
  [68,"Die kleinste Höhe nähert sich r. Zwischen der inneren Kugel mit diesem kleinsten Radius und der äußeren Kugel liegt unser Vielflach.",null,4],
  [77,"Sein Volumen nähert sich daher dem Kugelvolumen. Wie erhalten wir daraus die Fläche? Die Messzahlen allein reichen nicht.",null,4]]},
 {paint:limits,paper:"meadow",lines:[
  [86,"Auf Stufe n nennen wir das Volumen Vₙ, die gesamte Außenfläche Aₙ. Das Summenzeichen bedeutet, dass wir für alle Dreiecke Fläche mal Höhe addieren."],
  [96,"Setze für jede Höhe die kleinste Höhe ein. Das ergibt eine untere Grenze für 3Vₙ. Der Radius gibt eine obere Grenze."],
  [106,"Teile die Ungleichungen durch die positiven Höhen. Die Fläche liegt zwischen zwei Werten, die beide gegen drei mal Kugelvolumen durch Radius gehen."]]},
 {paint:solve,paper:"linen",lines:[
  [117,"Den Flächengrenzwert dieser regelmäßigen Netze nennen wir Kugeloberfläche A. Im Grenzwert gilt genau A = 3V/r.","V = Ar/3"],
  [126,"Setze das Kugelvolumen ein. Die Drei kürzt sich heraus, und von den drei Radiusfaktoren bleiben zwei.","V = 4πr³/3"],
  [134,"Die Kugel hat also viermal so viel Fläche wie eine Kreisscheibe mit demselben Radius.","A = 4πr²"],
  [142,"Das ist ein Vergleich der Flächeninhalte. Vier Papierkreise würden sich nicht faltenfrei auf die Kugel legen."]]}
],{cover:62});
