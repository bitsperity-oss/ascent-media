import { sequence } from "../../shared/math/stage/sequence.js";
import { coinTray } from "../../shared/math/material/coin-tray.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { decision } from "../../shared/math/models/binomial-test.js";
import { decisionBoard } from "../../shared/math/view/decision-board.js";
import { rejectionPlot,percent } from "../../shared/math/view/rejection.js";
import { powerCurve } from "../../shared/math/view/power-curve.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { label,line } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { unitBins } from "../../shared/math/models/histogram.js";
import { histogram,histScale } from "../../shared/math/view/histogram.js";
import { table } from "../../shared/math/view/table.js";

const head16=[1,1,1,0,1,1,0,1,1,1,0,1,1,1,1,1,1,1,0,1];
const head14=head16.map((v,i)=>[0,12].includes(i)?0:v);
const coins=[coinTray(head16),coinTray(head14)];
const rules=[14,15,16].map(right=>decision(20,{right})),rule=rules[1];
const laws=[.5,.75].map(p=>binomialLaw(20,p));
const probabilities=laws.map(law=>rule.exact(law));
const fixed=laws.map(law=>rejectionPlot(law,{max:.23,view:[83,53,616,182]}));
const risks=probabilities.map(q=>[q.keep,q.reject]);
const graphs=rules.map(r=>powerCurve(r));
const motion=track([0,.5],[6,.5],[16,.75,linear],[24,.75],[33,.55,linear]);
const scale=histScale(20,{max:.23,view:[83,63,616,190]});
function samples({ctx,index}){
  const i=index>=2?1:0;
  coins[i](ctx,{title:i?"14 Kopf   ·   H₀ nicht verwerfen":"16 Kopf   ·   H₀ verwerfen",
    foot:index===0?"Regel ab 15   ·   p unbekannt":i?"In diesem Modell ist p = 0,75":"In diesem Modell ist p = 0,5"});
}
function board({ctx,p,index,m},last=false){
  const active=last?[[0,1],[1,0],[1,1]][Math.min(2,Math.floor(m.t/3))]:[[0,0],[0,1],[1,0],[1,1]][index];
  decisionBoard(ctx,p,{active,truth:last?["p = 0,5","p = 0,75"]:undefined,
    masses:last?risks:undefined,show:(i,j)=>last||i*2+j<=index?1:0,
    title:last?"Je Zeile ein eigenes Modell":"Modell und Entscheidung"});
}
function fixedRisk({ctx,p,index}){
  const i=index>=2?1:0;
  const risk=probabilities[i],threshold=i?14:16;
  const observe=index%2===0?threshold:undefined;
  const active=i?decision(20,{left:14}):rule;
  fixed[i].paint(ctx,p,active,{header:i?"Modell p = 0,75":"Modell p = 0,5",observe,display:false});
  label(ctx,i?"Fehler 2. Art    ·    X ≤ 14":"Fehler 1. Art    ·    X ≥ 15",380,316,{size:27,color:p.ink});
  label(ctx,(i?"β(0,75) ≈ ":"α ≈ ")+percent(i?risk.keep:risk.reject,2),380,364,{size:29,color:p.mark,weight:600});
}
function transform({ctx,p,m}){
  const chance=Math.round(m.at(motion)*1000)/1000;
  const state=rule.at(chance);
  histogram(ctx,p,scale,unitBins(state.masses),{dx:2,step:.05,xTitle:"",focus:b=>rule.rejects(b.i)});
  const x=scale.x(14.5);
  line(ctx,[[x,58],[x,scale.y(0)]],p.ink,2.4,[4,5]);
  label(ctx,"p = "+decimal(chance),694,33,{size:26,color:p.ink,align:"right"});
  label(ctx,"Regel bleibt    ·    X ≥ 15",380,323,{size:25,color:p.ink});
  label(ctx,"Verwerfen mit G(p) ≈ "+percent(state.reject,2),380,367,{size:27,color:p.mark,weight:600});
}
function power({ctx,p,m,index}){
  const at=[.5,.5,.75,.75,.55,.9][index];
  graphs[1].paint(ctx,p,{progress:m.range(0,6),at,showPoint:m.range(6,8),complement:index>=3});
}
function trade({ctx,p,index}){
  const i=[1,2,0][index];
  if(i!==1)graphs[1].paint(ctx,p,{ink:p.ink,dash:[6,6]});
  graphs[i].paint(ctx,p,{axes:i===1,ink:p.other,title:"Güte G(p)",at:.75,complement:true});
  label(ctx,"Verwerfen ab "+rules[i].right,693,34,{align:"right",color:p.other,size:25,weight:600});
}
function prices({ctx,p,m}){
  const row=(i,which)=>rules.map(r=>percent(r.exact(laws[i])[which],2));
  table(ctx,p,[["ab r",14,15,16],["α",...row(0,"reject")],["β(0,75)",...row(1,"keep")],
    ["G(0,75)",...row(1,"reject")]],{x:33,width:694,key:159,y:64,h:75,size:29,active:m.t<8?1:2});
  label(ctx,"20 unabhängige Würfe    ·    H₀ mit p = 0,5",380,32,{size:26,color:p.ink});
}
sequence([
  {paint:samples,paper:"night",lines:[
    [0,"Unsere Regel für zwanzig unabhängige Münzwürfe mit fester Kopfchance p lautet wieder, ab fünfzehn Köpfen H₀ zu verwerfen. Wir testen p gleich ein Halb gegen höhere Werte."],
    [10,"Nimm an, die Münze ist fair und es fallen sechzehn Köpfe. Die Regel verwirft H₀. Damit irren wir uns trotz richtiger Anwendung."],
    [20,"Ein anderer Versuch. Die Kopfchance ist in Wahrheit 0,75, doch wir sehen nur vierzehn Köpfe. Jetzt übersehen wir die Abweichung."]
  ]},
  {paint:board,paper:"meadow",lines:[
    [30,"Ordne die Fälle in ein Raster. Die Zeile beschreibt, was in Wahrheit gilt. Die Spalte enthält die Entscheidung aus den Daten."],
    [38,"Wenn H₀ gilt und wir sie verwerfen, liegt ein Fehler erster Art vor. Wir melden eine Abweichung, obwohl die Münze fair ist."],
    [47,"Gilt die Alternative, aber wir verwerfen H₀ nicht, ist es ein Fehler zweiter Art. Die größere Kopfchance bleibt unentdeckt."],
    [56,"In den beiden anderen Feldern ist die Entscheidung richtig. Im wirklichen Versuch bleibt die wahre Zeile meist unbekannt."]
  ]},
  {paint:fixedRisk,paper:"linen",lines:[
    [65,"Um die Risiken zu berechnen, setzen wir nacheinander verschiedene wahre Chancen ein. Beginne mit p gleich ein Halb. Die sechzehn Köpfe liegen im rechten Rand."],
    [75,"Hier sind alle Verwerfungen Fehler erster Art. Die Summe ab fünfzehn ergibt rund 2,07 Prozent. Wir nennen dieses tatsächliche Risiko hier α."],
    [84,"Wechsle nun zum Modell mit p gleich 0,75. Der Punkt bei vierzehn kennzeichnet die übersehene Abweichung. Wir markieren alle Fehler zweiter Art."],
    [94,"Die Summe bis einschließlich vierzehn ist jetzt etwa 38,28 Prozent. Das ist β bei genau dieser Alternative. Warum brauchen wir die Angabe von p?"]
  ]},
  {paint:transform,paper:"tide",lines:[
    [104,"Wir lassen die Entscheidungsgrenze stehen. Markiert ist ab jetzt immer der rechte Bereich für das Verwerfen. Seine Wahrscheinlichkeit nennen wir G von p."],
    [112,"Vergrößere p. Die hohen Säulen liegen nun weiter rechts. Mehr Wahrscheinlichkeit gelangt in den Bereich ab fünfzehn."],
    [121,"Bei 0,75 verwerfen wir mit etwa 61,72 Prozent Wahrscheinlichkeit. Die restlichen 38,28 Prozent entsprechen dem eben gefundenen β."],
    [130,"Kehren wir nahe an ein Halb zurück. Bei p gleich 0,55 erkennt die Regel nur einen kleinen Teil der Abweichungen."]
  ]},
  {paint:power,paper:"night",lines:[
    [140,"Trage die wahre Chance p waagerecht auf und die Verwerfungswahrscheinlichkeit senkrecht. So entsteht die Gütekurve dieser festen Testregel."],
    [148,"Am Wert ein Halb lesen wir das tatsächliche Risiko erster Art ab. Es liegt bei rund 2,07 Prozent."],
    [156,"Für größere p gibt die Höhe die Wahrscheinlichkeit an, die Alternative zu erkennen. Das ist die Teststärke bei diesem p."],
    [164,"Der Abstand der Kurve zur Höhe eins ist die Gegenwahrscheinlichkeit. Das ist bei einer echten Alternative der Fehler zweiter Art, also β von p."],
    [174,"Bei p gleich 0,55 beträgt β etwa 94,47 Prozent. Eine kleine Abweichung wird bei diesem Stichprobenumfang leicht übersehen."],
    [183,"Bei p gleich 0,9 sinkt β auf rund 1,13 Prozent. Für die ganze Alternative gibt es keinen einzigen gemeinsamen Zahlenwert."]
  ]},
  {paint:trade,paper:"linen",lines:[
    [193,"Jetzt vergleichen wir verschiedene Regeln bei derselben Stichprobengröße. Ausgangspunkt ist die Grenze fünfzehn."],
    [201,"Verwerfen erst ab sechzehn senkt das Risiko erster Art. Doch auch bei p gleich 0,75 wird seltener verworfen. β steigt. Gestrichelt bleibt die vorige Kurve."],
    [211,"Bei der Grenze vierzehn ist es umgekehrt. Die Teststärke steigt, doch das Risiko unter H₀ läge über dem Niveau von fünf Prozent."]
  ]},
  {paint:prices,paper:"meadow",lines:[
    [221,"Für die Grenze fünfzehn sehen wir beide Risiken und die Teststärke bei 0,75. Nur die beiden unteren Werte ergänzen sich zu hundert Prozent."],
    [230,"In der letzten Spalte sinkt α unter ein Prozent. Zugleich bleibt bei p gleich 0,75 in mehr als der Hälfte der Versuche die Abweichung unentdeckt."]
  ]},
  {paint:f=>board(f,true),paper:"linen",lines:[
    [238,"α und β gehören zu verschiedenen Zeilen. Innerhalb der zweiten Zeile gilt G(p) = 1 − β(p)."]
  ]}
],{cover:168});
