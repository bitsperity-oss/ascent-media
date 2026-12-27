import { sequence } from "../../shared/math/stage/sequence.js";
import { scoreProcedure,scoreCoverage } from "../../shared/math/models/wilson.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { plane } from "../../shared/math/models/plane.js";
import { unitBins } from "../../shared/math/models/histogram.js";
import { inversionBand } from "../../shared/math/view/inversion-band.js";
import { histScale,histogram } from "../../shared/math/view/histogram.js";
import { bowlNote } from "../../shared/math/scenes/bowl-note.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { decimal,numberLine } from "../../shared/math/view/plot.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { frac,root,tint,pow } from "../../shared/math/view/notation.js";

const missing=[3,8,19,21,24,27,34,41,43,47,51,55,67,72,78,80,81,84,93,97];
const bits=Array.from({length:100},(_,i)=>Number(!missing.includes(i))),k=bits.reduce((a,b)=>a+b);
const bench=bowlNote(bits),P=scoreProcedure(100),interval=P.interval(k);
const g=plane([0,1],[0,1],[67,52,312,263]),band=inversionBand(g,P.predict,P.estimate);
const axes={dx:.2,dy:.2,size:21,xTitle:"Keimchance p",yTitle:"Anteil h"};
const view=histScale(100,{first:55,last:100,max:.11,view:[85,62,605,197]});
const examples=[.8,.75].map(p=>{
  const law=binomialLaw(100,p);
  return {p,law,bins:unitBins(law.groups.map(g=>g.mass)),test:scoreCoverage(law)};
});
const variance=frac("p(1 − p)","n"),se=root(variance);
function first({ctx,m}){
  bench(ctx,{title:"Versuch am Hang",growth:i=>m.stagger(i,.042,.3,1.3),detail:m.t>=8?"h = 0,8":"p = ?"});
}
function moments({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["X ∼ B(n, p)","   ·   ","H =",frac("X","n")]],
    [8,["E(H) =",frac("np","n"),"= p"]],
    [15,["Var(H) =",frac("np(1 − p)",pow("n",2)),"=",variance]],
    [23,["SD(H) =",se]]],{size:37});
}
function condition({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["Z =",frac("H − p",se)]],
    [9,["P(−1,96 ≤ Z ≤ 1,96) ≈ 0,95"]],
    [18,["|H − p| ≤ 1,96 ·",se]],
    [27,["p ± 1,96 ·",tint(se,p.other)]]],{size:37});
}
const pairText=v=>decimal(v.lo)+" bis "+decimal(v.hi);
function slice({ctx,p,m},invert=false){
  const at=m.t<12?.5:.8,X=P.predict(at);
  const x=invert ? .8 : at;
  const vertical=invert?1-m.range(0,4):m.range(4,6);
  const horizontal=invert?m.range(4,8):0;
  band.paint(ctx,p,{parameter:x,observed:.8,vertical,horizontal,progress:invert?1:m.range(0,4),
    point:invert?1-m.range(0,4):m.range(21,23),axes});
  const main=invert?p.other:p.mark,sub=invert?interval:X;
  label(ctx,invert?"Waagerecht":"Senkrecht",568,58,{size:35,color:main,face:"Fraunces"});
  label(ctx,invert?"h = 0,8":"p = "+decimal(x),568,129,{size:35,color:p.ink});
  group(ctx,{opacity:invert?horizontal:vertical},()=>{
    label(ctx,invert?"Passende Werte für p":"Bereich für h",568,201,{size:25,color:main});
    label(ctx,(invert?"≈ ":"")+pairText(sub),568,253,{size:27,color:p.ink,max:331,weight:600});
    label(ctx,invert?"Wilson-Intervall":"SD(H) = "+decimal(X.se),568,327,{size:28,color:main});
  });
}
function quadratic({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["|h − p| ≤ 1,96 ·",se]],
    [7,[pow("(h − p)",2),"≤",pow("1,96",2),"·",variance]],
    [14,[pow("(0,8 − p)",2),"− 0,038416 p(1 − p) ≤ 0"]],
    [23,["I ≈ [",tint("0,7112",p.other)," | ",tint("0,8666",p.other),"]"]]],{size:37});
}
function contrast({ctx,p,m}){
  label(ctx,"Beobachtet   ·   h = 0,8",380,41,{size:33,color:p.ink,face:"Fraunces"});
  const x=numberLine(ctx,.65,.95,68,302,618,p,{step:.05,size:23});
  line(ctx,[[x(.8),81],[x(.8),301]],p.ink,2.1,[7,6]);
  const edge=(q,y,ink)=>{
    line(ctx,[[x(q.lo),y],[x(q.hi),y]],ink,8);
    for(const v of [q.lo,q.hi])dot(ctx,x(v),y,8,ink,p.paper,2.3);
    dot(ctx,x((q.lo+q.hi)/2),y,11,p.paper,ink,4.1);
  };
  edge(interval,134,p.other);
  box(ctx,170,75,420,39,p.paper,11);
  label(ctx,"Wilson    ·    Mitte ≈ "+decimal(interval.center),380,94,{size:27,color:p.other,weight:600});
  group(ctx,{opacity:m.range(7,9)},()=>{
    const wrong=P.predict(.8);
    edge(wrong,239,p.mark);
    box(ctx,130,178,500,40,p.paper,10);
    label(ctx,"p durch h ersetzt    ·    Mitte 0,8",380,198,{size:26,color:p.mark});
  });
  label(ctx,"Kandidaten für p",380,370,{size:24,color:p.ink});
}
function coverage({ctx,p,m},i){
  const {p:chance,bins,test}=examples[i];
  const shown=m.range(4,7);
  histogram(ctx,p,view,bins,{dx:5,step:.025,xTitle:"",yTitle:"P(X = k)    ·    k Keimlinge",phase:b=>m.stagger(Math.abs(b.i-100*chance),.07,0,1.2),
    focus:b=>shown&&test.accepts(b.i),size:21});
  label(ctx,"p = "+decimal(chance)+"   ·   n = 100",695,33,{size:26,color:p.ink,align:"right"});
  group(ctx,{opacity:shown},()=>{
    label(ctx,test.lo+" ≤ X ≤ "+test.hi,380,328,{size:28,color:p.mark,weight:600});
    group(ctx,{opacity:m.range(9,11)},()=>label(ctx,"Überdeckung ≈ "+decimal(100*test.mass.number(),2)+" %",380,373,{size:28,color:p.ink}));
  });
}
function outline({ctx,p,m}){
  const data=[["p = 0,8","p = 0,75"],examples.map(d=>d.test.lo+" bis "+d.test.hi),
    examples.map(d=>"≈ "+decimal(100*d.test.mass.number(),2)+" %")];
  const names=["Modell","Keimlinge","Trefferquote"];
  label(ctx,"Gleiches Verfahren   ·   n = 100",380,44,{size:33,color:p.ink,face:"Fraunces"});
  for(const [i,row] of data.entries()){
    const y=123+91*i;
    line(ctx,[[46,y+42],[719,y+42]],p.grid,2);
    label(ctx,names[i],50,y,{size:26,align:"left",color:p.ink});
    for(const [j,v] of row.entries())label(ctx,v,388+215*j,y,{size:29,color:i===2?p.mark:p.other,weight:600,max:194});
  }
}
sequence([
  {paint:first,paper:"night",lines:[
    [0,"Hundert Samen kommen in eine Schale. Wir zählen achtzig Keimlinge. Jede Position im Versuch steht für einen Samen."],
    [8,"Der beobachtete Anteil h ist 0,8. Wie groß könnte die unbekannte Keimchance p sein? Wir suchen einen Bereich für p."],
    [17,"Wir nehmen unabhängige Versuche mit derselben Chance p an. Das ist eine zu prüfende Modellannahme. Ein gemeinsamer Pilzbefall könnte die Ergebnisse koppeln."]
  ]},
  {paint:moments,paper:"meadow",lines:[
    [28,"Die Trefferzahl X ist dann binomialverteilt. Wir schreiben H für den zufälligen Anteil vor dem Versuch, h für den beobachteten Wert."],
    [36,"Die erwartete Trefferzahl ist n mal p. Teile durch n. Der Anteil hat den Erwartungswert p."],
    [43,"Die Varianz von X ist n mal p mal eins minus p. Da wir X durch n teilen, teilen wir die Varianz durch n Quadrat."],
    [51,"Die Wurzel ergibt die Streuung des Anteils. Das p, das wir suchen, bestimmt also auch die Breite der Verteilung."]
  ]},
  {paint:condition,paper:"linen",lines:[
    [59,"Betrachte zuerst ein festes p zwischen null und eins. Ziehe p vom zufälligen Anteil ab und teile durch seine Standardabweichung."],
    [68,"Sind sowohl die erwartete Trefferzahl np als auch die erwartete Zahl der Fehlschläge n mal eins minus p groß genug, verwenden wir die Normalnäherung."],
    [77,"Dann liegen ungefähr 95 Prozent zwischen den beiden Grenzen. Multiplizieren mit der Streuung liefert eine Bedingung für den Abstand von H und p."],
    [86,"Zu jedem p erhalten wir einen Prognosebereich für den Anteil. Bei wenigen erwarteten Treffern oder Fehlschlägen kann die Näherung ungenau sein."]
  ]},
  {paint:f=>slice(f),paper:"tide",lines:[
    [96,"Das Band entsteht wie beim Wärmesensor. Noch kennen wir im Modell die Chance p. Wir lesen von der waagerechten Achse aus senkrecht ab."],
    [103,"Bei p gleich 0,5 ist die Streuung am größten. Die mittlere Zahl der Keimlinge beträgt fünfzig."],
    [109,"Für p gleich 0,8 ist der Standardfehler nur 0,04. Das Band reicht hier von 0,7216 bis 0,8784."],
    [118,"Der beobachtete Anteil 0,8 liegt darin. Das Diagramm zeigt die zusammenhängende Hülle. Bei hundert Samen sind nur Hundertstelschritte möglich."]
  ]},
  {paint:f=>slice(f,true),paper:"night",lines:[
    [128,"Jetzt nehmen wir die Beobachtung als Ausgangspunkt. Alle Kandidaten für p sollen denselben Anteil h gleich 0,8 erklären."],
    [136,"Schneide dazu das Band waagerecht. Sammle genau die Werte für p, deren Prognosebereich 0,8 enthält."],
    [145,"Dieser Abschnitt liefert das Wilson-Intervall. Links und rechts von 0,8 ist seine Länge verschieden. Die Streuung hängt vom jeweiligen p ab."]
  ]},
  {paint:quadratic,paper:"linen",lines:[
    [155,"Wie erhalten wir die Grenzen ohne Ablesen? Halte h fest. Die rechte Seite hängt weiter vom unbekannten p ab."],
    [162,"Quadriere beide Seiten. Sie sind für alle p zwischen null und eins einschließlich der Ränder nichtnegativ. Die Bedingungen sind also gleichwertig."],
    [169,"Setze 0,8 und hundert ein. Bringe alles auf eine Seite. Die quadratische Ungleichung beschreibt den waagerechten Schnitt."],
    [178,"Zwischen den beiden Nullstellen liegen die passenden Parameter, die Grenzen eingeschlossen. Die Zahlen hier sind auf vier Nachkommastellen gerundet."]
  ]},
  {paint:contrast,paper:"meadow",lines:[
    [187,"Der Kreis markiert die Mitte des Wilson-Intervalls. Sie liegt ein Stück links vom beobachteten Anteil."],
    [194,"Wer schon in der Wurzel p durch 0,8 ersetzt, erhält ein anderes Intervall. Das wäre keine Umkehrung desselben Bandes."]
  ]},
  {paint:f=>coverage(f,0),paper:"linen",lines:[
    [203,"Wie oft enthält das Wilson-Intervall den wahren Wert? Setze p gleich 0,8 und untersuche alle möglichen Anzahlen. Gezeigt ist der Ausschnitt ab 55 Keimlingen."],
    [210,"Genau bei 73 bis 87 Keimlingen liegt 0,8 im jeweiligen Intervall. Addiere im Binomialmodell die Wahrscheinlichkeiten dieser ganzen Zahlen."],
    [216,"Die Summe beträgt rund 94,05 Prozent. Wir haben die Überdeckung exakt berechnet und erst für die Anzeige gerundet."]
  ]},
  {paint:f=>coverage(f,1),paper:"tide",lines:[
    [224,"Bei p gleich 0,75 zählen 67 bis 83 Keimlinge als Treffer des Verfahrens. Die Wahrscheinlichkeiten der Säulen ändern sich mit dem Modell."],
    [234,"Die Summe ergibt rund 95,13 Prozent."]
  ]},
  {paint:outline,paper:"linen",lines:[
    [239,"95 Prozent ist hier ein Zielwert. Welche Überdeckung das Verfahren tatsächlich erreicht, hängt bei diesen diskreten Daten von n und p ab."]
  ]}
],{cover:12});
