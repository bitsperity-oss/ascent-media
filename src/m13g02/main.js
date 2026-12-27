import { sequence } from "../../shared/math/stage/sequence.js";
import { bowlNote } from "../../shared/math/scenes/bowl-note.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { criticalCounts,decision } from "../../shared/math/models/binomial-test.js";
import { rejectionPlot,percent,riskStrip } from "../../shared/math/view/rejection.js";
import { coupled } from "../../shared/math/view/coupled.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { pow,tint } from "../../shared/math/view/notation.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { decimal,numberLine } from "../../shared/math/view/plot.js";

const bits=Array.from({length:30},(_,i)=>Number(![4,14,27].includes(i)));
const note=bowlNote(bits),law=binomialLaw(30,.8),test=criticalCounts(law);
const stage=coupled(30),plot=rejectionPlot(law,{max:.2,dx:3});
const levels=[.65,.7,.75,.8].map(p=>({p,q:test.exact(binomialLaw(30,p)).reject}));
function opening({ctx,m}){
  note(ctx,{title:"Versuch am Hang",detail:m.t<9?"h = 0,9":"Grenze 28"});
}
function hypothesis({ctx,p,m}){
  label(ctx,"Keimchance p",380,53,{color:p.ink,size:34,face:"Fraunces"});
  const x=numberLine(ctx,0,1,80,209,603,p,{step:.1,size:23});
  const a=m.range(0,4),b=m.range(8,11);
  line(ctx,[[x(0),156],[x(.8*a),156]],p.other,8);
  dot(ctx,x(0),156,7.8,p.other);
  group(ctx,{opacity:a},()=>{
    dot(ctx,x(.8),156,9.5,p.other,p.paper,2.4);
    label(ctx,"H₀    p ≤ 0,8",x(.4),112,{size:31,color:p.other,weight:600});
  });
  group(ctx,{opacity:b},()=>{
    line(ctx,[[x(.8),279],[x(1),279]],p.mark,8);
    dot(ctx,x(.8),279,9,p.paper,p.mark,3);
    dot(ctx,x(1),279,8,p.mark);
    label(ctx,"H₁    p > 0,8",x(.87),327,{size:29,color:p.mark,weight:600});
  });
  group(ctx,{opacity:m.range(16,18)},()=>label(ctx,"Unter H₀ höchstens 5 % Fehlalarm",52,357,{size:25,color:p.ink,align:"left"}));
}
function compare({ctx,p,m}){
  const u=.7+.1*m.range(15,22);
  stage.paint(ctx,p,u,{title:"Denkversuch   ·   30 Zahlen",guide:.7});
}
function worst({ctx,p,m}){
  label(ctx,"Regel   ·   H₀ verwerfen ab 28",380,38,{size:33,color:p.ink,face:"Fraunces"});
  for(const [i,row] of levels.entries()){
    const y=95+70*i,ink=i===3?p.mark:p.other,a=m.stagger(i,1.9,0,1.7);
    label(ctx,"p = "+decimal(row.p),34,y,{size:24,color:p.ink,align:"left"});
    box(ctx,166,y-14,371,28,p.grid,6);
    box(ctx,166,y-14,a*371*row.q.number()/.05,28,ink,4);
    group(ctx,{opacity:a},()=>label(ctx,percent(row.q,3),714,y,{size:25,color:ink,weight:600,align:"right"}));
  }
  line(ctx,[[537,69],[537,337]],p.ink,2.4,[6,6]);
  label(ctx,"5 %",537,368,{color:p.ink,size:23});
}
function count({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["X ∼ B(30, 0,8)"]],
    [8,["P(X = 30) =",pow("0,8",30)]],
    [16,["P(X = 29) = 30 ·",pow("0,8",29),"· 0,2"]],
    [24,["P(X = 28) = 435 ·",pow("0,8",28),"·",pow("0,2",2)]]],{size:37});
}
function tail({ctx,p,m,index},showData=false){
  const r=showData?(index<1?28:27):[31,30,29,28,27,28][index];
  const rule=decision(30,{right:r});
  const mark=r<=30,head=mark?"X ≥ "+r:"Noch kein Rand";
  const values=plot.paint(ctx,p,rule,{phase:b=>showData?1:m.stagger(30-b.i,.071,0,1.1),
    header:showData?"Beobachtet 27    ·    "+head:head,observe:showData?27:undefined,
    mark:Number(mark),display:false});
  const caption=showData?(index<1?"Regel ab 28":"p-Wert zu 27"):"Unter p = 0,8";
  label(ctx,caption+"    ·    "+(mark?"≈ "+percent(values.reject):"0 %"),380,296,{size:28,color:p.mark,weight:600});
  riskStrip(ctx,p,values.reject,test.level,{max:.15,caption:"Niveau",y:331});
}
function addition({ctx,p,m}){
  const rows=[30,29,28].map((k,i)=>[i*5,["P(X = "+k+") ≈ "+percent(law.groups[k].mass,4)]]);
  rows.push([16,[tint("P(X ≥ 28)",p.other),"≈ "+percent(test.risks.reject,4)]]);
  mathLines(ctx,p,m,rows,{size:38});
}
function compareEnd({ctx,p,m}){
  const values=[["Niveau","höchstens 5 %","vorher festgelegt"],
    ["Tatsächliches Risiko","≈ "+percent(test.risks.reject),"Entscheidungsregel ab 28"],
    ["p-Wert","≈ "+percent(test.pValue(27)),"Beobachtung ab 27"]];
  for(const [i,[name,v,reason]] of values.entries()){
    const y=74+123*i;
    group(ctx,{opacity:m.t>=i*7?1:.21},()=>{
      box(ctx,36,y-52,688,104,p.grid,14);
      label(ctx,name,60,y-19,{size:27,color:p.ink,align:"left",weight:600});
      label(ctx,reason,60,y+22,{size:23,color:p.other,align:"left"});
      label(ctx,v,697,y,{size:29,color:p.mark,weight:600,max:274,align:"right"});
    });
  }
}
sequence([
  {paint:opening,paper:"night",lines:[
    [0,"Von dreißig Samen sind 27 gekeimt. Ein Anteil von 90 Prozent. Warum haben wir für die Gärtnerei trotzdem eine Grenze von 28 gewählt?"],
    [9,"Wir planen den Versuch noch einmal von Anfang an. Die Samen keimen im Modell unabhängig mit derselben Chance p. Wir beobachten die Anzahl X."]
  ]},
  {paint:hypothesis,paper:"meadow",lines:[
    [19,"Die Gärtnerei will belegen, dass die Chance über 80 Prozent liegt. Gegen diese Behauptung steht H₀. Die Keimchance beträgt höchstens 0,8."],
    [27,"Die Alternative H₁ umfasst alle größeren Chancen. Eine große Keimzahl spricht für sie. Wir wollen H₀ bei mindestens r Erfolgen verwerfen."],
    [35,"Es kann ein Fehlalarm passieren. Obwohl p höchstens 0,8 ist, verwerfen wir H₀. Die Wahrscheinlichkeit dafür soll bei jedem solchen p höchstens fünf Prozent betragen."],
    [45,"Diese vorab festgelegte Obergrenze heißt Signifikanzniveau. Für welchen Wert unter H₀ ist das Verwerfen am wahrscheinlichsten?"]
  ]},
  {paint:compare,paper:"night",lines:[
    [54,"Ein Denkversuch erklärt es. Ordne jedem Samen eine eigene unabhängige Zufallszahl zu, gleichverteilt zwischen null und eins."],
    [62,"Ein Samen keimt genau dann, wenn seine Zahl unter der Schwelle p liegt. Bei p gleich 0,7 zählen wir in diesem Beispiel 23."],
    [69,"Hebe die Schwelle auf 0,8. Lass alle Zahlen liegen. Jeder bisherige Treffer bleibt einer, neue können dazukommen."],
    [77,"Die Zählung ist jetzt 28. Diese Zahlen sind nur ein Beispiel. Der wichtige Schluss hält für jede Liste von Zufallszahlen."],
    [86,"Erreicht X die Grenze bei einem kleineren p, dann auch bei einem größeren. Die Wahrscheinlichkeit für mindestens r Treffer kann mit p also nur steigen oder gleich bleiben."]
  ]},
  {paint:worst,paper:"linen",lines:[
    [97,"Betrachte versuchsweise die Grenze 28. Die Balken zeigen die Wahrscheinlichkeiten für mindestens 28 Treffer bei vier verschiedenen Keimchancen."],
    [105,"Der größte Wert unter H₀ liegt bei p gleich 0,8. Das folgt für alle Zwischenwerte aus unserem Denkversuch. Darum genügt die Rechnung am Rand."]
  ]},
  {paint:count,paper:"meadow",lines:[
    [115,"Am Rand gilt die Binomialverteilung mit dreißig Versuchen und Trefferchance 0,8. Beginne beim äußersten Ergebnis."],
    [123,"Bei dreißig Keimlingen gibt es nur eine mögliche Folge. Multipliziere die Keimchance dreißigmal mit sich selbst."],
    [131,"Bei 29 Keimlingen kann genau einer der dreißig Samen ausbleiben. Jede dieser Folgen trägt den Faktor 0,2 einmal."],
    [139,"Für genau 28 Treffer wählen wir die beiden fehlenden Samen. Dreißig mal 29 geteilt durch zwei ergibt 435 mögliche Paare."]
  ]},
  {paint:tail,paper:"linen",lines:[
    [148,"Jede Säule steht für eine mögliche Keimzahl. Wir suchen die kleinste Grenze r, ab der wir verwerfen können, ohne die fünf Prozent zu überschreiten."],
    [157,"Beginne rechts. Verwerfen nur bei dreißig Treffern hätte ein Risiko von rund 0,124 Prozent am Rand von H₀."],
    [165,"Nimm 29 hinzu. Wir müssen die beiden Wahrscheinlichkeiten addieren. Die Summe liegt noch deutlich unter dem Niveau."],
    [173,"Ab 28 zählen die letzten drei Säulen. Die Summe erreicht rund 4,42 Prozent. Das ist noch zulässig."],
    [181,"Auch 27 dazu? Dann springt die Summe auf rund 12,27 Prozent. Das wäre unter H₀ zu häufig."],
    [189,"Also gehen wir wieder auf 28. Jede noch kleinere Grenze würde mindestens dieselben unerlaubt hohen 12,27 Prozent liefern."]
  ]},
  {paint:addition,paper:"tide",lines:[
    [198,"Die einzelnen Wahrscheinlichkeiten sind hier zum Vergleich gerundet. Für die Summe bleiben alle Stellen erhalten."],
    [207,"Die Ergebnisse schließen einander aus. Die Rechnung umfasst genau 28, genau 29 und genau dreißig Treffer."],
    [215,"Die Summe bleibt unter fünf Prozent. Die Zählung lässt sich nur um ganze Treffer verändern. Daher erreichen wir das Niveau nicht unbedingt genau."]
  ]},
  {paint:f=>tail(f,true),paper:"linen",lines:[
    [225,"Jetzt kommt die wirkliche Beobachtung zurück. Der Punkt bei 27 liegt vor dem Verwerfungsbereich. Wir verwerfen H₀ nicht."],
    [233,"Für den einseitigen p-Wert zählen wir dagegen alle Ergebnisse ab der Beobachtung selbst. Unter p gleich 0,8 sind das rund 12,27 Prozent."],
    [242,"Dieser Wert sagt, wie oft unter der Randannahme mindestens so viele Treffer vorkommen. Eine Wahrscheinlichkeit dafür, dass H₀ wahr ist, liefert er nicht."]
  ]},
  {paint:compareEnd,paper:"meadow",lines:[
    [251,"Drei verschiedene Angaben. Das Niveau von fünf Prozent setzen wir vor dem Versuch."],
    [258,"Das größte tatsächliche Fehlerrisiko erster Art beträgt mit der festen Grenze 28 rund 4,42 Prozent."],
    [265,"Der p-Wert reagiert auf die Beobachtung. Bei 27 Keimlingen liegt er über fünf Prozent. Für die behauptete Verbesserung reicht dieser Nachweis nicht."]
  ]}
],{cover:174});
