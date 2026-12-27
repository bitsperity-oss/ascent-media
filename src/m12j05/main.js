import { sequence } from "../../shared/math/stage/sequence.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { sampleShares } from "../../shared/math/models/sample-shares.js";
import { predictionView } from "../../shared/math/view/prediction.js";
import { greenhouse,rainfallOverRoof } from "../../shared/math/material/greenhouse.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { boards } from "../../shared/math/material/jetty.js";
import { binomialIdentity } from "../../shared/math/view/binomial.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,notation } from "../../shared/math/view/notation.js";
import { label,box,dot,group } from "../../shared/math/view/draw.js";

const law=binomialLaw(8,.5),band=predictionView(law,.9,{max:.32});
const tray=seedTray(8),house=greenhouse(),plank=boards(760,154,{planks:2});
const data=sampleShares(8,.5,100,{keep:true}),first=data.rows[0];
function forecast({ctx,p,m},result=false){
  house(ctx);rainfallOverRoof(ctx,m.reduced?0:m.t,.55*(1-m.range(1,10)));
  plank(ctx,0,254);
  const known=result?Math.floor(8*m.range(1,6)):0;
  tray(ctx,380,329,639,first.bits,{known});
  box(ctx,458,58,277,145,"#193932ed",18,"#fbd991");
  label(ctx,result?"2 ≤ X ≤ 6":"p = 0,5",596,102,{size:35,color:p.ink,weight:600});
  label(ctx,result&&known===8?"X = "+first.k:"X = ?",596,161,{size:35,color:p.mark});
}
function mass({ctx,p,m}){
  binomialIdentity(ctx,p,380,98,8,4,"70",{size:49,width:309});
  group(ctx,{opacity:m.range(4,7)},()=>notation(ctx,p,[pow(2,8),"= 256"],380,220,{size:44}));
  group(ctx,{opacity:m.range(10,13)},()=>notation(ctx,p,["P(X = 4) =",frac(70,256),"≈ 27,34 %"],380,315,{size:37,ink:p.mark}));
}
function extend({ctx,p,index,beat}){
  const step=band.steps[Math.min(4,index)];
  band.paint(ctx,p,step,{pulse:1-beat.range(0,3)});
}
function rows({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"2 ≤ X ≤ 6"],[7,"X ∈ {0, 1, 7, 8}","außerhalb"],
    [15,["P(außen) =",frac("1 + 8 + 8 + 1",256)]],
    [23,["P(innen) = 1 −",frac(18,256),"=",frac(238,256)]]],{size:36});
}
function repeat({ctx,p,m}){
  const N=1+Math.floor(99*m.range(1,15));
  let hits=0;
  for(const row of data.rows){
    const x=58+(row.i%10)*35,y=42+Math.floor(row.i/10)*35;
    if(row.i>=N){dot(ctx,x,y,10,p.grid);continue;}
    const inside=band.last.inside(row.k);
    if(inside)hits++;
    if(inside)dot(ctx,x,y,14,p.other);
    else box(ctx,x-14,y-14,28,28,p.mark,4);
    label(ctx,row.k,x,y,{size:20,color:p.paper,weight:600});
  }
  const last=data.rows[N-1];
  tray(ctx,558,110,324,last.bits);
  label(ctx,"Schale "+N,558,52,{color:p.ink,size:28});
  label(ctx,"2 ≤ X ≤ 6",558,201,{color:p.mark,size:34});
  label(ctx,hits+" von "+N,558,268,{color:p.ink,size:39,weight:600});
  label(ctx,"im Intervall",558,325,{color:p.ink,size:27});
}
function other({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"p = 0,5   →   2 ≤ X ≤ 6","Prognose"],
    [8,["X = 2   →   H =",frac(2,8),"= 0,25"],"Beobachtung"],
    [17,"p = 0,25 ?","Schätzung"]],{size:35});
}
sequence([
  {paint:forecast,paper:"night",lines:[
    [0,"Im Gewächshaus liegt ein neuer Kasten mit acht Samen bereit. Wir nehmen an, dass jeder unabhängig mit Chance ein halb keimt. Wie viele werden es bis zum Stichtag sein?"],
    [8,"Wir wollen uns vor dem Öffnen festlegen. Ein möglichst enger Bereich ganzer Trefferzahlen soll mit mindestens 90 Prozent Wahrscheinlichkeit die künftige Anzahl X enthalten."],
    [16,"Ein solcher Bereich heißt Prognoseintervall. Die Chance p ist hier vorgegeben. Die Trefferzahl X kommt erst noch.","X ∼ B(8, 0,5)"]
  ]},
  {paint:mass,paper:"clay",lines:[
    [24,"Die mittlere und zugleich wahrscheinlichste Zahl ist hier vier. Für genau vier grüne Plätze unter acht gibt es 70 Möglichkeiten."],
    [32,"Die acht Ja-oder-Nein-Entscheidungen ergeben insgesamt 256 gleich wahrscheinliche Muster. Das liegt an der Unabhängigkeit und an p gleich ein halb."],
    [40,"Mit vier als einziger Vorhersage träfen wir in diesem Modell nur mit rund 27 Prozent Wahrscheinlichkeit. Also nehmen wir benachbarte Werte dazu."]
  ]},
  {paint:extend,paper:"meadow",lines:[
    [48,"Der Balken über vier ist am höchsten. Unten steht seine Wahrscheinlichkeit als Länge auf einer Skala von null bis eins. Der Strich markiert 90 Prozent."],
    [56,"Von den beiden Nachbarn nehmen wir jeweils den wahrscheinlicheren. Bei Gleichstand wählen wir den kleineren Wert zuerst. Jetzt kommt die Drei dazu.","(70 + 56) / 256 = 126 / 256"],
    [64,"Rechts wartet noch die Fünf mit 56 Mustern. Die Zwei links hat nur 28. Mit der Fünf landen wir bei 182 von 256.","3 ≤ X ≤ 5"],
    [72,"Zwei und sechs sind gleich wahrscheinlich. Die Zwei bringt uns auf 210 von 256, also gut 82 Prozent. Noch zu wenig.","2 ≤ X ≤ 5"],
    [80,"Mit der Sechs sind es 238 von 256. Die Zielmarke ist überschritten. Wir halten an. Beide Grenzen des Intervalls gehören dazu.","2 ≤ X ≤ 6"],
    [88,"Sogar die vier höchsten Balken zusammen reichen nicht aus. Deshalb kann in diesem Beispiel kein Bereich mit nur vier möglichen Trefferzahlen das Ziel erreichen."],
    [96,"Schon 90 Prozent von 256 wären 230,4 Muster. Einen Teil eines Musters können wir durch die Auswahl ganzer Trefferzahlen nicht einschließen."]
  ]},
  {paint:rows,paper:"linen",lines:[
    [104,"Noch eine Kontrolle von außen. Alle Trefferzahlen von zwei bis einschließlich sechs sind erfasst."],
    [112,"Außerhalb bleiben null und eins sowie sieben und acht. Die Randfälle null und acht haben jeweils genau ein Muster."],
    [120,"Für einen einzigen Keimling gibt es acht mögliche Plätze. Dasselbe gilt für eine einzige Lücke bei sieben Keimlingen. Zusammen bleiben 18 Muster draußen."],
    [128,"Das Gegenereignis liefert wieder 238 von 256, rund 92,97 Prozent. Mindestens 90 Prozent bedeutet hier etwas mehr als gefordert.","P(2 ≤ X ≤ 6) = 119/128"]
  ]},
  {paint:f=>forecast(f,true),paper:"night",lines:[
    [136,"Das Intervall ist festgelegt. Wir öffnen den ersten Kasten der Simulation und zählen die Keimlinge."],
    [144,"Zwei Treffer. Der kleinste zulässige Wert liegt genau auf der Grenze. Die Prognose trifft. Auch ein Ergebnis außerhalb wäre im Modell möglich gewesen."]
  ]},
  {paint:repeat,paper:"night",lines:[
    [152,"Jetzt hundert unabhängige Kästen, jedes Mal mit derselben vorab gewählten Prognose. In jedem Feld steht die Zahl der Keimlinge."],
    [160,"Ein Kreis bedeutet, dass die Zahl in unserem Intervall liegt. Ein Quadrat zeigt einen Kasten mit weniger als zwei oder mehr als sechs Keimlingen."],
    [168,"Hier liegen 91 von 100 Kästen im Bereich. Die Modellwahrscheinlichkeit beträgt weiterhin rund 92,97 Prozent. Keine konkrete Serie muss diese Zahl genau treffen."],
    [176,"Auch eine Serie mit weniger als 90 Treffern unter hundert Kästen ist möglich. Die Mindestchance ist eine Aussage über das Verfahren unter den Modellannahmen."]
  ]},
  {paint:other,paper:"tide",lines:[
    [185,"Beachte die Richtung der Rechnung. Wir beginnen beim angenommenen p und sagen etwas über die noch unbekannte Zahl der Keimlinge."],
    [193,"Bei zwei Treffern ist der beobachtete Anteil ein Viertel. Dieser Wert passt sogar noch zu unserer Prognose für p gleich ein halb."],
    [202,"Ob wir aus einer Beobachtung auf ein unbekanntes p schließen können, ist die umgekehrte Frage. Zwei bis sechs ist kein Intervall für p."],
    [210,"Vor der nächsten Aussaat muss wieder klar sein, was im Modell als bekannt gilt und welche Größe wir vorhersagen."]
  ]}
],{cover:10});
