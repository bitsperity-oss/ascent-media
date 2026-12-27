import { sequence } from "../../shared/math/stage/sequence.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { darboux } from "../../shared/math/models/darboux.js";
import { drawCells } from "../../shared/math/models/rims.js";
import { enclosure,bracket } from "../../shared/math/view/enclosure.js";
import { sampleBars } from "../../shared/math/view/sample-bars.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,sub,frac,parens,tint } from "../../shared/math/view/notation.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { sumSign } from "../../shared/math/view/sum.js";
import { cancellation } from "../../shared/math/view/cancellation.js";
import { line,group,label,box } from "../../shared/math/view/draw.js";

const f=schoolPolynomial("t²","t"),hill=schoolPolynomial("4t(1-t)","t");
const grid=plane([0,1],[0,1],[71,57,388,267]);
const board=enclosure(f,[0],grid,{xTitle:"t in min",yTitle:"Rate in l/min"});
const wide=enclosure(f,[0],plane([0,1],[0,1],[87,119,560,202]));
const counter=enclosure(hill,[.5],grid);
const U=sub("U","n"),O=sub("O","n");
function stairs({ctx,p,m,index}){
  const k=m.range(4,8),l=m.range(17,21),r=m.range(26,30);
  board.paint(ctx,p,4,{lower:l,upper:r,focus:k?2:-1,marks:false});
  const rows=[["t²",p.ink],[["Δt = ",frac(1,4)],p.ink],[[pow(parens(frac(2,4)),2),"=",frac(4,16)],p.other],
    [[pow(parens(frac(3,4)),2),"=",frac(9,16)],p.mark]];
  for(const [i,[q,color]] of rows.entries())group(ctx,{opacity:[1,k,l,r][i]},()=>{
    notation(ctx,p,q,606,52+i*89,{size:35,width:218,height:78,ink:color});
  });
  if(index>=2)line(ctx,[grid.point(.5,.25),grid.point(.75,.25)],p.other,5);
}
function volumes({ctx,p,index,m}){
  const n=4,s=board.paint(ctx,p,n,{marks:false,lower:1,upper:m.range(7,10),gap:m.range(17,20)});
  const rows=[["U₄","0 + 1 + 4 + 9",s.lower,p.other],["O₄","1 + 4 + 9 + 16",s.upper,p.mark]];
  for(const [i,[text,count,sum,ink]] of rows.entries())group(ctx,{opacity:i?m.range(7,10):1},()=>{
    label(ctx,text,607,53+125*i,{color:ink,size:30});
    notation(ctx,p,[frac(count,64),"=",frac(String(sum.total.n),String(sum.total.d))],607,112+125*i,{width:245,size:33,ink});
  });
  if(index>=2)notation(ctx,p,["O₄ − U₄ =",frac(1,4)],607,332,{width:234,size:33});
}
function sums({ctx,p,m}){
  for(const [i,[name,lower,term]] of [[U,0,"n − 1"],[O,1,"n"]].entries()){
    const color=i?p.mark:p.other;
    const y=111+i*171;
    group(ctx,{opacity:i?m.range(10,13):1},()=>{
      notation(ctx,p,[name,"="],144,y,{size:48,ink:color});
      sumSign(ctx,p,"k = "+lower,term,[pow(parens(frac("k","n")),2),"·",frac(1,"n")],444,y,{size:48,height:151,ink:color});
    });
  }
}
function align({ctx,p,m}){
  cancellation(ctx,p,["16","9","4","1","0"],{names:["O₄","U₄"],example:"Alle Beiträge in 1/64 Liter",
    shift:m.range(2,6),cross:m.range(7,12),result:"(16 − 0) / 64 = 1/4"});
}
function limits({ctx,p,index}){
  const n=[4,8,16,64,256][index],s=wide.paint(ctx,p,n,{gap:1,marks:false});
  label(ctx,"n = "+n,106,38,{size:28,color:p.ink});
  bracket(ctx,p,s,{x:433,y:34,width:409});
}
const parts=[[0,.5,1],[0,"1/3","2/3",1],[0,"1/3",.5,"2/3",1]];
const regions=parts.map(edges=>darboux(f,[0],edges));
function refine({ctx,p,index}){
  const both=index>=1,joined=index>=2;
  for(let i=0;i<2;i++){
    const g=plane([0,1],[0,1],[58+370*i,101,275,208]);
    const q=regions[(i?joined:both)?2:i],bound=i?q.upper:q.lower;
    const ink=i?p.mark:p.other;
    chart(ctx,p,g,{dx:.5,dy:.5,size:21});
    sampleBars(ctx,p,g,drawCells(bound),{ink});
    curve(ctx,g,f.value,p.ink,{width:3.4});
    label(ctx,(i?"Obersumme":"Untersumme")+" ≈ "+decimal(bound.total.number(),3),199+370*i,54,{color:ink,size:25});
  }
  if(index===3)notation(ctx,p,["U(P) ≤ U(R) ≤ O(R) ≤ O(Q)"],380,368,{size:31});
}
function hillView({ctx,p,m}){
  counter.paint(ctx,p,1,{lower:1,upper:m.range(8,11),marks:false});
  mathLines(ctx,p,m,[[0,"q(0) = q(1) = 0"],[8,["q",parens(frac(1,2))," = 1"]],[15,"0 ≤ I ≤ 1"]],{x:611,w:241,size:31,y:47,h:279});
}
function meaning({ctx,p,m}){
  notation(ctx,p,[U,"≤","I","≤",O],380,54,{size:42});
  integralLine(ctx,p,["I =",integral(tint(0,p.other),tint(1,p.other),tint(pow("t",2),p.mark),"t")]);
  group(ctx,{opacity:m.range(5,8)},()=>label(ctx,"Untergrenze     ·     Obergrenze     ·     Rate     ·     Zeit",380,337,{size:24,color:p.ink,max:688}));
}
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:40});
sequence([
  {paint:stairs,paper:"meadow",lines:[
    [0,"Eine Minute lang wächst die Zuflussrate mit dem Quadrat der vergangenen Zeit. Wir messen t in Minuten und q in Litern pro Minute.","q(t) = t²     0 ≤ t ≤ 1"],
    [8,"Teile die Minute in vier gleich lange Abschnitte. Sieh auf den dritten Streifen, von einer halben bis zu einer Dreiviertelminute."],
    [16,"Die Rate wächst auf dem ganzen Abschnitt. Der linke Rand liefert daher die kleinste Höhe, ein Viertel."],
    [25,"Am rechten Rand ist die Höhe neun Sechzehntel. In diesem Viertel der Minute bleibt die Rate zwischen beiden Höhen."],
    [33,"Jede Höhe mal die Breite ein Viertel gibt einen Beitrag in Litern. Der echte Beitrag liegt zwischen vier und neun Vierundsechzigsteln."]
  ]},
  {paint:volumes,paper:"meadow",lines:[
    [42,"Nimm auf jedem Streifen die kleinste Höhe und addiere die Rechteckflächen. Unsere Untersumme beträgt 14 Vierundsechzigstel Liter."],
    [50,"Aus den jeweils größten Höhen entsteht die Obersumme. Sie ist 30 Vierundsechzigstel Liter groß."],
    [59,"Zwischen den Treppen liegen vier schmale Rechtecke. Ihre Gesamtfläche misst, wie viel Spielraum beide Schranken noch lassen."],
    [67,"Die Differenz ist ein Viertelliter. Die wahre Menge kann von jeder der beiden Schranken höchstens so weit abweichen."]
  ]},
  {paint:align,paper:"linen",lines:[
    [75,"Schreibe die Beiträge von rechts nach links. Rückt die zweite Reihe um einen Platz weiter, liegen gleiche Werte direkt untereinander."],
    [83,"Die drei inneren Höhen treten einmal mit Plus und einmal mit Minus auf. Nur die beiden äußeren bleiben."]
  ]},
  {paint:sums,paper:"tide",lines:[
    [91,"Jetzt teilen wir in n gleich lange Streifen. Die Breite ist eins durch n. Der linke Rand des ersten Streifens hat die Nummer null."],
    [99,"Der letzte linke Rand hat die Nummer n minus eins. Die Höhe ist das Quadrat der Stelle k durch n."],
    [107,"Die rechten Ränder beginnen bei eins und enden bei n. Alle Höhen dazwischen kommen in beiden Summen vor."]
  ]},
  {paint:rows([[0,[O,"−",U]],[6,["=",frac(1,"n"),"·",parens([pow(parens(frac("n","n")),2),"−",pow(parens(frac(0,"n")),2)])]],
    [14,["=",frac(1,"n"),"· (1 − 0)"]],[21,["=",frac(1,"n")," → 0"]]]),paper:"linen",lines:[
    [115,"Ziehe die Untersumme von der Obersumme ab. Die gemeinsame Streifenbreite lässt sich ausklammern."],
    [121,"Wie bei vier Streifen heben sich alle gemeinsamen Werte weg. Eine Höhe rechts bei eins und eine links bei null bleiben."],
    [129,"Setze beide Höhen ein. Der Unterschied der Höhen ist eins, der Unterschied der Summen ein n-tel."],
    [136,"Jede noch so kleine positive Vorgabe wird unterschritten, sobald n größer als ihr Kehrwert ist."]
  ]},
  {paint:limits,paper:"meadow",lines:[
    [144,"Die gelbe Strecke oben reicht von der Untersumme bis zur Obersumme. Unten siehst du die zugehörigen Treppen."],
    [150,"Halbieren wir die Breite, halbiert sich die Lücke."],
    [156,"Bei sechzehn Streifen beträgt der Abstand ein Sechzehntel."],
    [162,"Bei 64 Streifen ist die Lücke im Bild kaum noch zu erkennen."],
    [168,"Aber ein immer kleinerer Abstand allein garantiert keinen gemeinsamen Grenzwert. Beide Zahlen könnten zusammen davonlaufen."]
  ]},
  {paint:refine,paper:"linen",lines:[
    [177,"Vergleiche sogar verschiedene Einteilungen. Links verwenden wir die Untersumme für Hälften, rechts die Obersumme für Drittel."],
    [185,"Füge links die Drittelgrenzen ein. In jedem kleineren Abschnitt kann das Minimum nur gleich bleiben oder steigen. Die Untersumme sinkt also nie."],
    [194,"Füge rechts die Mitte ein. Die Maxima können dabei nur gleich bleiben oder sinken. Beide Seiten nutzen jetzt dieselbe feinere Teilung R."],
    [203,"In jedem feinen Streifen liegt das Minimum unter oder auf dem Maximum. Daher liegt jede Untersumme unter oder auf jeder Obersumme, auch bei verschiedenen Teilungen."]
  ]},
  {paint:rows([[0,"I = sup { U(P) }"],[8,["U(P) ≤ I ≤ O(Q)"]],[17,["0 ≤ I −",U,"≤",frac(1,"n")]],
    [25,["0 ≤",O,"− I ≤",frac(1,"n")]]]),paper:"tide",lines:[
    [213,"Die Untersummen haben eine kleinste obere Schranke I. Sie heißt Supremum. Ihre Existenz folgt aus der Vollständigkeit der reellen Zahlen."],
    [221,"Jede Obersumme ist eine obere Schranke und daher mindestens so groß wie I. I selbst liegt über oder auf jeder Untersumme."],
    [230,"Bei n gleichen Streifen ist der Abstand von der Untersumme zu I höchstens ein n-tel."],
    [238,"Dasselbe gilt von I zur Obersumme. Beide Folgen streben gegen I. Für eine zweite Zahl dazwischen ist bei beliebig kleinen Lücken kein Platz."]
  ]},
  {paint:meaning,paper:"linen",lines:[
    [247,"Diesen gemeinsamen Wert nennen wir das bestimmte Integral von t Quadrat von null bis eins. Das lange Zeichen erinnert an eine Summe."],
    [255,"Unten steht der Anfang der Zeit, oben das Ende. Dahinter stehen die Rate und das Zeichen dt für die Integrationsvariable."],
    [263,"Die Rate in Litern pro Minute wird über Minuten summiert. Das Ergebnis ist hier eine Wassermenge in Litern. Den genauen Wert berechnen wir noch."]
  ]},
  {paint:hillView,paper:"meadow",lines:[
    [273,"Ein letzter Test mit einer anderen Rate. Sie steigt und fällt wieder. Bei einem einzigen Streifen ergeben beide Randwerte null.","q(t) = 4t(1 − t)"],
    [281,"Das Maximum liegt aber innen. Bei einer halben Minute beträgt es eins. Eine Obersumme aus den Endwerten würde es verfehlen."],
    [289,"Für eine stetige Kurve nimm auf jedem Teilintervall das wirkliche Minimum und Maximum. Der erste grobe Einschluss reicht hier von null bis eins."],
    [298,"Erst wenn die Lücke beliebig klein werden kann, ist die Zahl zwischen allen unteren und oberen Summen eindeutig bestimmt."]
  ]}
],{cover:36});
