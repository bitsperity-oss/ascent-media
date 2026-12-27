import { sequence } from "../../shared/math/stage/sequence.js";
import { coinTray } from "../../shared/math/material/coin-tray.js";
import { decision,criticalCounts } from "../../shared/math/models/binomial-test.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { rejectionPlot,percent } from "../../shared/math/view/rejection.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { decimal } from "../../shared/math/view/plot.js";

const bits=[1,1,1,0,1,1,0,1,1,1,0,1,1,1,1,1,1,1,0,1];
const obverse=coinTray(bits),reverse=coinTray(bits.map(x=>1-x)),short=coinTray([1,1,1,1,1]);
function example(n,p,max,step,dx){
  const law=binomialLaw(n,p),test=criticalCounts(law,.05,"both");
  const plot=rejectionPlot(law,{max,step,dx,view:[85,54,620,148]});
  return {n,p,test,plot};
}
const fair=example(20,.5,.2,.05,2),skew=example(12,.6,.26,.05,1),few=example(5,.5,.35,.1,1);
function toss({ctx,m,index}){
  const left=index>0;
  const row=left?reverse:obverse;
  row(ctx,{phase:i=>m.stagger(i,.075,left?8:0,1.08),
    title:m.t<(left?10.6:2.6)?"":left?"Der zweite Rand":"Einseitige Frage",
    foot:left?"4 Kopf   ·   16 Zahl":"16 Kopf   ·   4 Zahl"});
}
function split({ctx,p,m}){
  const k=m.range(7,11);
  label(ctx,"Niveau   ·   insgesamt 5 %",380,52,{color:p.ink,size:35,face:"Fraunces"});
  box(ctx,70,113,620,53,p.grid,7);
  for(const s of [-1,1]){
    const x=380-121+s*(121+52*k);
    box(ctx,x,121,242,37,s>0?p.mark:p.other,5);
    group(ctx,{opacity:k},()=>{
      label(ctx,s>0?"Viele Treffer":"Wenige Treffer",380+179*s,211,{size:27,color:p.ink});
      label(ctx,"höchstens 2,5 %",380+179*s,260,{size:27,weight:600,color:s>0?p.mark:p.other});
    });
  }
  group(ctx,{opacity:m.range(15,18)},()=>label(ctx,"Die tatsächlichen Summen können kleiner sein.",380,344,{size:26,color:p.ink}));
}
function limits({ctx,p},data,left,right,actual=false){
  const {n,plot,test}=data;
  const rule=decision(n,{left,right}),risks=plot.paint(ctx,p,rule,{display:false,
    header:"n = "+n+"    ·    p = "+decimal(data.p)});
  for(const side of [-1,1]){
    const lo=side===-1,q=lo?risks.lower:risks.upper,empty=lo?left<0:right>n;
    const pass=q.sub(test.budget).n<=0n;
    const location=lo?204:560,text=empty?"leer":lo?"X ≤ "+left:"X ≥ "+right;
    const color=pass?p.other:p.mark;
    label(ctx,text+"    ·    "+(empty?"0 %":"≈ "+percent(q,3)),location,265,{color:p.ink,size:24,max:332,weight:600});
    const x=location-143;
    box(ctx,x,291,286,17,p.grid,4);
    if(!empty)box(ctx,x,291,286*q.number()/.09,17,color,4);
    const target=x+286*test.budget.number()/.09;
    line(ctx,[[target,283],[target,320]],p.paper,6.2);
    line(ctx,[[target,283],[target,320]],p.ink,3.3);
    if(!actual)label(ctx,pass?"≤ 2,5 %":"> 2,5 %",location,355,{size:25,color,weight:600});
  }
  if(actual)label(ctx,risks.reject.n?"Zusammen ≈ "+percent(risks.reject,3):"Kein Ergebnis führt zur Ablehnung",380,358,
    {size:28,color:p.ink,weight:600});
}
function leftSide(f){
  const [a,b]=[[-1,21],[0,21],[3,21],[5,21],[6,21],[5,21]][f.index];
  limits(f,fair,a,b);
}
function rightSide(f){
  const [a,b]=[[5,20],[5,15],[5,14],[5,15]][f.index];
  limits(f,fair,a,b,f.index===3);
}
function asymmetric(f){
  const [a,b]=[[3,11],[4,11],[3,10],[3,11]][f.index];
  limits(f,skew,a,b,f.index===3);
}
function union({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["A = {0, …, 5}","   ·   ","B = {15, …, 20}"]],
    [7,["P(A ∪ B) = P(A) + P(B)"]],
    [14,["P(A ∪ B) ≈ 4,139 % ≤ 5 %"]]],{size:37});
}
sequence([
  {paint:toss,paper:"night",lines:[
    [0,"Bisher wollten wir prüfen, ob eine Münze besonders oft Kopf zeigt. Dafür war eine große Kopfzahl verdächtig."],
    [8,"Jetzt lautet die Frage, ob sie in irgendeiner Richtung von einer fairen Münze abweicht. Auch nur vier Köpfe bei zwanzig Würfen wären auffällig."],
    [17,"Wir planen einen eigenen Test, bevor wir neu werfen. H₀ lautet p gleich ein Halb. Die Alternative ist p ungleich ein Halb."]
  ]},
  {paint:split,paper:"linen",lines:[
    [27,"Die gesamte Wahrscheinlichkeit einer irrtümlichen Ablehnung soll unter H₀ höchstens fünf Prozent betragen."],
    [34,"Hier teilen wir das Niveau vorab gleich auf. Für zu wenige Köpfe stehen höchstens 2,5 Prozent zur Verfügung. Für zu viele ebenfalls."],
    [42,"Diese Aufteilung ist eine mögliche Regel für einen zweiseitigen Test. Bei ganzzahligen Trefferzahlen lässt sich das Budget nicht beliebig fein ausschöpfen."]
  ]},
  {paint:leftSide,paper:"tide",lines:[
    [52,"Die Würfe seien unabhängig mit fester Kopfchance. Unter H₀ ist X binomialverteilt mit n gleich zwanzig und p gleich ein Halb."],
    [61,"Beginnen wir links. Null Köpfe heißt zwanzigmal Zahl. Das ist eine einzige von über einer Million gleich wahrscheinlichen Folgen."],
    [69,"Wir nehmen ganze Säulen hinzu. Bis einschließlich drei Köpfe bleibt die Wahrscheinlichkeit sehr klein."],
    [77,"Bis einschließlich fünf Köpfe erreichen wir rund 2,07 Prozent. Das passt noch in den linken Anteil."],
    [85,"Mit sechs Köpfen wären es schon rund 5,77 Prozent. Damit wäre der linke Anteil überschritten."],
    [93,"Wir bleiben also links bei null bis fünf. Ein noch größerer linker Bereich würde weitere Wahrscheinlichkeiten addieren."]
  ]},
  {paint:rightSide,paper:"meadow",lines:[
    [101,"Rechts beginnen wir bei zwanzig Köpfen. Zu jeder Folge links gehört die Folge mit vertauschten Seiten. Beide sind unter H₀ gleich wahrscheinlich."],
    [110,"Das Gegenstück zu fünf Köpfen ist fünfzehn. Ab fünfzehn erhalten wir wieder rund 2,07 Prozent."],
    [118,"Vierzehn wäre das Spiegelbild von sechs. Schon damit kämen wir rechts auf rund 5,77 Prozent."],
    [126,"Die Regel verwirft bei höchstens fünf oder mindestens fünfzehn Köpfen. Dazwischen liegt der Bereich von sechs bis vierzehn."]
  ]},
  {paint:union,paper:"linen",lines:[
    [136,"Nennen wir den linken Bereich A und den rechten B. Eine einzelne Kopfzahl kann nicht in beiden liegen."],
    [143,"Darum addieren sich die beiden Randsummen. Eine weitere Korrektur für Überschneidungen entfällt."],
    [150,"Zusammen erhalten wir rund 4,14 Prozent. Dass bei der fairen Münze beide Ränder gleich aussehen, liegt an ihrer Symmetrie."]
  ]},
  {paint:asymmetric,paper:"night",lines:[
    [159,"Eine neue Sorte keimt unter H₀ mit Chance 0,6. Wir prüfen zwölf unabhängige Samen in beide Richtungen. Dasselbe Niveau, jetzt aber eine schiefe Verteilung."],
    [169,"Links passt der Bereich bis drei. Schon bis vier ergäben sich über fünf Prozent."],
    [177,"Rechts passt der Bereich ab elf. Würden wir zehn hinzunehmen, überschritten wir auch hier die 2,5 Prozent."],
    [185,"Gleiche Obergrenzen ergeben hier verschiedene tatsächliche Wahrscheinlichkeiten und verschieden viele Säulen. Die Summe ist rund 3,49 Prozent."]
  ]},
  {paint:({ctx,m})=>short(ctx,{phase:i=>m.stagger(i,.14,0,.9),title:"Nur fünf Würfe",foot:"Kopf bei allen fünf Würfen"}),paper:"night",lines:[
    [195,"Zurück zur fairen Münze. Was bleibt bei nur fünf Würfen? Selbst fünf Köpfe haben unter H₀ noch eine Wahrscheinlichkeit von 1/32."]
  ]},
  {paint:f=>limits(f,few,f.index? -1:0,f.index?6:5,Boolean(f.index)),paper:"linen",lines:[
    [204,"Das sind 3,125 Prozent. Schon die äußerste Säule ist auf jeder Seite zu groß für ihren Anteil von 2,5 Prozent."],
    [213,"Bei dieser Regel bleiben beide Ränder leer. Das zeigt, warum sich die Wahl der Stichprobengröße schon vor der Untersuchung lohnt."]
  ]}
],{cover:12});
