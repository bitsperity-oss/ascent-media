import { sequence } from "../../shared/math/stage/sequence.js";
import { duckweed } from "../../shared/math/material/duckweed.js";
import { track } from "../../shared/math/core/motion.js";
import { filling,orbitOfRule } from "../../shared/math/models/iteration.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { complement } from "../../shared/math/view/complement.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { decimal } from "../../shared/math/view/plot.js";
import { group,label,line,dot,box } from "../../shared/math/view/draw.js";
import { notation,parens,frac,pow,tint } from "../../shared/math/view/notation.js";

const pond=duckweed(391),law=filling(100,.65,{logistic:true});
const levels=orbitOfRule(law.next,3,12);
const g=plane([0,100],[0,20],[71,57,604,265]);
const f=vertexForm(-law.r/law.K,law.K/2,law.gain(law.K/2));
function panorama({ctx,p,m}){
  const percent=Math.round(m.at(track([0,44],[10,0],[15,0],[21,100],[26,100],[32,20])));
  pond(ctx,percent/100,m.reduced?0:m.t);
  for(const [i,t] of ["grün","frei"].entries()){
    const x=18+534*i;
    box(ctx,x,13,192,50,"#0a3133ef",15);
    label(ctx,t+"   "+(i?100-percent:percent)+" %",x+96,38,{size:29,color:i?"#b5f6f7":"#dbee8d"});
  }
}
function model({ctx,p,m}){
  const i=m.t>=19?1:0;
  const B=i?80:20;
  group(ctx,{x:10,y:89,sx:.5},()=>pond(ctx,B/100,0));
  label(ctx,"K = 100 m²",202,51,{size:31,color:p.ink});
  label(ctx,B+" m² grün",202,337,{size:29,color:p.mark});
  notation(ctx,p,["B","·",parens(["1 −",frac("B","K")])],565,74,{size:36});
  group(ctx,{opacity:m.range(7,10)},()=>notation(ctx,p,[B,"·",decimal(1-B/100),"=",16],565,193,{size:34,ink:p.mark}));
  group(ctx,{opacity:m.range(26,29)},()=>notation(ctx,p,["0,65","·",16,"=","10,4"],565,303,{size:34,ink:p.other}));
}
function shapes({ctx,p,m}){
  const u=Number(m.at(track([0,.2],[9,.2],[18,.8],[23,.8],[31,.5])).toFixed(2));
  complement(ctx,p,u,{midpoint:m.t>=29});
  notation(ctx,p,["u","=",frac("B","K")],564,60,{size:35});
  notation(ctx,p,[decimal(u),"·",decimal(1-u)],565,163,{size:38,ink:p.mark});
  notation(ctx,p,["=",decimal(u*(1-u))],565,230,{size:39,ink:p.mark});
  group(ctx,{opacity:m.range(29,33)},()=>notation(ctx,p,[frac(1,2),"·",frac(1,2),"=",frac(1,4)],566,325,{size:32,ink:p.other}));
}
function square({ctx,p,m}){
  const a=frac(1,2),d=["u","−",a];
  const rows=[
    ["u",parens("1 − u"),"=","u","−",pow("u",2)],
    [pow(parens(d),2),"=",pow("u",2),"−","u","+",frac(1,4)],
    ["u","−",pow("u",2),"=",frac(1,4),"−",tint(pow(parens(d),2),p.mark)],
    ["u",parens("1 − u"),"≤",frac(1,4)]
  ];
  rows.forEach((v,i)=>group(ctx,{opacity:i?m.stagger(i,9,0,1.8):1},()=>{
    notation(ctx,p,v,380,51+99*i,{size:33,height:88,width:686});
  }));
}
function scale({ctx,p,m}){
  const rows=[
    ["ΔB","=","r","·","B",parens(["1 −",frac("B","K")])],
    ["=","rK","·",tint(["u",parens("1 − u")],p.mark)],
    ["≤",frac("rK",4)]
  ];
  rows.forEach((v,i)=>group(ctx,{opacity:i?m.stagger(i,7,0,1.35):1},()=>{
    notation(ctx,p,v,380,64+111*i,{size:40,width:654});
  }));
  group(ctx,{opacity:m.range(20,23)},()=>label(ctx,"Gleichheit genau bei B = K/2",380,365,{size:29,color:p.other}));
}
function plot({ctx,p,m}){
  const u=m.range(0,5);
  chart(ctx,p,g,{yTitle:"Zuwachs in m²",xTitle:"grüne Fläche vorher in m²",dx:20,dy:5,size:23});
  parabola(ctx,p,g,f,{left:0,right:100*u,width:4.7});
  if(m.t<6)return;
  const x=m.at(track([6,0],[13,50],[18,50],[24,100],[29,100],[35,50]));
  const y=law.gain(x);
  line(ctx,[g.point(x,0),g.point(x,y),g.point(0,y)],p.other,2.8,[7,6]);
  dot(ctx,...g.point(x,y),8,p.glow,p.ink,2.6);
  if(m.t>=23)group(ctx,{opacity:m.range(23,26)},()=>{
    for(const [i,b] of levels.slice(0,-1).entries()){
      dot(ctx,...g.point(b,law.gain(b)),i===6?8:5,i===6?p.glow:p.paper,p.other,2.8);
    }
  });
  const hot=m.t>=32;
  if(hot){
    const from=g.point(levels[6],law.gain(levels[6]));
    line(ctx,[from,[from[0]-46,130],[148,130]],p.other,2.7);
    label(ctx,"Tag 7",179,155,{color:p.other,size:26});
  }
  if(m.t>=12)label(ctx,"(50 | 16,25)",517,61,{size:26,color:p.mark});
}
sequence([
 {paper:"night",paint:panorama,lines:[
   [0,"Am Weiher geschah etwas Merkwürdiges. Das meiste neue Grün kam hinzu, als erst etwa die Hälfte der Oberfläche bedeckt war."],
   [9,"Stelle dir vor, es gäbe gar kein Grün. Dann wäre der ganze Teich frei. Aber von welchem Bestand sollte der Zuwachs ausgehen?"],
   [18,"Das andere Extrem. Überall Grün, kein freier Platz. Auch hier wächst die bedeckte Fläche nicht weiter."],
   [27,"Wir brauchen eine Regel, in der beide Bedingungen vorkommen. Unser Modell betrachtet einen Tag nach dem anderen."]
 ]},
 {paper:"tide",paint:model,lines:[
   [36,"B sei die grüne Fläche, K die gesamte Wasserfläche. B durch K gibt den grünen Anteil an. Eins minus dieser Anteil ist noch frei."],
   [46,"Multipliziere B mit dem freien Anteil. Bei zwanzig grünen Quadratmetern und achtzig Prozent freier Fläche ergibt das sechzehn Quadratmeter."],
   [55,"Vertausche die Rollen. Jetzt sind achtzig Quadratmeter grün und nur zwanzig Prozent frei. Wieder kommt sechzehn heraus."],
   [64,"Für jeden Tag nehmen wir in diesem Modell 65 Prozent des Produkts als Zuwachs. In beiden Fällen sind das 10,4 Quadratmeter."],
   [73,"Diese Wahl der Regel und des Faktors ist eine Modellannahme. Die gleiche Rechnung ließe sich mit anderen Messreihen überprüfen."]
 ]},
 {paper:"linen",paint:shapes,lines:[
   [82,"Setze u gleich dem grünen Anteil. Dann ist B gleich K mal u. Im Produkt bleiben neben der festen Gesamtfläche zwei Anteile übrig."],
   [91,"Im Einheitsquadrat ist die Breite u und die Höhe eins minus u. Bewege die Ecke auf der Diagonalen. Die farbige Fläche ist ihr Produkt."],
   [101,"Zwanzig und achtzig Prozent kann man tauschen. Dabei kippt das lange Rechteck in die andere Richtung. Die Fläche bleibt beim Tausch gleich."],
   [111,"In der Mitte entsteht ein Quadrat mit halber Seitenlänge. Seine Fläche ist ein Viertel. Kann irgendein Rechteck hier größer werden?"]
 ]},
 {paper:"meadow",paint:square,lines:[
   [120,"Multipliziere zuerst aus. Der negative quadratische Term erinnert an eine nach unten geöffnete Parabel."],
   [129,"Bilde zum Vergleich das Quadrat des Abstands von u zur Mitte. Beim Ausmultiplizieren entsteht ein Viertel."],
   [138,"Subtrahiere dieses ganze Quadrat von einem Viertel. Übrig bleibt genau unser Produkt."],
   [147,"Ein Quadrat ist nie negativ. Darum kann das Produkt höchstens ein Viertel sein. Nur genau bei u gleich ein Halb verschwindet das abgezogene Quadrat."]
 ]},
 {paper:"dusk",paint:scale,lines:[
   [157,"Delta B heißt hier die Änderung in einem Schritt. Der positive Faktor r bestimmt, wie viel vom Produkt hinzukommt."],
   [165,"Ersetze B durch K mal u. Gesamtfläche und r sind konstant. Das Produkt der beiden Anteile steuert den Verlauf."],
   [173,"Multipliziere die Schranke ein Viertel mit r und K. Weil beide positiv sind, bleibt die Richtung der Ungleichung erhalten."],
   [181,"Gleichheit gibt es bei genau halb bedeckter Fläche. Für hundert Quadratmeter und r gleich 0,65 wären das 16,25 neue Quadratmeter."]
 ]},
 {paper:"linen",paint:plot,lines:[
   [189,"Auf der waagerechten Achse steht die Fläche vor einem Schritt. Senkrecht lesen wir ab, wie viel in diesem Schritt hinzukommt."],
   [197,"Die Parabel steigt bis zur Mitte. Dann fällt der Zuwachs wieder. Der Bestand wächst trotzdem weiter, solange der Zuwachs positiv ist."],
   [206,"Die Nullstellen gehören zum völlig freien und zum ganz bedeckten Weiher. An beiden Enden bleibt der Stand gleich."],
   [215,"Die markierten Punkte sind die tatsächlichen Schritte aus unserem Film. Dabei muss kein einziger Tag genau bei der Hälfte beginnen."],
   [222,"Am siebten Tag ging es von rund 44 auf 60 Quadratmeter. Das war der größte beobachtete Sprung."]
 ]}
],{cover:202});
