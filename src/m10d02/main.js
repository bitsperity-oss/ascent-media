import { sequence } from "../../shared/math/stage/sequence.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { divisionBoard,polyLine } from "../../shared/math/view/division.js";
import { notation,tint,pow,parens } from "../../shared/math/view/notation.js";
import { group,label,line,dot,box } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve } from "../../shared/math/view/plot.js";

const f=schoolPolynomial("x³-5x+4"),first=f.divide(2),second=f.divide(1);
function numbers({ctx,p,m}){
  for(let i=0;i<17;i++){
    const u=m.range(3+i*.21,5+i*.21),x=52+(i%5)*59+Math.floor(i/5)*10;
    dot(ctx,54+40.8*i+(x-54-40.8*i)*u,87+u*(56*Math.floor(i/5)-33),15,i<15?p.other:p.mark);
  }
  group(ctx,{opacity:m.range(8,12)},()=>{
    notation(ctx,p,[17,"=",5,"·",tint(3,p.other),"+",tint(2,p.mark)],529,165,{size:35,width:316});
  });
  group(ctx,{opacity:m.range(15,18)},()=>{
    line(ctx,[[59,278],[701,278]],p.grid,2);
    notation(ctx,p,["f(x)","=",parens("x − a"),"·",tint("Q(x)",p.other),"+",tint("r",p.mark)],380,338,{size:40});
  });
}
function introduce({ctx,p,m}){
  label(ctx,"f(x) =",89,63,{color:p.ink,size:30});
  notation(ctx,p,polyLine(f.coefficients),408,63,{size:46});
  const u=m.range(7,11);
  const items=[[pow("x",3)],[0,pow("x",2)],["−5x"],["+ 4"]];
  for(const [i,t] of items.entries()){
    if(i===1&&!u)continue;
    const x=127+i*166;
    group(ctx,{opacity:i===1?u:1},()=>{
      box(ctx,x-69,145,138,84,p.soft,12);
      notation(ctx,p,i===1?["+",...t]:t,x,187,{size:40,ink:i===1?p.mark:p.ink,width:118});
    });
  }
  group(ctx,{opacity:m.range(16,19)},()=>notation(ctx,p,["Teiler",parens("x − 2")],380,319,{size:42}));
}
function board(D,times){
  return ({ctx,p,m})=>{
    const stage=times.findLastIndex(t=>t<=m.t);
    const t=times[stage];
    divisionBoard(ctx,p,D,{stage,progress:stage===0?1:m.range(t,t+1.6)});
  };
}
function identity({ctx,p,m}){
  const u=m.range(6,9),v=m.range(14,17);
  notation(ctx,p,["f(x)","=",parens("x − 2"),parens(polyLine(first.quotient)),"+",tint(2,p.mark)],380,62,{size:36,width:675});
  group(ctx,{opacity:u},()=>notation(ctx,p,["f(2)","=",tint(parens("2 − 2"),p.other),"· Q(2) +",tint(2,p.mark)],380,191,{size:41,width:680}));
  group(ctx,{opacity:v},()=>notation(ctx,p,["f(2)","=",tint("0",p.other),"+",tint("2",p.mark),"=","2"],380,316,{size:45}));
}
function proof({ctx,p,m}){
  const lines=[
    ["f(x)","=",parens("x − a"),"· Q(x) +",tint("r",p.mark)],
    ["f(a)","=",tint(parens("a − a"),p.other),"· Q(a) +",tint("r",p.mark)],
    ["f(a)","=",tint("r",p.mark)],
    ["f(a) = 0","⇔",parens("x − a"),"teilt f(x)"]
  ];
  for(const [i,e] of lines.entries())group(ctx,{opacity:m.stagger(i,8,0,1.8)},()=>{
    notation(ctx,p,e,380,54+96*i,{size:39,width:686});
  });
}
function compare({ctx,p,m}){
  const g=plane([-.25,2.5],[-2,7],[66,67,349,252]);
  coordinateWindow(ctx,p,g,{size:23,dy:2});
  curve(ctx,g,f.value,p.ink,{width:4.7});
  for(const [i,D] of [first,second].entries()){
    const x=D.a.number(),y=D.remainder.number(),color=i?p.other:p.mark;
    group(ctx,{opacity:m.stagger(i,7,0,1)},()=>{
      line(ctx,[g.point(x,0),g.point(x,y),g.point(0,y)],color,2.8,[6,6]);
      dot(ctx,...g.point(x,y),8,p.glow,color,3);
      label(ctx,"f("+x+") = "+y,588,64+83*i,{size:34,color});
    });
  }
  group(ctx,{opacity:m.range(13,16)},()=>{
    notation(ctx,p,["f(x) ="],583,233,{size:33});
    notation(ctx,p,[parens("x − 1"),parens(polyLine(second.quotient))],584,304,{size:29,width:306,ink:p.other});
  });
}
sequence([
 {paper:"linen",paint:numbers,lines:[
   [0,"Siebzehn Kiesel. Packe immer fünf in eine Reihe. Wie viele vollständige Reihen entstehen?"],
   [8,"Drei Reihen und ein Rest von zwei. Die Probe multipliziert die Gruppengröße mit der Anzahl und addiert den Rest."],
   [16,"Für Polynome behalten wir genau diese Form. Der Teiler ist heute x minus a. Der Quotient heißt Q, der Rest r."]
 ]},
 {paper:"meadow",paint:introduce,lines:[
   [25,"Ein Polynom ist eine endliche Summe von Potenzen mit ganzen, nichtnegativen Exponenten und festen Koeffizienten. Unser höchster Exponent mit Koeffizient ungleich null ist drei."],
   [35,"In der Mitte fehlt der quadratische Term. Wir schreiben null mal x² dazu. So bekommt jede Potenz eine eigene Spalte."],
   [43,"Teile durch x − 2. Zu Beginn des nächsten Schritts betrachten wir jeweils nur die höchste noch vorhandene Potenz."]
 ]},
 {paper:"linen",paint:board(first,[0,4,12,21,30,39,48,57,65,74]),lines:[
   [51,"Die Spalten bleiben fest. Die blauen Beiträge bilden zusammen den Quotienten."],
   [56,"x³ durch x gibt x². Der erste Beitrag steht links und oben in der Ergebniszeile."],
   [64,"Multipliziere x² mit dem ganzen Teiler. Unter den beiden ersten Spalten steht x³ − 2x²."],
   [73,"Ziehe die ganze Klammer ab. Aus null x² minus minus zwei x² werden plus zwei x². Der kubische Term fällt weg."],
   [82,"Der neue höchste Term ist 2x². Durch x geteilt ergibt er 2x."],
   [91,"Zurückmultiplizieren liefert 2x² − 4x. Nur Terme mit derselben Potenz von x stehen untereinander."],
   [100,"Ziehe ab. Die Quadrate verschwinden. Aus −5x minus −4x wird −x. Die Vier bleibt stehen."],
   [109,"−x durch x ergibt −1. Damit ist der letzte Beitrag des Quotienten gefunden."],
   [117,"Multipliziere auch ihn mit x − 2. Das ergibt −x + 2. Das zweite Minus macht das konstante Glied positiv."],
   [126,"Ziehe ab. Es bleibt die Zwei. Sie hat kleineren Grad als der lineare Teiler. Hier endet die Polynomdivision."]
 ]},
 {paper:"dusk",paint:identity,lines:[
   [136,"Multipliziere zurück und addiere den Rest. Das ergibt das ursprüngliche Polynom für jedes x. Diese Gleichheit enthält keine Division mehr."],
   [144,"Deshalb dürfen wir sogar x = 2 einsetzen. In einem Bruch mit Nenner x − 2 wäre das ausgeschlossen."],
   [152,"Der Klammerfaktor wird null. Der ganze Produktteil verschwindet. f(2) ist genau der Rest zwei."],
   [160,"Prüfe es unabhängig durch Einsetzen in den ursprünglichen Term. Acht minus zehn plus vier ergibt zwei.","f(2) = 2³ − 5 · 2 + 4 = 2"]
 ]},
 {paper:"tide",paint:proof,lines:[
   [168,"Das funktioniert für jedes Polynom. Jeder Schritt entfernt den höchsten noch vorhandenen Term. Da der Grad sinkt, bleibt zuletzt eine Konstante oder null."],
   [177,"Setze wieder die Zahl ein, die den Teiler null macht. Bei x − a ist das a."],
   [185,"Es folgt f(a) = r. Wir können den Rest also vorhersagen, noch bevor wir die erste Spalte berechnen."],
   [193,"Bei Rest null ist f ein Produkt mit Faktor x − a. Umgekehrt verschwindet jedes solche Produkt bei x = a. Eine Nullstelle und dieser Linearfaktor bedingen einander."]
 ]},
 {paper:"linen",paint:board(second,[0,4,5,7,9,10,12,14,15,17]),lines:[
   [204,"Teste stattdessen x − 1. Die Vorhersage ist f(1) = 1 − 5 + 4 = 0."],
   [211,"Verfolge dieselben Schritte mit dem neuen Teiler. Nach x² kommt x. Danach bleibt −4x + 4."],
   [219,"Der letzte Beitrag −4 trifft −4x + 4 genau. Der Rest ist null. Wir haben einen Faktor gewonnen."]
 ]},
 {paper:"meadow",paint:compare,lines:[
   [227,"Die Höhe des Graphen bei zwei gibt den Rest zur Teilung durch x − 2 an. Sie liegt über der Achse."],
   [235,"Bei eins trifft der Graph die Achse. Entsprechend bleibt bei der Teilung durch x − 1 kein Rest."],
   [243,"Den quadratischen Faktor kannst du nun getrennt nach weiteren Nullstellen untersuchen. So senkt eine einzige gefundene Nullstelle den Grad der nächsten Aufgabe."]
 ]}
],{cover:132});
