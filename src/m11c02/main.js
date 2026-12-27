import { sequence } from "../../shared/math/stage/sequence.js";
import { channel } from "../../shared/math/scenes/channel.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { polynomialRate } from "../../shared/math/models/derivative.js";
import { plane } from "../../shared/math/models/plane.js";
import { secant } from "../../shared/math/models/rates.js";
import { secantView } from "../../shared/math/view/rates.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { quotientPair } from "../../shared/math/view/quotient.js";
import { notation,parens,frac,pow,sub } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { book } from "../../shared/math/view/book.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";

const path=channel({maximum:8}),f=schoolPolynomial("2t²","t"),at=polynomialRate(f,1);
const S=f.value,D=h=>at.extended.value(1+h);
const axes={dx:.5,dy:2,xTitle:"t in s",yTitle:"s(t) in m",size:21};
const motion=track([0,0],[6,0],[13,1],[19,1],[27,2]);
const g=plane([0,2],[0,8],[66,51,279,237]),k=plane([-1,1],[0,8],[440,51,266,237]);
function water({ctx,p,m}){
  const t=m.at(motion);
  path(ctx,p,{time:t,place:S(t),marks:[0,1,2].filter(v=>v<=t).map(v=>[v,S(v)])});
}
function base({ctx,p,m,index}){
  const h=index===0?1:index===1?.5:-.5;
  const rate=secant(S,1,1+h);
  const a=plane([0,2],[0,8],[72,59,370,254]);
  chart(ctx,p,a,axes);curve(ctx,a,S,p.ink,{width:4});
  secantView(ctx,p,a,rate,{base:m.range(1,4),rise:m.range(4,7),through:m.range(7,10),pointNames:["A","B"]});
  label(ctx,"h = "+decimal(h)+" s",596,60,{size:31,color:p.ink});
  notation(ctx,p,frac([decimal(rate.v),"− 2"],decimal(h)),592,175,{size:40,width:220});
  label(ctx,decimal(rate.slope)+" m/s",597,294,{size:36,color:p.mark});
}
const diff=frac("s(1 + h) − s(1)","h");
function expand({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["D(h) =",diff],"h ≠ 0"],
    [10,["=",frac(["2",pow(parens("1 + h"),2),"− 2"],"h")],"einsetzen"],
    [20,["=",frac(["2 + 4h +",2,pow("h",2),"− 2"],"h")],"ausmultiplizieren"],
    [30,["=",frac(["h",parens("4 + 2h")],"h")],"ausklammern"]
  ]);
}
function cancel({ctx,p,m}){
  notation(ctx,p,["D(h) =",frac(["h",parens("4 + 2h")],"h")],380,89,{size:45});
  group(ctx,{opacity:m.range(3,6)},()=>notation(ctx,p,["= 4 + 2h",",","h ≠ 0"],380,230,{size:44,ink:p.mark}));
  if(m.t>9)label(ctx,"Bei h = 0 bliebe im ursprünglichen Bruch 0/0.",380,337,{size:28,max:662,color:p.other});
}
function pair(right){
  return ({ctx,p,m})=>{
    const distance=Math.round(1000*m.at(track([0,1],[6,1],[10,.5],[16,.5],[20,.1],[25,.1],[29,.01])))/1000;
    quotientPair(ctx,p,g,k,{f:S,a:1,h:(right?1:-1)*distance,extension:D,axes,
      ticks:{dx:.5,dy:2,xTitle:"h",yTitle:"D(h)",size:20},unit:" m/s"});
  };
}
function table({ctx,p,m}){
  const rows=[["|h| in s","D(−|h|)","D(|h|)","Fehler in m/s"]];
  for(const z of [.5,.1,.01,.001]){
    rows.push([decimal(z),decimal(at.secant(-z).number()),decimal(at.secant(z).number()),decimal(2*z)]);
  }
  book(ctx,p,rows,{h:57,y:25,weights:[1,1.05,1.05,1.44],show:i=>i<=1?1:m.stagger(i-2,3,2,1.4),
    color:(i,j)=>i&&j===3?p.mark:null});
  group(ctx,{opacity:m.range(10,12)},()=>notation(ctx,p,["|D(h) − 4| = 2|h|"],380,357,{size:33}));
}
function bound({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["|D(h) − 4| < ε", "⇔", "2|h| < ε"]],
    [10,["0 < |h| <",frac("ε",2)]],
    [20,[sub("lim","h → 0"),diff,"= 4"]]
  ]);
}
function limit({ctx,p}){
  quotientPair(ctx,p,g,k,{f:S,a:1,extension:D,limit:true,axes,
    ticks:{dx:.5,dy:2,xTitle:"h",yTitle:"D(h)",size:20},unit:" m/s"});
}
function definition({ctx,p,m}){
  notation(ctx,p,["s′(a) =",sub("lim","h → 0"),frac("s(a + h) − s(a)","h")],380,105,{size:43});
  line(ctx,[[42,201],[718,201]],p.grid,2.5);
  group(ctx,{opacity:m.range(2,4)},()=>{
    notation(ctx,p,["s′(1) = 4 m/s"],380,271,{size:42,ink:p.other});
    notation(ctx,p,["T(t) = 2 + 4(t − 1)"],380,349,{size:33,ink:p.mark});
  });
}
function moment({ctx,p,m}){
  const t=1+m.range(2,6)*.1;
  path(ctx,p,{time:t,place:S(t),marks:[[1,2]]});
  const x=62+636/8*2;
  line(ctx,[[x,83],[x,155]],"#ffda89",2.5,[5,6]);
  dot(ctx,x,116,6,"#ffda89","#122e2b",1.9);
}
sequence([
 {paper:"tide",paint:water,lines:[
   [0,"Eine Feder auf einem geraden Wasserlauf. Wir modellieren ihren Ort während der ersten zwei Sekunden mit der Regel aus Klasse 10.","s(t) = 2t²     ·     t in s, s(t) in m"],
   [9,"Das Bild läuft in Zeitlupe. Bei Sekunde eins zieht die Feder am zweiten Meter vorbei. Dieser Zeitpunkt bleibt im Folgenden fest."],
   [19,"Bei Sekunde zwei erreicht sie acht Meter. Über die letzte Sekunde hat sie sechs Meter zurückgelegt. Wie schnell war sie genau am zweiten Meter?"]
 ]},
 {paper:"linen",paint:base,lines:[
   [29,"A ist der feste Messpunkt. B liegt zunächst eine Sekunde später. Höhenänderung durch Zeitänderung gibt die Steigung der Verbindungsgeraden, der Sekante."],
   [39,"Verschiebe nur B. Bei einer halben Sekunde Abstand steigt der Ort von zwei auf viereinhalb Meter. Die mittlere Geschwindigkeit beträgt fünf Meter pro Sekunde."],
   [49,"B darf auch früher liegen. Nun sind beide Differenzen negativ. Die Sekante steigt trotzdem. Sie ergibt drei Meter pro Sekunde."],
   [59,"h ist die gerichtete Zeitänderung vom festen A zum beweglichen B. Nur h gleich null verbieten wir. Sonst hätten wir keine zwei Zeitpunkte."]
 ]},
 {paper:"tide",paint:expand,lines:[
   [69,"Diesmal betrachten wir den Differenzenquotienten selbst als Funktion des Abstands h. Wir rechnen mit Zahlenwerten in Metern und Sekunden."],
   [79,"Der feste Ort ist zwei. Beim zweiten Ort muss die ganze Summe eins plus h ins Quadrat."],
   [89,"Das Quadrat enthält zweimal h. Der Faktor zwei vor der Klammer macht daraus vier h. Die beiden konstanten Zweien heben sich auf."],
   [99,"Klammere das gemeinsame h im Zähler aus. Darin steckt, wie stark sich der Höhenunterschied mit dem Zeitabstand verkleinert."]
 ]},
 {paper:"night",paint:cancel,lines:[
   [109,"Nur weil h ungleich null ist, dürfen wir kürzen. Übrig bleibt der lineare Ausdruck vier plus zwei h."],
   [118,"Der vereinfachte Ausdruck lässt sich bei null auswerten. Der ursprüngliche Quotient hat dort aber immer noch eine Lücke, wie am ersten Steg."]
 ]},
 {paper:"linen",paint:pair(true),lines:[
   [128,"Wir zeichnen zwei Graphen. Links zeigt die Parabel den Ort zur Zeit t. Rechts gehört zu jedem Abstand h die Steigung der linken Sekante."],
   [138,"Bei h gleich ein Halb ist die linke Steigung fünf. Im rechten Bild hat der markierte Punkt deshalb Höhe fünf."],
   [148,"Nähere B dem festen Punkt. Die Sekante dreht sich. Rechts wandert die Markierung auf die offene Stelle bei vier zu."],
   [157,"Auch eine Hundertstelsekunde ist noch eine Spanne. Der Wert 4,02 ist eine mittlere Geschwindigkeit."]
 ]},
 {paper:"meadow",paint:pair(false),lines:[
   [165,"Jetzt wandert B von links auf A zu. Rechts im Steigungsgraphen startet die Markierung bei h gleich minus eins."],
   [175,"Bei h gleich minus ein Halb lesen wir drei ab. Der Abstand zur Vier ist genauso groß wie vorhin von rechts."],
   [185,"Beide Seiten führen zur selben Höhe. Unabhängig von der Seite bleibt der Punkt bei h gleich null offen."],
   [194,"Was macht aus den vielen einzelnen Messwerten eine Aussage für jede gewünschte Genauigkeit?"]
 ]},
 {paper:"tide",paint:table,lines:[
   [202,"Die Steigungen in Metern pro Sekunde kommen von unten und oben. Bei jedem Zeitabstand ist der Fehler doppelt so groß wie der Betrag von h, wenn wir die Zahlenwerte vergleichen."],
   [212,"Das gilt für sämtliche erlaubten h. Ziehe vier ab und nimm den Betrag. So verschwindet das Vorzeichen von h."]
 ]},
 {paper:"linen",paint:bound,lines:[
   [221,"Gib in Metern pro Sekunde eine beliebige positive Fehlerschranke Epsilon vor. Wann bleibt der Unterschied zur Vier kleiner?"],
   [231,"Jeder zulässige Zeitabstand mit Betrag unter dem halben Zahlenwert von Epsilon genügt. Die Zeitpunkte müssen im Modellbereich liegen."],
   [241,"Das beweist den gemeinsamen Grenzwert vier. Die Annäherung liefert einen Wert, obwohl der Bruch bei null undefiniert ist."]
 ]},
 {paper:"tide",paint:limit,lines:[
   [250,"Die Gerade durch A mit Grenzsteigung vier heißt Tangente. Im rechten Bild bleibt die Lücke des Quotienten sichtbar."]
 ]},
 {paper:"night",paint:definition,lines:[
   [257,"Existiert dieser endliche Grenzwert an einer inneren Stelle a, heißt er Ableitung an dieser Stelle. Wir schreiben s Strich von a."]
 ]},
 {paper:"meadow",paint:moment,lines:[
   [266,"Am zweiten Meter ist die Feder genau vier Meter pro Sekunde schnell. Schon die nächste Zehntelsekunde bringt 42 Zentimeter statt der linear geschätzten 40."]
 ]}
],{cover:139});
