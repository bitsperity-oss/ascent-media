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
  // Briefly remove the fifth bar. The best group of four cannot reach 90 %.
  const step=band.steps[index===5?3:Math.min(4,index)];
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
    [0,"Acht Samen im Gewächshaus. Jeder keimt im Modell unabhängig mit Chance 1/2. Wie viele keimen bis zum Stichtag?"],
    [8,"Lege vorab ein möglichst schmales Intervall ganzer Zahlen fest. Es soll X mit mindestens 90 % Wahrscheinlichkeit enthalten."],
    [16,"Ein solcher Bereich heißt Prognoseintervall. Die Chance p ist hier vorgegeben. Die Trefferzahl X kommt erst noch.","X ∼ B(8, 0,5)"]
  ]},
  {paint:mass,paper:"clay",lines:[
    [24,"Die mittlere und zugleich wahrscheinlichste Zahl ist hier vier. Für genau vier grüne Plätze unter acht gibt es 70 Möglichkeiten."],
    [32,"Acht Plätze mit je zwei Ausgängen ergeben 256 Muster. Bei unabhängigen Versuchen mit p = 1/2 sind sie gleich wahrscheinlich."],
    [40,"Mit der Vier allein träfen wir nur in rund 27 % der Fälle. Nehmen wir benachbarte Werte dazu."]
  ]},
  {paint:extend,paper:"meadow",lines:[
    [48,"Der höchste Balken steht über der Vier. Unten siehst du die Wahrscheinlichkeit als Länge. Ziel ist die Marke bei 90 %."],
    [56,"Nimm den wahrscheinlicheren Nachbarn. Bei Gleichstand zuerst den kleineren. Also kommt die Drei dazu.","(70 + 56) / 256 = 126 / 256"],
    [64,"Rechts wartet noch die Fünf mit 56 Mustern. Die Zwei links hat nur 28. Mit der Fünf landen wir bei 182 von 256.","3 ≤ X ≤ 5"],
    [72,"Zwei und sechs sind gleich wahrscheinlich. Die Zwei bringt uns auf 210 von 256, also gut 82 Prozent. Noch zu wenig.","2 ≤ X ≤ 5"],
    [80,"Mit der Sechs sind es 238 von 256. Die Zielmarke ist überschritten. Wir halten an. Beide Grenzen des Intervalls gehören dazu.","2 ≤ X ≤ 6"],
    [88,"Vier Balken erfassen höchstens 210 Muster. Die zwei Randbalken bei 2 und 6 sind gleich hoch. Einer davon zählt hier mit.","210 / 256 ≈ 82,03 %"],
    [96,"Für 90 % brauchen wir mindestens 231 ganze Muster. Fünf Werte reichen dafür, vier können es nicht.","0,9 · 256 = 230,4 < 238"]
  ]},
  {paint:rows,paper:"linen",lines:[
    [104,"Noch eine Kontrolle von außen. Alle Trefferzahlen von zwei bis einschließlich sechs sind erfasst."],
    [112,"Außerhalb bleiben null und eins sowie sieben und acht. Die Randfälle null und acht haben jeweils genau ein Muster."],
    [120,"Ein Keimling hat acht mögliche Plätze, eine einzelne Lücke ebenso. Mit ganz leer und ganz voll bleiben 18 Muster draußen."],
    [128,"Das Gegenereignis liefert wieder 238 von 256, rund 92,97 Prozent. Mindestens 90 Prozent bedeutet hier etwas mehr als gefordert.","P(2 ≤ X ≤ 6) = 119/128"]
  ]},
  {paint:f=>forecast(f,true),paper:"night",lines:[
    [136,"Das Intervall ist festgelegt. Wir öffnen den ersten Kasten der Simulation und zählen die Keimlinge."],
    [144,"Zwei Keimlinge. Die untere Grenze zählt mit. Die Prognose trifft. Auch ein Ergebnis außerhalb wäre möglich gewesen."]
  ]},
  {paint:repeat,paper:"night",lines:[
    [152,"Jetzt hundert unabhängige Kästen, jedes Mal mit derselben vorab gewählten Prognose. In jedem Feld steht die Zahl der Keimlinge."],
    [160,"Kreise zeigen Kästen im Bereich. Bei den Quadraten keimten weniger als zwei oder mehr als sechs Samen."],
    [168,"91 von 100 Kästen liegen im Bereich. Die Modellchance bleibt bei rund 92,97 %. Eine einzelne Serie kann davon abweichen."],
    [176,"Auch eine Serie mit weniger als 90 Treffern unter hundert Kästen ist möglich. Die Mindestchance ist eine Aussage über das Verfahren unter den Modellannahmen."]
  ]},
  {paint:other,paper:"tide",lines:[
    [185,"Beachte die Richtung der Rechnung. Wir beginnen beim angenommenen p und sagen etwas über die noch unbekannte Zahl der Keimlinge."],
    [193,"Bei zwei Treffern ist der beobachtete Anteil ein Viertel. Dieser Wert passt sogar noch zu unserer Prognose für p gleich ein halb."],
    [202,"Ob wir aus einer Beobachtung auf ein unbekanntes p schließen können, ist die umgekehrte Frage. Zwei bis sechs ist kein Intervall für p."],
    [210,"Vor der nächsten Aussaat muss wieder klar sein, was im Modell als bekannt gilt und welche Größe wir vorhersagen."]
  ]}
],{cover:10});
