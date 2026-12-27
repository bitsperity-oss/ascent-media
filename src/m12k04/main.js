import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { normal } from "../../shared/math/models/normal.js";
import { plane } from "../../shared/math/models/plane.js";
import { changeOfScale } from "../../shared/math/models/change-of-scale.js";
import { bell,normalFormula } from "../../shared/math/view/bell.js";
import { bellField } from "../../shared/math/scenes/bell-field.js";
import { chart } from "../../shared/math/view/chart.js";
import { densityFrame,densityRegion } from "../../shared/math/view/density-chart.js";
import { notation,parens,root,frac,pow } from "../../shared/math/view/notation.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { decimal } from "../../shared/math/view/plot.js";
import { group,label } from "../../shared/math/view/draw.js";

const field=bellField(),X=normal(40,3),change=changeOfScale(X),Z=change.Y;
const scale=plane([-10,10],[0,.48],[78,64,622,245]);
const zPlane=plane([-4,4],[0,.48],[78,66,622,245]);
function night({ctx,p,m}){
  const mean=m.at(track([0,-3],[8,2],[13,2],[20,0]));
  const sd=m.at(track([0,1.15],[9,1.15],[15,2.5],[22,1.16]));
  field(ctx,p,normal(mean,sd),m.reduced?0:m.t);
  label(ctx,"μ = "+decimal(mean,1)+"     σ = "+decimal(sd,2),380,378,{size:24,color:p.ink});
}
function shape({ctx,p,m}){
  const mu=m.at(track([0,0],[6,-4],[14,2],[30,2]));
  const s=m.at(track([0,1],[14,1],[22,2],[30,1]));
  const Y=normal(mu,s);
  densityFrame(ctx,p,scale,{dx:2,dy:.1});
  bell(ctx,p,scale,Y,{center:1,turns:m.range(16,19)});
  label(ctx,"μ = "+decimal(mu,1)+"     σ = "+decimal(s,2),700,40,{color:p.mark,size:28,align:"right"});
  label(ctx,"Gipfelhöhe ≈ "+decimal(Y.height(mu),4),380,370,{color:p.ink,size:26});
}
function formula({ctx,p,m,index}){
  const focus=index===1?"exponent":index>=2?"factor":"";
  normalFormula(ctx,p,{focus,y:136,size:43});
  if(index<3)notation(ctx,p,index===0?"σ > 0":index===1?["z =",frac("x − μ","σ")]:["f(μ) =",frac(1,["σ",root("2π")])],
    380,312,{size:39,ink:p.other});
  else group(ctx,{opacity:m.range(22,25)},()=>integralLine(ctx,p,
    [integral("−∞","∞",["exp",parens(["−",frac(pow("z",2),2)])],"z"),"=",root("2π")],
    380,308,{size:34,width:610,height:134,ink:p.other}));
}
function turns({ctx,p,m}){
  const sq=pow(parens("x − μ"),2);
  mathLines(ctx,p,m,[[0,["f′(x) = −",frac("x − μ",pow("σ",2)),"· f(x)"]],
    [8,["f″(x) =",frac([sq,"−",pow("σ",2)],pow("σ",4)),"· f(x)"]],
    [17,[sq,"=",pow("σ",2),"   ⇒   x = μ ± σ"]]],{size:35});
}
function origin({ctx,p,m}){
  const shift=Math.round(m.range(7,15)*400)/10;
  const T=changeOfScale(X,shift,1),b=T.interval(37,46);
  const g=plane([T.map(28),T.map(52)],[0,.18],[89,68,617,242]);
  densityFrame(ctx,p,g,{unit:"cm",marks:[28,31,34,37,40,43,46,49,52].map(T.map),dy:.05,size:21});
  bell(ctx,p,g,T.Y,{lo:b.lo,hi:b.hi,center:1});
  label(ctx,"Nullpunkt bei "+decimal(shift,1)+" cm",698,38,{color:p.mark,size:25,align:"right"});
  label(ctx,"von "+decimal(b.lo,1)+" bis "+decimal(b.hi,1),337,369,{color:p.ink,size:26});
}
function squeeze({ctx,p,m}){
  const c=1+m.range(3,18)*2,T=changeOfScale(X,40,c),b=T.interval(37,46);
  const g=plane([-12,12],[0,.48],[83,66,615,237]);
  chart(ctx,p,g,{dx:2,dy:.1,size:21,yTitle:"Dichte",xTitle:"z"});
  bell(ctx,p,g,T.Y,{lo:b.lo,hi:b.hi,center:1});
  label(ctx,"Teiler  "+decimal(c,2),690,41,{size:27,color:p.ink,align:"right"});
  label(ctx,"Breite  "+decimal(b.hi-b.lo,2)+"     Gipfel  ≈ "+decimal(T.Y.height(0),3),364,366,{color:p.mark,size:25});
}
function rule({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["z =",frac("x − μ","σ")],"zentrieren und teilen"],
    [7,"x = μ + σ z","Rückweg"],[11,"dx = σ dz","Breite"],
    [16,"φ(z) = σ · f(μ + σ z)","Höhe"]],{size:36});
}
function standard({ctx,p,m}){
  normalFormula(ctx,p,{standard:true,y:112,size:42});
  group(ctx,{opacity:m.range(5,8)},()=>integralLine(ctx,p,
    ["Φ(z) =",integral("−∞","z","φ(u)","u")],380,291,{size:41,ink:p.other,height:154}));
}
function interval({ctx,p,m,index}){
  chart(ctx,p,zPlane,{dx:1,dy:.1,size:22,yTitle:"Dichte φ",xTitle:"z"});
  const lo=index===1?-Infinity:-1,hi=2;
  bell(ctx,p,zPlane,Z,{lo,hi,center:.55});
  if(index===1)densityRegion(ctx,p,zPlane,Z,-Infinity,-1,{ink:p.mark,hatch:false,plot:false});
  const msg=index===0?"−1 ≤ Z ≤ 2":index===1?"Φ(2) − Φ(−1)":"P(−1 ≤ Z ≤ 2) ≈ 81,86 %";
  label(ctx,msg,380,370,{color:p.ink,size:28});
}
sequence([
  {paint:night,paper:"night",lines:[
    [0,"Über der Wiese spannt sich eine Linie. Sie wandert nach rechts. Ihre ganze Gestalt bleibt dabei gleich."],
    [8,"Jetzt breitet sie sich aus. Dabei sinkt ihr Gipfel. Wie kann eine hohe schmale Glocke genauso viel Fläche haben wie eine breite flache?"],
    [16,"Wir betrachten die Normalverteilung. Ihre Dichte hat zwei Regler. Der eine verschiebt sie, der andere verändert ihre Breite."]
  ]},
  {paint:shape,paper:"tide",lines:[
    [24,"Der griechische Buchstabe μ, gesprochen Mü, bezeichnet den Erwartungswert. Die Normaldichte ist symmetrisch zu der Senkrechten durch μ."],
    [32,"Beim Verschieben ändern sich alle Positionen um denselben Betrag. Die Abstände zur Mitte bleiben gleich. Auf jeder Seite liegt die Hälfte der Wahrscheinlichkeit."],
    [40,"σ, gesprochen Sigma, ist die Standardabweichung. Wird sie doppelt so groß, liegen die beiden Wendestellen doppelt so weit von der Mitte weg."],
    [48,"Die Gipfelhöhe halbiert sich beim Verdoppeln der Breite. Beim Zurückgehen verdoppelt sie sich wieder. Die gesamte Fläche bleibt eins."]
  ]},
  {paint:formula,paper:"clay",lines:[
    [56,"Die Formel bündelt beides. Die Abkürzung exp bedeutet e hoch dem gesamten Ausdruck in der Klammer. Sigma muss positiv sein."],
    [64,"Ziehe die Mitte ab und teile durch Sigma. Das Ergebnis zählt Standardabweichungen mit Vorzeichen. Durch das Quadrieren führen gleiche Abstände links und rechts zur selben Höhe."],
    [72,"In der Mitte steht im Exponenten null. Dort ist der Exponentialfaktor eins, sonst kleiner. Den Gipfel bestimmt also allein der Vorfaktor."],
    [80,"Für die Normierung nutzen wir hier einen Satz ohne Beweis. Das Gaußsche Integral über die unnormierte Standardglocke ist Wurzel aus zwei Pi."],
    [88,"Division durch diesen Wert macht die Fläche eins. Eine Streckung der Breite mit Sigma verlangt zusätzlich die Division der Höhe durch Sigma."]
  ]},
  {paint:turns,paper:"linen",lines:[
    [96,"Woher kennen wir die Wendestellen? Die Kettenregel liefert die erste Ableitung der Dichte. Vor μ ist sie positiv, dahinter negativ."],
    [104,"Noch einmal ableiten. Die Produktregel liefert den Beitrag minus f durch Sigma Quadrat und einen zweiten aus der Ableitung von f. Der gemeinsame Nenner ist Sigma hoch vier."],
    [112,"Die Dichte bleibt positiv. Das Vorzeichen der zweiten Ableitung hängt deshalb am Zähler. Seine Nullstellen liegen jeweils eine Standardabweichung von μ entfernt."],
    [120,"Dazwischen ist die zweite Ableitung negativ, außen positiv. Beide Stellen sind echte Krümmungswechsel. Ihr Abstand zur Mitte macht Sigma in der Zeichnung sichtbar."]
  ]},
  {paint:origin,paper:"meadow",lines:[
    [129,"Zurück zu Halmlängen. Wir betrachten ein neues Normalmodell mit Mittelwert 40 Zentimeter und Standardabweichung 3 Zentimeter. Uns interessiert der Bereich von 37 bis 46."],
    [137,"Zuerst verschieben wir den Nullpunkt um 40 Zentimeter. Die Form bleibt unverändert. Nur die Zahlen an den Messmarken wechseln."],
    [145,"Jetzt reicht unser Bereich von minus drei bis plus sechs Zentimeter relativ zur Mitte. Seine Breite ist immer noch neun Zentimeter."]
  ]},
  {paint:squeeze,paper:"night",lines:[
    [153,"Wir wollen statt Zentimetern Standardabweichungen zählen. Dazu ändern wir jetzt die Einheit auf der waagerechten Achse. Die Fläche wandert mit."],
    [161,"Beim Teilen der Breiten muss jede zugehörige Höhe mit demselben Teiler multipliziert werden. Sonst hätte dasselbe Ereignis plötzlich eine andere Wahrscheinlichkeit."],
    [169,"Am Ende teilen wir die Zentimeterwerte durch drei. Zugleich verdreifacht sich die Dichte. Aus minus drei wird minus eins, aus plus sechs wird plus zwei."]
  ]},
  {paint:rule,paper:"tide",lines:[
    [177,"In einem Schritt lautet die Umrechnung z gleich x minus μ, geteilt durch σ. Die neue Variable Z hat Erwartungswert null und Standardabweichung eins."],
    [185,"Auf dem Rückweg ist x gleich μ plus σ mal z. Ein Streifen der Breite dz auf der neuen Achse entspricht also der Breite σ mal dz auf der alten."],
    [193,"Darum ist die neue Höhe φ von z gleich σ mal der alten Höhe an der zugehörigen Stelle x. Höhe mal Breite bleibt für jeden Streifen gleich."]
  ]},
  {paint:standard,paper:"linen",lines:[
    [201,"Setze den Rückweg in die Formel ein. μ fällt in der Differenz weg, σ kürzt sich heraus. Für alle Normalverteilungen erhalten wir dieselbe Standardglocke."],
    [209,"Das kleine Phi bezeichnet hier ihre Dichte. Das große Phi bezeichnet die Verteilungsfunktion. Sie sammelt von ganz links bis zur Grenze z die Fläche auf."],
    [217,"Für Zahlenwerte verwenden wir eine Tabelle oder eine numerische Integration. Die Stammfunktion der Glocke lässt sich nicht durch elementare Funktionen ausdrücken."]
  ]},
  {paint:interval,paper:"meadow",lines:[
    [225,"Unsere Grenzen liegen eine Standardabweichung links und zwei rechts von der Mitte. Gesucht ist die Fläche von minus eins bis plus zwei."],
    [233,"Wir nehmen die gesamte Fläche links von zwei und ziehen die Fläche links von minus eins ab. Das ist großes Phi von zwei minus großes Phi von minus eins."],
    [241,"Numerisch sind das rund 0,97725 minus 0,15866. Im Modell liegen etwa 81,86 Prozent der Halme zwischen 37 und 46 Zentimetern."],
    [249,"Das ist eine Aussage des Modells. Die Normalglocke reicht sogar in den negativen Bereich, in dem eine reale Halmlänge unmöglich ist."],
    [256,"Prüfe bei echten Messungen, ob die Glocke gerade im betrachteten Bereich eine gute Näherung ist."]
  ]}
],{cover:4.7});
