import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { geometric,progression } from "../../shared/math/models/series.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential } from "../../shared/math/models/exp.js";
import { chain } from "../../shared/math/view/sequence.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { decimal } from "../../shared/math/view/plot.js";
import { box,line,label,group,dot,brace } from "../../shared/math/view/draw.js";
import { notation,pow,root,frac } from "../../shared/math/view/notation.js";

const rows=[progression(10,5),geometric(10,new Fraction(3,2))];
const values=rows.map(row=>Array.from({length:5},(_,i)=>row.term(i).number()));
const f=exponential(10,1.5),step=t=>10+5*t;
function fields({ctx,p,m}){
  const n=m.t<7?0:m.t<23?1:2;
  for(const [j,Y] of [120,282].entries()){
    const ink=j?p.mark:p.other,a=values[j];
    const x=75,h=72,k=24;
    label(ctx,j?"Feld B":"Feld A",x,Y-68,{align:"left",color:ink,size:30,face:"Fraunces"});
    box(ctx,x,Y-h/2,25*k,h,p.soft,5);
    for(let i=0;i<=n;i++){
      const l=i?a[i-1]:0,end=a[i];
      const u=i?m.range(i===1?7:23,i===1?11:27,linear):1;
      box(ctx,x+k*l,Y-h/2,k*(end-l)*u,h,ink+(i===0?"ff":i===1?"ae":"77"));
      if(i)line(ctx,[[x+k*l,Y-h/2],[x+k*l,Y+h/2]],p.paper,4);
    }
    for(let i=0;i<=25;i++)line(ctx,[[x+k*i,Y+h/2],[x+k*i,Y+h/2+(i%5?7:13)]],p.ink,1.75);
    if(!n||m.t>=11&&m.t<23||m.t>=27)
      label(ctx,decimal(a[n])+" m²",x+a[n]*k,Y-66,{size:31,color:p.ink});
  }
  label(ctx,"Tag "+n,381,372,{size:30,color:p.ink});
}
function arrows({ctx,p,m}){
  const t=m.range(0,22,linear)*4;
  for(const [i,y] of [81,268].entries()){
    const ink=i?p.mark:p.other;
    chain(ctx,p,values[i],{y,name:i?"B":"A",r:44,ink,show:j=>m.stagger(j-1,5,0,1.7),link:()=>i?"· 1,5":"+ 5",
      active:Math.min(4,Math.floor(t))});
  }
}
function increment({ctx,p,m}){
  const day=m.t<15?0:m.t<27?1:2;
  const {t}=m.after([0,15,27][day]);
  const a=values[1][day],k=17,x=73,y=151;
  const add=m.after([0,15,27][day]).range(2,7);
  box(ctx,x,y,k*a,79,p.other,4);
  line(ctx,[[x+k*a/2,y],[x+k*a/2,y+79]],p.paper,3);
  label(ctx,decimal(a),x+k*a/2,88,{size:38,color:p.ink});
  brace(ctx,x,x+k*a,y-10,-24,p.ink);
  group(ctx,{opacity:add},()=>{
    box(ctx,x+k*a+4,y,k*a/2*add,79,p.mark,4);
    if(t>=7)label(ctx,"+"+decimal(a/2),x+k*a*1.25,190,{size:28,max:k*a/2-5,color:p.paper});
  });
  group(ctx,{opacity:m.after([0,15,27][day]).range(6,9)},()=>{
    notation(ctx,p,[decimal(a),"+",decimal(a/2),"=",decimal(a*1.5)],380,310,{size:39,width:664});
  });
  label(ctx,"Tag "+day+" → "+(day+1),603,59,{size:28,color:p.mark});
}
const g=plane([0,4],[0,55],[69,55,417,273]);
function graph({ctx,p,m}){
  chart(ctx,p,g,{dx:1,dy:10,xTitle:"Zeit in Tagen",yTitle:"Fläche in m²"});
  const u=m.range(13,28,linear)*4;
  for(const [i,vals] of values.entries()){
    const ink=i?p.mark:p.other;
    if(i)expGraph(ctx,p,g,f,{from:0,to:u,ink});
    else line(ctx,[g.point(0,10),g.point(u,step(u))],ink,4.1,[7,6]);
    for(const [j,v] of vals.entries()){
      group(ctx,{opacity:m.stagger(j,2.1,0,1)},()=>{
        dot(ctx,...g.point(j,v),i?4.6:8,i?ink:p.paper,ink,2.5);
      });
    }
    const y=98+i*145;
    label(ctx,i?"exponentiell":"linear",623,y,{color:ink,size:30,face:"Fraunces"});
    notation(ctx,p,i?["10","·",pow("1,5","t")]:["10","+","5t"],623,y+60,{size:34,width:193,ink});
  }
}
function halfway({ctx,p,m}){
  const h=plane([0,1],[10,15],[86,69,314,245]);
  chart(ctx,p,h,{dx:.5,dy:1,size:23,xTitle:"Tage",yTitle:"Fläche in m²"});
  const t=m.range(0,8,linear);
  line(ctx,[h.point(0,10),h.point(t,step(t))],p.other,4,[8,5]);
  expGraph(ctx,p,h,f,{to:m.range(9,24,linear),ink:p.mark});
  for(const x of [0,1])dot(ctx,...h.point(x,step(x)),7,p.glow,p.ink,2.4);
  group(ctx,{opacity:m.range(4,11)},()=>{
    line(ctx,[h.point(.5,10),h.point(.5,12.5)],p.ink,2,[7,7]);
    dot(ctx,...h.point(.5,12.5),5,p.other);
    label(ctx,"12,5",580,52,{color:p.other,size:35});
  });
  group(ctx,{opacity:m.range(12,18)},()=>notation(ctx,p,["s","·","s","=","1,5"],580,139,{size:33,width:276}));
  group(ctx,{opacity:m.range(19,24)},()=>notation(ctx,p,["s","=",root("1,5")],580,217,{size:37,ink:p.mark}));
  group(ctx,{opacity:m.range(24,28)},()=>{
    dot(ctx,...h.point(.5,f.value(.5)),5,p.mark);
    notation(ctx,p,["10s","≈","12,25"],580,311,{size:32,ink:p.mark});
  });
}
function rule({ctx,p,m}){
  const text=[["B(0)","=","10"],["B(t)","=",10,"·",pow("1,5","t")],
    [frac("B(t + 1)","B(t)"),"=","1,5"],["A(t + 1)","−","A(t)","=","5"]];
  for(const [i,y] of [47,127,231,348].entries()){
    group(ctx,{opacity:m.stagger(i,7,0,2)},()=>{
      notation(ctx,p,text[i],380,y,{size:43,width:666,height:91,ink:i===3?p.other:p.mark});
    });
  }
}
function verdict({ctx,p,m}){
  const t=m.at(track([0,0],[3,2],[5,3],[8,4]));
  for(const [i,x] of [203,558].entries()){
    const a=i?f.value(t):step(t),ink=i?p.mark:p.other;
    box(ctx,x-113,309-4.3*a,226,4.3*a,ink,4);
    label(ctx,decimal(a,3)+" m²",x,276-4.3*a,{color:ink,size:32});
    label(ctx,i?"· 1,5":"+ 5",x,353,{color:ink,size:33});
  }
  label(ctx,"Zeit in Tagen    "+decimal(t,1),380,29,{color:p.ink,size:28});
}
sequence([
 {paper:"meadow",paint:fields,lines:[
  [0,"Zwei grüne Felder auf einem Teich. Beide beginnen mit zehn Quadratmetern. Ein Teilstrich entspricht einem Quadratmeter."],
  [7,"Am nächsten Abend messen wir zweimal fünfzehn. Beide haben fünf Quadratmeter dazugewonnen."],
  [15,"Du kennst zwei Regeln, die dazu passen. Fünf hinzufügen. Oder die Hälfte des bisherigen Bestands hinzufügen."],
  [23,"Am zweiten Abend hat A zwanzig Quadratmeter. B hat schon zweiundzwanzig Komma fünf."],
  [31,"Der Abstand ist entstanden, obwohl der erste Zuwachs derselbe war. Wir folgen beiden Regeln einzeln."]
 ]},
 {paper:"linen",paint:arrows,lines:[
  [40,"Oben beginnt die Rechnung bei zehn. Über jeden Pfeil kommen fünf hinzu. Das ergibt eine arithmetische Folge."],
  [48,"Unten steht an jedem Pfeil derselbe Faktor. Fünfzehn geteilt durch zehn ergibt eins Komma fünf."],
  [56,"Die Probe am zweiten Schritt bestätigt ihn. Das ist die geometrische Folge aus Klasse 9.","22,5 : 15 = 1,5"],
  [64,"Tag null zählt als Anfangswert. Bis zum vierten Abend gehen wir über genau vier Pfeile."],
  [72,"Bei A bleibt die Differenz gleich. Bei B der Quotient. Betrachte jetzt die Zuwächse von B genauer."]
 ]},
 {paper:"tide",paint:increment,lines:[
  [81,"Blau ist jeweils der bisherige Bestand. Zwei gleich große Hälften. Eine Hälfte kommt in Rostrot noch einmal hinzu."],
  [89,"Die neue Fläche ist zehn plus fünf. Das Ganze wird mit dem Faktor eins Komma fünf multipliziert.","100 % + 50 % = 150 %"],
  [97,"Heute ist der Grundwert schon fünfzehn. Auch die fünf neuen Quadratmeter von gestern wachsen mit."],
  [105,"Darum kommen jetzt siebeneinhalb hinzu. Wären wir bei fünf geblieben, hätten wir den alten Grundwert benutzt."],
  [113,"Der nächste Zuwachs ist schon elf Komma zwei fünf Quadratmeter. Der Prozentsatz bleibt jedes Mal derselbe."]
 ]},
 {paper:"linen",paint:graph,lines:[
  [122,"Zum Vergleich richten wir eine Zeitachse ein. Die Abstände zwischen den Tagen sind gleich groß."],
  [131,"Bei den ersten beiden Messungen liegen die beiden Messpunkte übereinander. Die zwei Modelle erklären diese Beobachtung gleich gut."],
  [140,"Bei A setzen wir auch für kürzere Zeitabschnitte einen festen Zuwachs pro Zeiteinheit voraus. Das ergibt eine Gerade."],
  [149,"Bei B nehmen wir für je gleich lange Abschnitte denselben positiven Faktor an. Die passende stetige Kurve steigt immer steiler."],
  [158,"Die Messpunkte allein sagen noch nichts darüber, was in der Zwischenzeit geschah. Sehen wir uns nur den ersten Tag an."]
 ]},
 {paper:"tide",paint:halfway,lines:[
  [167,"Eine gerade Verbindung legt die Mitte bei zwölf Komma fünf fest. Sie verteilt die fünf Quadratmeter gleichmäßig."],
  [176,"Das exponentielle Modell verlangt stattdessen für beide halben Tage denselben Faktor s."],
  [185,"Zweimal mit s multiplizieren muss zusammen den Tagesfaktor ergeben. Der positive Faktor ist also seine Quadratwurzel.","s² = 1,5"],
  [194,"Nach einem halben Tag erhalten wir ungefähr zwölf Komma zwei fünf Quadratmeter. Die zweite Hälfte bringt etwas mehr als die erste."],
  [202,"Bei drei gleich langen Schritten bräuchten wir die dritte Wurzel. So verbinden gebrochene Exponenten die ganzen Tage."]
 ]},
 {paper:"clay",paint:rule,lines:[
  [211,"Ein Anfangswert und eine Regel. Setze t gleich null. Eine positive Zahl hoch null ist eins."],
  [219,"Jeder ganze Tag fügt einen Faktor hinzu. Auch bei anderen Startzeiten muss für einen vollen Tag derselbe Quotient herauskommen."],
  [227,"Teile die beiden Funktionswerte durcheinander. Der Anfangswert und alle bisherigen Faktoren kürzen sich.","B(t + 1) : B(t) = 1,5"],
  [235,"Beim linearen Modell ist die entsprechende Probe eine Subtraktion. Prüfe immer gleich lange Zeitabschnitte."]
 ]},
 {paper:"linen",paint:verdict,lines:[
  [243,"Am vierten Tag erhalten wir dreißig und etwas mehr als fünfzig Quadratmeter. Beide Rechnungen gelten unter ihren Modellannahmen."],
  [252,"Ein echter Teich setzt Grenzen. Bevor du weiterrechnest, brauchst du auch seine Größe und eine Vorstellung davon, wie lange die Regel trägt."]
 ]}
],{cover:153});
