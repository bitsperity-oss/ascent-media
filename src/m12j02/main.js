import { sequence } from "../../shared/math/stage/sequence.js";
import { sampleShares } from "../../shared/math/models/sample-shares.js";
import { sowingBowl } from "../../shared/math/material/sowing-bowl.js";
import { boards } from "../../shared/math/material/jetty.js";
import { bowlArray } from "../../shared/math/scenes/bowl-array.js";
import { shareStacks } from "../../shared/math/view/share-stacks.js";
import { sampleLaw } from "../../shared/math/view/sample-law.js";
import { binomialMass } from "../../shared/math/view/binomial-mass.js";
import { line,group,label,box } from "../../shared/math/view/draw.js";
import { notation,pow,frac,root } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { decimal } from "../../shared/math/view/plot.js";

const small=sampleShares(10,.6,100,{keep:true}),garden=bowlArray(small);
const pot=sowingBowl(10,572),bench=boards(760,400,{seed:572,planks:5});
const runs=[small,sampleShares(10,.6,1000),sampleShares(10,.6,10000)];
const compare=[25,100].map((n,i)=>sampleShares(n,.5,500,{seed:521+313*i}));
function example({ctx,p,m,index}){
  bench(ctx);
  box(ctx,0,0,760,400,"#542a1677");
  const row=small.rows[index<3?0:2];
  pot(ctx,188,194,163,row.bits,{growth:i=>m.stagger(i,.27,index===3?23:3,2.4)});
  box(ctx,384,44,340,312,"#16352dec",22,"#e0c386");
  label(ctx,"p = 0,6",554,108,{color:p.other,size:41});
  group(ctx,{opacity:index===3?m.range(27,28):m.range(9,12)},()=>notation(ctx,p,"X = "+row.k,554,190,{size:41}));
  group(ctx,{opacity:index===3?m.range(28,29):m.range(15,18)},()=>notation(ctx,p,["H =",frac(row.k,10),"=",decimal(row.value)],554,282,{size:36,width:301,ink:p.mark}));
}
function transport({ctx,p,m}){
  const fade=m.range(7,15);
  garden.paint(ctx,p,{start:r=>m.stagger(r.i,.039,0,.8),travel:r=>m.stagger(r.i,.091,9,3.8),
    fade,focus:m.t>=22?6:null,plot:{view:[68,74,624,248],counts:m.t>=22,axisSize:22}});
  if(m.t<10){
    for(const [x,text] of [[91,"10 Reihen"],[663,"je 10"]])group(ctx,{opacity:1-fade},()=>
      label(ctx,text,x,197,{color:"#fff5cd",size:28}));
  }
  group(ctx,{opacity:m.range(15,19)},()=>label(ctx,"Anteil H in einer Schale",380,29,{color:p.ink,size:27}));
}
function formula({ctx,p,m}){
  notation(ctx,p,"P(H = 0,6) = P(X = 6)",380,51,{size:36});
  binomialMass(ctx,p,{n:10,k:6,missing:4,hit:"0,6",miss:"0,4",y:166,size:42,show:[m.range(3,5),m.range(6,8),m.range(9,11)]});
  group(ctx,{opacity:m.range(14,17)},()=>notation(ctx,p,"= 0,250822656",380,345,{size:37,ink:p.mark}));
}
function distribution({ctx,p,m,index,beat}){
  const j=Math.min(index,2);
  sampleLaw(ctx,p,runs[j],{focus:6,reference:m.range(1,4),from:runs[j-1],t:j?beat.range(0,2):1});
}
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:39});
function spread({ctx,p,m}){
  for(const [i,d] of compare.entries()){
    const top=30+193*i;
    const plot=shareStacks(ctx,p,d,{view:[81,top+16,606,88],maxStack:80,
      guide:false,radius:5,progress:r=>m.stagger(r.i,.012,i*6,.45),showMean:true});
    const mean=plot.anchor(.5),u=plot.anchor(.5-d.modelSD),v=plot.anchor(.5+d.modelSD);
    group(ctx,{opacity:m.range(12,15)},()=>{
      line(ctx,[[u,top+5],[u,top-5],[v,top-5],[v,top+5]],p.mark,3.1);
      label(ctx,"σ = "+decimal(d.modelSD),638,top+19,{color:p.mark,size:24});
      line(ctx,[[mean,top-10],[mean,top+1]],p.mark,2.9);
    });
    label(ctx,"n = "+d.n,131,top+19,{color:p.ink,size:25});
  }
}
function last({ctx,p,m}){
  const k=m.range(2,7);
  for(const [i,row] of [small.rows[0],small.rows[2]].entries()){
    pot(ctx,197+i*366,163,126,row.bits,{growth:()=>k});
    label(ctx,"H = "+decimal(row.value),197+i*366,326,{size:37,color:p.ink});
  }
  label(ctx,"p = 0,6",380,381,{size:27,color:p.mark});
}
sequence([
  {paint:example,paper:"dusk",lines:[
    [0,"Zehn Samen im ersten kleinen Garten. In unserem Modell hat jeder unabhängig von allen anderen eine Chance von 60 Prozent zu keimen. Wir prüfen immer am selben Stichtag."],
    [8,"X zählt die Keimlinge in einer Schale. Das Ergebnis kennen wir erst nach dem Versuch. Bei dieser Schale sind es sechs.","X = 6"],
    [16,"Teile die Zahl X durch die feste Samenzahl n. So entsteht der Anteil H. Die erste Schale trifft die Keimchance genau.","H = X/n"],
    [24,"Dies ist die dritte Schale unserer Simulation. Sie liefert sieben Keimlinge. Das Modell hat sich nicht geändert. Der beobachtete Anteil schon.","p = 0,6   und   H = 0,7"]
  ]},
  {paint:transport,paper:"tide",lines:[
    [32,"Wir wiederholen die Aussaat unabhängig. Zehn Reihen mit je zehn Schalen. In jeder liegen wieder zehn Samen.","100 Schalen mit insgesamt 1 000 Samen"],
    [40,"Jede Schale hinterlässt genau einen Punkt. Seine Position auf der waagerechten Achse ist der Anteil der gekeimten Samen in dieser Schale."],
    [48,"Die Punkte können nur auf elf Plätzen landen. Ein zusätzlicher Keimling bedeutet zehn Prozentpunkte mehr. Zwischen 60 und 70 Prozent liegt kein weiterer möglicher Anteil."],
    [56,"Die Zahlen über den Stapeln zählen Schalen. 25 von hundert Schalen haben genau 60 Prozent Keimlinge. Zwei verschiedene Brüche im selben Bild.","6/10 je Schale   und   25/100 aller Schalen"],
    [64,"Unser Diagramm zeigt beobachtete Häufigkeiten. Die Stichprobenverteilung beschreibt dagegen, mit welchen Wahrscheinlichkeiten H diese Werte im Modell annimmt."]
  ]},
  {paint:formula,paper:"linen",lines:[
    [72,"Wie wahrscheinlich ist ein Anteil von genau 60 Prozent? Dazu müssen sechs von zehn Plätzen grün sein. Es gibt 210 Möglichkeiten, sechs Plätze auszuwählen."],
    [80,"Jedes dieser Muster enthält sechs Treffer mit Chance 0,6 und vier Fehlschläge mit Chance 0,4. Wegen der Unabhängigkeit dürfen wir multiplizieren."],
    [88,"Im Modell sind es rund 25,08 Prozent. Der Anteil 25 von hundert aus der Simulation liegt zufällig schon sehr nah daran.","P(H = 0,6) ≈ 25,08 %"]
  ]},
  {paint:distribution,paper:"meadow",lines:[
    [96,"Auf der Achse steht wieder die Keimzahl k. Die Höhe jedes Balkens ist der beobachtete Anteil der Schalen mit k Keimlingen. Die Kreise markieren die Modellwerte."],
    [104,"Jetzt sind es tausend Schalen. Beim Wert sechs treffen wir 227 von tausend. Das sind 22,7 Prozent. Die Abweichung ist zunächst sogar größer geworden."],
    [112,"Bei zehntausend Schalen stehen wir bei 24,87 Prozent. Der Nenner des Anteils H in jeder einzelnen Schale ist immer noch zehn.","2 487 / 10 000 = 0,2487"],
    [120,"Für jede feste Keimzahl nähert sich die relative Häufigkeit bei unabhängigen Wiederholungen mit hoher Wahrscheinlichkeit dem Modellwert. Sie muss ihm nicht bei jedem Schritt näher kommen."]
  ]},
  {paint:rows([[0,"X ∼ B(n, p)","n Samen je Schale"],[7,["H =",frac("X","n")],"Anteil"],[15,["E(H) =",frac("E(X)","n"),"=",frac("np","n"),"= p"]]]),paper:"clay",lines:[
    [129,"Was bleibt über alle möglichen Schalen hinweg gleich? X ist binomialverteilt, weil wir n unabhängige Versuche mit gleicher Chance p zählen."],
    [137,"Der Erwartungswert der Zahl X ist n mal p. Beim Übergang zum Anteil teilen wir jeden möglichen Wert durch dieselbe feste Zahl n."],
    [145,"Deshalb teilen wir auch den Erwartungswert durch n. Er ist für H genau p. Das macht H zu einem erwartungstreuen Schätzer in diesem Modell.","E(H) = p"],
    [153,"Erwartungstreu heißt, dass die Schätzung im Modell im Mittel richtig liegt. Eine einzelne Schale darf weit danebenliegen. Wie weit streut sie typischerweise?"]
  ]},
  {paint:rows([[0,"Var(X) = np(1 − p)"],[7,["H − p =",frac("X − np","n")]],
    [15,["Var(H) =",frac("np(1 − p)",pow("n",2)),"=",frac("p(1 − p)","n")]],
    [23,["σ(H) =",root(frac("p(1 − p)","n"))]]]),paper:"linen",lines:[
    [161,"Für die Trefferzahl X kennen wir die Varianz. Jeder einzelne Versuch trägt p mal eins minus p bei. Bei unabhängigen Versuchen addieren sich die Varianzen."],
    [169,"Die Abweichung des Anteils von seinem Zentrum ist die Abweichung der Keimzahl geteilt durch n."],
    [177,"Die Varianz mittelt die quadrierten Abweichungen. Beim Quadrieren landet deshalb n zum Quadrat im Nenner. Ein Faktor n kürzt sich."],
    [185,"Ziehe die Wurzel. Die Standardabweichung des Anteils hängt bei gleichem p vom Kehrwert der Wurzel aus n ab. Wer die Streuung halbieren will, braucht viermal so viele Samen je Schale."]
  ]},
  {paint:spread,paper:"night",lines:[
    [194,"Zwei neue Versuchsreihen mit p gleich ein halb. In beiden sammeln wir 500 Schalen. Oben sind es 25 Samen pro Schale. Die Mitte liegt bei 50 Prozent."],
    [202,"Unten sind es hundert Samen je Schale. Die Punkte liegen auf einem feineren Raster, weil jeder zusätzliche Keimling nur noch einen Prozentpunkt ausmacht."],
    [210,"Die Klammern zeigen jeweils eine Modellstandardabweichung nach beiden Seiten. Bei 25 Samen sind es zehn Prozentpunkte, bei hundert nur fünf.","√(0,25/25) = 0,10   und   √(0,25/100) = 0,05"],
    [218,"Lies hier die Breite auf derselben waagerechten Skala. Die Höhen einzelner Stapel hängen zusätzlich davon ab, auf wie viele mögliche Plätze sich die Schalen verteilen."],
    [226,"Mehr Schalen zeigen die Verteilung genauer. Mehr Samen in jeder Schale ändern die Verteilung selbst. Halte beim Vergleichen jeweils die andere Größe fest."]
  ]},
  {paint:last,paper:"meadow",lines:[
    [235,"Zurück zu den Zehnerschalen. Im Modell ist p bekannt. Wir können vor der Aussaat Chancen für mögliche Anteile berechnen."],
    [243,"In einer echten Gärtnerei kennen wir oft nur einen beobachteten Anteil und wollen p schätzen. Aus derselben Schale sechs von zehn wird dann eine Schätzung, kein Beweis."],
    [251,"Wenn Wärme oder Feuchtigkeit alle Samen einer Schale gemeinsam beeinflussen, kann schon die Unabhängigkeit fehlen. Dann gilt die Streuungsformel nicht ohne Weiteres."],
    [259,"Wer nur die sonnigsten Plätze auswählt, kann mit vielen Samen sehr genau die falsche Frage beantworten."]
  ]}
],{cover:20});
