import { sequence } from "../../shared/math/stage/sequence.js";
import { crossedStrips } from "../../shared/math/scenes/completion.js";
import { arraySquare } from "../../shared/math/scenes/square.js";
import { box,line,label,arrow,group,dot } from "../../shared/math/view/draw.js";
import { derivation,proofLines } from "../../shared/math/view/reason.js";
import { notation,pow,parens,frac } from "../../shared/math/view/notation.js";
import { plane } from "../../shared/math/models/plane.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { track } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";

const write=(ctx,p,t,x,y,size=35,ink=p.ink)=>label(ctx,t,x,y,{size,color:ink,face:"Fraunces"});
function recollect({ctx,p,m,index}){
  arraySquare(ctx,p,5,3,{x:87,y:66,unit:34,grid:1,values:["25","15","15","9"]});
  write(ctx,p,"8² = 64",546,98,42);
  group(ctx,{opacity:m.range(4,8)},()=>write(ctx,p,"25 + 15 + 15 + 9",548,181,31));
  group(ctx,{opacity:m.range(11,14)},()=>{
    box(ctx,422,238,253,79,p.glow,13);
    write(ctx,p,index<2?"5 + 3 = 8":"8 − 3 = 5",548,278,34);
  });
}
function cut({ctx,p,m,index}){
  crossedStrips(ctx,p,{first:m.range(5,9),second:m.range(14,18),corner:m.range(31,35),remaining:m.range(23,26),
    sideText:"8",restText:"5",cornerText:"9",result:index>=3?"5² = 25":""});
  for(const [i,t] of ["64","− 3 · 8","− 3 · 8","+ 3 · 3"].entries()){
    group(ctx,{opacity:m.stagger(i,i===3?10:7,0,2)},()=>{
      write(ctx,p,t,552,57+i*69,35,[p.ink,p.other,p.mark,p.ink][i]);
    });
  }
  group(ctx,{opacity:m.range(22,24)},()=>{
    line(ctx,[[449,300],[658,300]],p.ink,2);
    write(ctx,p,index<4?"16":"25",552,344,39,p.mark);
  });
}
function steps({ctx,p,m,index}){
  crossedStrips(ctx,p,{first:1,second:1,corner:m.range(11,15),cornerText:"3²",result:"(x − 3)²"});
  const lines=["x²","− 3x − 3x","+ 9","= (x − 3)²"];
  for(const [i,t] of lines.entries())group(ctx,{opacity:i===0?1:m.stagger(i-1,8,2,2)},()=>{
    write(ctx,p,t,552,65+79*i,36,i===2?p.mark:p.ink);
  });
}
function transform({ctx,p,m}){
  derivation(ctx,p,m,[
   [0,[["start","x² − 6x"]],"Ausgangspunkt"],
   [7,[["start","x² − 6x"],["add","+ 9","mark"],["sub","− 9","other"]],"Zusammen null"],
   [15,[["term","(x² − 6x + 9)","mark"],["sub","− 9","other"]],"Drei Terme ergeben das Quadrat"],
   [24,[["square","(x − 3)²","mark"],["sub","− 9","other"]],"Die Korrektur bleibt stehen"]
  ],{y:187,size:48});
}
function check({ctx,p,m}){
  proofLines(ctx,p,m,[[0,"(x − 3)² − 9","Probe"],[6,"x² − 6x + 9 − 9","ausmultiplizieren"],
   [12,"x² − 6x","zusammenfassen"],[18,"x = 1","auch hier"],[23,"1 − 6 = 4 − 9 = −5","beide Formen"]],{top:52,gap:70});
}
const g=plane([-2,8],[-11,10],[58,42,416,304]);
function graph({ctx,p,m}){
  coordinateWindow(ctx,p,g,{dy:3,size:19});
  parabola(ctx,p,g,vertexForm(1,3,0),{dash:[7,7],ink:p.other,width:3});
  const k=Number(m.at(track([0,0],[6,0],[15,-9])).toFixed(2));
  const f=vertexForm(1,3,k);
  parabola(ctx,p,g,f,{vertex:true,axis:true});
  write(ctx,p,"(x − 3)²",619,93,34,p.other);
  write(ctx,p,k?"− "+decimal(-k,2):"+ 0",619,159,38,p.mark);
  group(ctx,{opacity:m.range(12,16)},()=>{
    arrow(ctx,g.point(3,0),g.point(3,-8.4),p.other,3.8,14);
    write(ctx,p,"S (3 | −9)",619,259,34);
  });
  group(ctx,{opacity:m.range(20,25)},()=>{
    const d=3*m.range(20,33);
    if(d>.15)line(ctx,[g.point(3-d,d*d-9),g.point(3+d,d*d-9)],p.ink,2.4,[6,7]);
    for(const j of [1,-1])dot(ctx,...g.point(3+j*d,d*d-9),7,p.glow,p.ink,2);
  });
}
function rule({ctx,p,m}){
  const half=frac("b",2);
  notation(ctx,p,[pow("x",2),"+","bx"],380,65,{size:52});
  group(ctx,{opacity:m.range(4,7)},()=>{
    notation(ctx,p,["=",pow(parens(["x","+",half]),2),"−",pow(parens(half),2)],380,192,{size:50,ink:p.mark});
  });
  group(ctx,{opacity:m.range(13,17)},()=>{
    notation(ctx,p,["b = −6",",","b/2 = −3"],380,325,{size:39,ink:p.other});
  });
}
sequence([
 {paper:"meadow",paint:recollect,lines:[
   [0,"Kennst du das Quadrat aus vier Teilen? Die beiden Streifen verbinden die großen und kleinen Quadrate. Hier sind die Seiten fünf und drei Einheiten lang."],
   [9,"Fünfundzwanzig, zweimal fünfzehn und neun. Zusammen sind das vierundsechzig Flächeneinheiten."],
   [17,"Diesmal beginnen wir beim großen Quadrat und wollen das Quadrat mit Seitenlänge fünf zurückgewinnen. Wie viel müssen wir abziehen?"]
 ]},
 {paper:"linen",paint:cut,lines:[
   [25,"Das ganze Quadrat hat Seitenlänge acht. Von oben markieren wir einen Streifen der Breite drei."],
   [33,"Er hat eine Fläche von drei mal acht, also vierundzwanzig. Rechts markieren wir einen ebenso großen Streifen."],
   [41,"Würden wir beide Flächen vollständig abziehen, blieben rechnerisch nur sechzehn übrig.","64 − 24 − 24 = 16"],
   [49,"Das passt nicht zum sichtbaren Rest von fünf mal fünf. Wo stecken die neun fehlenden Einheiten? Verfolge beide Schraffuren."],
   [57,"Die Ecke oben rechts wurde doppelt abgezogen. Einmal muss sie im Abzug bleiben. Einmal geben wir sie in der Rechnung zurück.","64 − 24 − 24 + 9 = 25"],
   [65,"Wir verändern damit keinen Stein im Bild. Wir korrigieren unsere Abrechnung der Flächen."]
 ]},
 {paper:"tide",paint:steps,lines:[
   [72,"Jetzt ist die ganze Seite x Einheiten lang. Für das Bild nehmen wir x größer als drei. Beide Streifen haben zusammen den Rechenwert sechs mal x."],
   [81,"Die Überschneidung hat nach wie vor die Seitenlänge drei. Ihre Fläche ist immer neun, unabhängig von x."],
   [90,"Das übrige Quadrat hat die Seitenlänge x minus drei. Wir können seine Fläche auf zwei Arten aufschreiben.","x² − 6x + 9 = (x − 3)²"]
 ]},
 {paper:"linen",paint:transform,lines:[
   [99,"Unsere eigentliche Aufgabe ist, den Term x Quadrat minus sechs x umzuschreiben. Dort steht noch keine Neun."],
   [106,"Wir ergänzen die fehlende Ecke und ziehen ihren Wert sofort wieder ab. Das ist insgesamt eine Addition von null."],
   [114,"Die ersten drei Terme passen zur zweiten binomischen Formel. Die minus neun bleibt außerhalb der Klammer."],
   [123,"Jetzt können wir das Quadrat direkt erkennen. Das Verfahren heißt quadratische Ergänzung.","x² − 6x = (x − 3)² − 9"]
 ]},
 {paper:"meadow",paint:check,lines:[
   [132,"Ein Flächenbild mit einer negativen Seitenlänge wäre sinnlos. Gilt die Gleichung trotzdem auch für x kleiner als drei?"],
   [140,"Multipliziere die Klammer aus. Die Neunen heben sich auf. Diese Rechnung ist für alle reellen x gültig."],
   [149,"Setze zur Probe eins ein. Beide Terme ergeben minus fünf. Wir vergleichen hier Zahlenwerte, keine Flächen."]
 ]},
 {paper:"linen",paint:graph,lines:[
   [161,"Gehe vom Graphen von x Quadrat aus drei Einheiten nach rechts. Beim Wert drei wird der Klammerausdruck null.","y = (x − 3)²"],
   [169,"Die Korrektur minus neun verschiebt die ganze Parabel senkrecht nach unten. Die Symmetrieachse bleibt bei drei."],
   [178,"Ein Quadrat kann nicht negativ werden. Deshalb ist minus neun der kleinstmögliche Wert. Wir erreichen ihn genau am Scheitel.","S (3 | −9)"],
   [187,"Gleicher Abstand zur Achse bedeutet gleiche Höhe. Bei Abstand drei erreichen wir die Null. Links bei null und rechts bei sechs.","(x − 3)² = 9"]
 ]},
 {paper:"tide",paint:rule,lines:[
   [196,"Warum ausgerechnet die Drei? Der Koeffizient vor x verteilt sich auf zwei gleich breite Streifen. Darum halbieren wir ihn."],
   [205,"Allgemein setzt du die Hälfte von b in die Klammer und ziehst das Quadrat dieser Hälfte wieder ab. Das gilt bei Leitkoeffizient eins."],
   [215,"Bei uns ist b gleich minus sechs. Die Hälfte ist minus drei, ihr Quadrat neun. So verbindet die kleine Ecke das Flächenbild mit dem tiefsten Punkt."]
 ]}
],{cover:54});
