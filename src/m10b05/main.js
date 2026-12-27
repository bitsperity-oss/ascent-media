import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { swatches } from "../../shared/math/view/swatches.js";
import { exponential } from "../../shared/math/models/exp.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,crosshair } from "../../shared/math/view/chart.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { notation,parens,frac,sub,pow } from "../../shared/math/view/notation.js";
import { equivalences } from "../../shared/math/view/equivalences.js";

const table=forestTable(),f=exponential(1,.8),half=f.inverse(.5);
function cloth(ctx,p,t,normal){
  table(ctx);
  box(ctx,0,0,760,400,"#16111bba");
  swatches(ctx,p,[{initial:100,value:100*f.value(t),ink:"#ac293c"},
    {initial:60,value:60*f.value(t),ink:"#18578b"}],{normal,top:136,gap:132});
  label(ctx,"Tag "+decimal(t,3),380,37,{color:p.mark,size:39,face:"Fraunces"});
  label(ctx,normal===1?"Anteil am jeweiligen Startwert":"Die Kerbe markiert jeweils die Hälfte.",380,357,{size:27,color:p.ink});
}
function fading({ctx,p,m}){
  const t=m.at(track([0,0],[7,0],[11,1,linear],[16,1],[21,2,linear],[34,2],[38,3],[44,3],[48,4]));
  cloth(ctx,p,t,m.range(25,30));
}
const A=sub("A",0),q=pow("0,8","t"),log=(q,u)=>[sub("log",q),parens(u)],ln=t=>["ln",parens(t)];
function cancel({ctx,p,m}){
  equivalences(ctx,p,m,["A",parens("t"),"=",frac(A,2)],[
    [0,"⇔","Modell für die Menge einsetzen",[A,"·",q,"=",frac(A,2)]],
    [11,"⇔","durch die Startmenge teilen",[q,"=","0,5"]],
    [21,"⇔","gesuchten Exponenten benennen",["t","=",log("0,8","0,5")]]
  ],{domain:"A(t) = A₀ · 0,8ᵗ     ·     A₀ > 0     ·     t in Tagen"});
}
function base({ctx,p,m}){
  const r=m.range(4,8);
  const a=m.range(13,17);
  notation(ctx,p,[log("q","u"),"=","r"],380,65,{size:46});
  group(ctx,{opacity:r},()=>{
    notation(ctx,p,[pow("q","r"),"=","u"],380,166,{size:52,ink:p.mark});
  });
  group(ctx,{opacity:a},()=>{
    line(ctx,[[77,230],[683,230]],p.grid,2);
    notation(ctx,p,[ln("u"),"=",log("e","u")],380,279,{size:37});
    label(ctx,"e ≈ 2,71828",380,358,{size:34,color:p.other});
  });
}
function change({ctx,p,m}){
  equivalences(ctx,p,m,[pow("q","r"),"=","u"],[
    [0,"⇔","auf beiden Seiten ln anwenden",[ln(pow("q","r")),"=",ln("u")]],
    [9,"⇔","Potenzregel",["r","·",ln("q"),"=",ln("u")]],
    [19,"⇔","ln(q) ≠ 0, denn q ≠ 1",["r","=",frac(ln("u"),ln("q"))]],
    [29,"⇔","r wieder als Logarithmus schreiben",[log("q","u"),"=",frac(ln("u"),ln("q"))]]
  ],{domain:"q > 0     ·     q ≠ 1     ·     u > 0     ·     r = log_q(u)"});
}
function evaluate({ctx,p,m}){
  const rows=[["t","=",frac(ln("0,5"),ln("0,8"))],["t","≈",frac("−0,69315","−0,22314")],["t","≈","3,1063"]];
  for(const [i,y] of [81,220,337].entries()){
    group(ctx,{opacity:m.stagger(i,9,0,2)},()=>notation(ctx,p,rows[i],380,y,{size:46,height:112,ink:i===2?p.mark:p.ink}));
  }
}
function graph({ctx,p,m}){
  const g=plane([0,7],[0,105],[78,60,633,267]);
  chart(ctx,p,g,{yTitle:"Rest in %",xTitle:"Tage",dy:25});
  const t=m.at(track([0,0],[5,half,linear],[10,half],[16,2*half,linear]));
  expGraph(ctx,p,g,exponential(100,.8),{to:t});
  crosshair(ctx,p,g,t,100*f.value(t));
  label(ctx,"≈ "+decimal(t,2)+" Tage",548,99,{size:31,color:p.ink});
}
sequence([
 {paper:"night",paint:fading,lines:[
   [0,"Zwei Bänder tragen 100 und 60 Milligramm Farbstoff. Die Länge der farbigen Fläche zeigt die Menge. Die Kerbe markiert jeweils die Hälfte."],
   [8,"An jedem Tag zerfallen im Modell zwanzig Prozent der noch vorhandenen Menge. Der Tagesfaktor ist 0,8."],
   [16,"Am zweiten Tag verschwinden beim roten Band nur noch 16 Milligramm. Beim blauen sind es 9,6. Der Prozentsatz ist derselbe."],
   [24,"Strecken wir die untere Skala. Jeder Streifen ist jetzt ein ganzer Anfangsvorrat. Beide zeigen 64 Prozent Rest."],
   [34,"Nach drei Tagen liegen beide noch knapp über der Hälfte.","0,8³ = 0,512"],
   [43,"Am vierten Tag sind es nur noch 40,96 Prozent. Wann genau wurde die Marke erreicht?"]
 ]},
 {paper:"linen",paint:cancel,lines:[
   [51,"Wir nehmen exponentiellen Zerfall auch zwischen den Messungen an. Die Halbwertszeit ist die Dauer bis zur Hälfte einer beliebigen positiven Ausgangsmenge."],
   [62,"Teile die Gleichung durch den Startwert A₀. Er ist positiv. Was übrig bleibt, enthält nur noch den Tagesfaktor und die Zeit."],
   [72,"Gesucht ist der Exponent, mit dem 0,8 genau 0,5 ergibt. Das ist der Logarithmus von 0,5 zur Basis 0,8."],
   [80,"Auf vielen Rechnern gibt es nur Tasten für feste Basen. Wie können wir mit einer solchen Taste jede erlaubte Basis erreichen?"]
 ]},
 {paper:"tide",paint:base,lines:[
   [88,"Nenne die gesuchte Zahl r. Dann ist r genau der Exponent, mit dem die Basis q zum Ziel u führt."],
   [96,"Das funktioniert für jedes positive u, sofern q positiv und verschieden von eins ist."],
   [103,"Wir wählen eine feste Basis e, ungefähr 2,71828. Ihr Logarithmus heißt natürlicher Logarithmus, kurz ln. Warum e besonders ist, untersuchen wir später."]
 ]},
 {paper:"meadow",paint:change,lines:[
   [114,"Auf beiden Seiten stehen positive Zahlen. Wende auf beide den natürlichen Logarithmus an. Als umkehrbare Funktion erhält er die Gleichwertigkeit."],
   [123,"Mit der Potenzregel kommt der Exponent nach vorn. Jetzt ist die Unbekannte ein Faktor."],
   [133,"Nur die Eins hat den Logarithmus null. Da q ungleich eins ist, dürfen wir durch ln(q) teilen."],
   [143,"Der Zielwert gehört in den Zähler, die Basis in den Nenner. Das ist der Basiswechsel."],
   [150,"Die gleiche Herleitung gelingt auch mit der Zehnerbasis. Verwende dann oben und unten den Zehnerlogarithmus."]
 ]},
 {paper:"dusk",paint:evaluate,lines:[
   [159,"Für unser Band setzen wir 0,5 als Ziel und 0,8 als Basis ein."],
   [168,"Beide Logarithmen sind negativ. Beide Argumente liegen zwischen null und eins, die Basis e ist größer als eins."],
   [177,"Der Quotient ist positiv. Rechnen wir mit ungerundeten Zwischenwerten, erhalten wir rund 3,1063 Tage."]
 ]},
 {paper:"linen",paint:graph,lines:[
   [185,"Der Graph passiert die Hälfte kurz nach Tag drei. Auf dem ersten Band sind dann 50 Milligramm übrig, auf dem zweiten 30."],
   [195,"Nach einer weiteren Halbwertszeit liegt der Rest bei einem Viertel. Jede gleich lange Zeitspanne hat denselben Faktor.","0,8^(2t) = (0,8ᵗ)² = 0,25"]
 ]},
 {paper:"night",paint:({ctx,p})=>cloth(ctx,p,half,0),lines:[
   [204,"Zurück zu den Milligramm. Zwei Mengen, zwei verschiedene Verluste. Und doch erreichen beide Streifen ihre Kerbe im selben Augenblick."]
 ]}
],{cover:20});
