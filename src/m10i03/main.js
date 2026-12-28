import { sequence } from "../../shared/math/stage/sequence.js";
import { paired } from "../../shared/math/models/paired.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { pairGuides,scatter } from "../../shared/math/view/scatter.js";
import { causes } from "../../shared/math/view/causal.js";
import { box,line,label,group,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { bee } from "../../shared/math/material/bee.js";
import { bloom } from "../../shared/math/material/flower.js";

const data=paired([[1,3],[2,2],[3,1],[5,7],[6,6],[7,5]]);
const g=plane([0,8],[0,8],[315,64,395,247]);
const axes={xTitle:"offene Blüten",yTitle:"Besuche in 10 min",size:21};
function title({ctx,p,m}){
  for(let i=0;i<5;i++){
    const x=181+98*i,y=127+83*(i%2);
    bloom(ctx,x,y,60,{open:.68+.32*m.range(0,7),n:16,rotation:i});
  }
  const u=m.range(1,13);
  bee(ctx,80+512*u,212-68*Math.sin(5*Math.PI*u),44,{angle:-.35,flight:m.reduced?.6:.5+.44*Math.sin(m.t*15)});
  label(ctx,"Blüten     |     Besuche",380,338,{size:35,color:p.ink});
}
function records({ctx,p,m,index}){
  const active=index===3?3:index===2?Math.min(5,1+Math.floor((m.t-19)/2)):0;
  const phase=i=>i?m.range(19+(i-1)*2,20.8+(i-1)*2):m.range(9,14);
  chart(ctx,p,g,axes);
  label(ctx,"Tag",48,36,{color:p.ink,size:23});
  label(ctx,"x",119,36,{color:p.other,size:26});
  label(ctx,"y",191,36,{color:p.mark,size:26});
  for(const [i,[x,y]] of data.pairs.entries()){
    const b=84+i*50;
    if(i===active)box(ctx,17,b-21,243,42,p.soft,9);
    label(ctx,"ABCDEF"[i],48,b,{color:p.ink,size:23});
    label(ctx,x,119,b,{color:p.other,size:26});
    label(ctx,y,191,b,{color:p.mark,size:26});
    if(phase(i)===1)dot(ctx,239,b,8,p.other,p.paper,1.8);
  }
  pairGuides(ctx,p,g,data.pairs[active],{reverse:index===3,progress:index===3?m.range(30,33):phase(active)});
  scatter(ctx,p,g,data.pairs,{active,opacity:i=>Number(phase(i)===1)});
}
function trend({ctx,p,index,m}){
  chart(ctx,p,g,axes);
  const split=index>=4;
  if(index>=1&&index<=3){
    line(ctx,[g.point(data.a,0),g.point(data.a,8)],p.mark,2.8,[7,6]);
    line(ctx,[g.point(0,data.b),g.point(8,data.b)],p.mark,2.8,[7,6]);
    dot(ctx,...g.point(data.a,data.b),6,p.mark);
  }
  if(index>=5)for(const i of [0,4]){
    const f=m.range(52,56);
    line(ctx,[g.point(1+i,3+i),g.point(1+i+2*f,3+i-2*f)],i?p.mark:p.other,3.8);
  }
  scatter(ctx,p,g,data.pairs,{category:i=>Number(split&&i>=3)});
  const words=split?["●   bedeckt","■   sonnig",index>=5?"jeweils fallend":"je 3 Tage"]:
    ["6 Tage","zusammen",index>=3?"r ≈ "+decimal(data.r,2):"steigend"];
  words.forEach((s,i)=>label(ctx,s,141,120+73*i,{size:29,color:i===1&&split?p.mark:p.ink,max:240}));
}
function experiment({ctx,p,m,index}){
  const f=m.range(10,18);
  chart(ctx,p,g,axes);
  for(const [x,y] of data.pairs.slice(0,3)){
    line(ctx,[g.point(x,y),g.point(x+4*f,y+4*f)],p.mark,3,[5,6]);
  }
  scatter(ctx,p,g,data.pairs,{category:i=>Number(i>=3),shift:i=>i<3?[0,0]:[-4*(1-f),-4*(1-f)],
    opacity:i=>i<3?1:f});
  label(ctx,"Gedankenversuch",138,118,{size:26,color:p.ink});
  label(ctx,index?"x + 4":"x",138,193,{size:39,color:p.other});
  label(ctx,index?"y + 4":"y",138,262,{size:39,color:p.mark});
}
function hypotheses({ctx,p,m,index}){
  causes(ctx,p,["offene Blüten","Besuche"],{direction:index===0?1:0,common:index===0?"":"Sonne",progress:index?m.range(11,14):m.range(0,3)});
  if(!index)label(ctx,"Eine mögliche Erklärung",380,91,{size:38,color:p.ink});
  if(index>1)label(ctx,"Gemeinsamer Einfluss",380,365,{size:28,color:p.ink});
}
sequence([
 {paper:"meadow",paint:title,lines:[
   [0,"Viele offene Blüten, viele Besuche. Was genau hängt hier zusammen?"],
   [8,"An sechs Tagen zählen wir im selben Feld offene Blüten und Bienenbesuche in zehn Minuten. Die Daten sind erfunden."]
 ]},
 {paper:"linen",paint:records,lines:[
   [18,"Jede Zeile gehört zu einem Tag. Zwei Angaben bleiben ein Paar. Wer die Spalten getrennt sortiert, zerstört diese Information.","A = (1 | 3)"],
   [27,"Erst die Blütenzahl nach rechts, dann die Besuche nach oben. Der Punkt an dieser Stelle steht für den ganzen Tag A.","x = 1     y = 3"],
   [37,"Trage alle weiteren Paare ein. Die Punkte bleiben einzeln. Eine Verbindungslinie würde eine Reihenfolge nahelegen.","Streudiagramm"],
   [48,"Lies den markierten Tag D zurück. Fünf offene Blüten und sieben Besuche. Eine Blüte darf mehrmals besucht werden.","D = (5 | 7)"]
 ]},
 {paper:"tide",paint:trend,lines:[
   [58,"Als Ganzes steigt die Punktwolke nach rechts an. Größere Blütenzahlen gehen hier tendenziell mit mehr Besuchen einher.","Positiver Zusammenhang"],
   [68,"Die beiden Mittelwerte liegen bei vier. Zerlege das Bild an diesen beiden Linien.","x̄ = 4     ȳ = 4"],
   [77,"Jeder Punkt liegt links unten oder rechts oben. Beide Abweichungen haben jeweils dasselbe Vorzeichen. Ihre Produkte sind positiv.","(x − 4) · (y − 4) > 0"],
   [87,"Die Pearson-Korrelation teilt die Summe dieser Produkte durch die Wurzel aus dem Produkt der beiden Abweichungsquadratsummen. Sie misst den linearen Zusammenhang.","r = 20 / √(28 · 28) ≈ 0,71"],
   [99,"Bislang fehlte eine Spalte im Bild. Die ersten drei Tage waren bedeckt, die letzten drei sonnig. Wir behalten jeden Punkt an seinem Ort.","Nach Wetter gruppiert"],
   [110,"Schau nur auf die Kreise. Mehr Blüten gehen hier mit weniger Besuchen einher. Dasselbe gilt für die Quadrate.","In beiden Gruppen r = −1"],
   [120,"Das Vorzeichen kehrt sich um, sobald wir getrennt auswerten. Bei drei Tagen je Gruppe ist es besonders riskant, daraus eine allgemeine Regel zu machen.","Simpson-Paradoxon"]
 ]},
 {paper:"meadow",paint:experiment,lines:[
   [131,"Wie kann das passieren? Nimm die drei Punkte der bedeckten Tage als Ausgangsmuster für einen Gedankenversuch."],
   [141,"Kopiere sie. Erhöhe beide Größen gleichzeitig um vier. Ein gemeinsamer Einfluss könnte in unserem Modell so wirken.","(x | y) ↦ (x + 4 | y + 4)"],
   [151,"Die Kopien bilden die zweite Gruppe. Der Anstieg zwischen den Gruppen überwiegt den Rückgang innerhalb jeder Gruppe.","Gleiche Daten wie zuvor"],
   [161,"Ein solches Modell passt zu den Punkten. Das zeigt, was möglich ist. Ob die Sonne tatsächlich so wirkt, haben wir damit noch nicht untersucht."]
 ]},
 {paper:"clay",paint:hypotheses,lines:[
   [172,"Eine Vermutung wäre, dass mehr Blüten zusätzliche Besuche anlocken. Ein Pfeil beschreibt eine vermutete Wirkung.","Blüten → Besuche?"],
   [183,"Eine andere Erklärung kommt ohne diesen direkten Pfeil aus. Sonnenlicht könnte zugleich Blütenöffnung und Flugaktivität beeinflussen."],
   [193,"Die beobachtete Korrelation allein unterscheidet diese Erklärungen nicht. Auch mehrere Wirkungen können zusammen auftreten.","Korrelation und Kausalität"],
   [204,"Wir können weitere Tage beobachten und Licht, Jahreszeit und Temperatur festhalten. Vergleiche innerhalb ähnlicher Bedingungen werden damit möglich."],
   [215,"Verborgene Einflüsse bleiben denkbar. Für einen Versuch zur Wirkung des Blütenangebots müssten wir dieses Angebot gezielt variieren."],
   [226,"Verteile etwa gleichartige Pflanzen mit verschieden vielen zugänglichen Blüten zufällig auf vergleichbare Standorte und zähle wieder gleich lang."],
   [237,"Was darfst du also sagen? In diesen sechs Paaren gibt es einen positiven Gesamttrend. Welcher Pfeil ihn erklärt, bleibt offen."]
 ]}
],{cover:5});
