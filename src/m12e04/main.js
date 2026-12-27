import { sequence } from "../../shared/math/stage/sequence.js";
import { snowRidge,snowLight } from "../../shared/math/material/snow-ridge.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { secantGap } from "../../shared/math/view/secant-gap.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { pow,frac,notation,sub,parens } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { signedRegion } from "../../shared/math/view/accumulation.js";

const edge=x=>218-49*Math.sin((x-310)/79)-35*Math.cos((x-310)/46);
const sky=snowLight(378),ridge=snowRidge(edge,{depth:1});
function mountain({ctx,m}){
  const c=m.at(track([0,5],[6,-57],[11,47],[16,0]));
  sky(ctx,m.reduced?0:m.t);
  ridge(ctx,0,c);
  const x=310,y=edge(x);
  line(ctx,[[x,y-112],[x,y+119]],"#fff2d6",2,[9,8]);
  line(ctx,[[x,y],[562,y]],"#fff2d6",2.5,[6,5]);
  dot(ctx,x,y+c,11,"#ffdf89","#193340",3);
  group(ctx,{opacity:m.range(4,7)},()=>{
    box(ctx,520,y-28,178,56,"#142937ef",15);
    label(ctx,"1 840 m",609,y,{color:"#fff8cb",size:30});
    dot(ctx,x,y,15,null,"#123847",3);
  });
  box(ctx,31,312,376,59,"#142937ef",13);
  label(ctx,"Messstelle     "+decimal(Math.round(1840-c))+" m",219,342,{size:29,color:"#fff2d6"});
}
const rows=(items,size=39)=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size});
const slope=frac("H(v) − H(u)","v − u");
function mean({ctx,p,m}){
  const amount=m.at(track([0,0],[6,0],[13,1],[32,1],[40,0]));
  const g=plane([0,6],[-.4,4.6],[100,39,560,251]);
  const f=x=>.5*x+.5+.55*(x-1)*(5-x);
  secantGap(ctx,p,g,f,1,5,{amount,contact:3,tangent:m.range(21,24),span:.56,project:true});
  for(const [x,name] of [[1,"u"],[5,"v"]]){
    line(ctx,[g.point(x,(1-amount)*(.5*x+.5)),g.point(x,-.45)],p.ink,1.8,[4,5]);
    label(ctx,name,g.x(x),310,{size:25,color:p.ink});
  }
  group(ctx,{opacity:m.range(21,24)},()=>label(ctx,"ξ",g.x(3),310,{size:26,color:p.ink}));
  const rule=m.t>32?"H′(ξ) = m":m.t>20?"R′(ξ) = 0":m.t>6?"R(x) = H(x) − L(x)":"H(x)     und     Sekante L(x)";
  notation(ctx,p,rule,380,359,{size:30});
}
function broken({ctx,p,m}){
  const g=plane([-3,3],[-1,4],[97,55,565,222]);
  coordinateWindow(ctx,p,g,{yTitle:"H"});
  for(const [a,b,y,ink] of [[-3,0,1,p.other],[0,3,1+2*m.range(3,8),p.mark]]){
    line(ctx,[g.point(a,y),g.point(b,y)],ink,5.2);
    dot(ctx,...g.point(0,y),8,p.paper,ink,3.8);
  }
  notation(ctx,p,"H′(x) = 0     für x ≠ 0",380,357,{size:32});
}
function panel(rows){
  return ({ctx,p,m})=>{
    const d=380/rows.length;
    rows.forEach(([t,parts],i)=>group(ctx,{opacity:t?m.range(t,t+2):1},()=>{
      integralLine(ctx,p,parts(p),380,10+(i+.5)*d,{size:38,height:d-11});
    }));
  };
}
const A=sub("A","a");
function result({ctx,p,m}){
  const g=plane([0,4],[-3,3],[82,42,588,226]);
  const f=x=>2-x,t=1+3*m.range(0,7);
  coordinateWindow(ctx,p,g,{xTitle:"t",yTitle:"f"});
  signedRegion(ctx,p,g,f,1,t,{zeros:[2]});
  curve(ctx,g,f,p.ink,{width:4.2});
  for(const x of [1,t]){
    line(ctx,[g.point(x,0),g.point(x,f(x))],p.ink,2,[7,5]);
    dot(ctx,...g.point(x,f(x)),6,p.glow,p.ink,2);
  }
  integralLine(ctx,p,[integral(1,4,"(2 − t)","t"),"=",evaluateAt(1,4,["2t −",frac(pow("t",2),2)])],380,347,{size:33,height:98});
}
sequence([
  {paint:mountain,paper:"night",lines:[
    [0,"Wie hoch beginnt der Grat? Aus den Steigungen kennen wir alle Höhenunterschiede. Schiebe das Profil versuchsweise nach oben und unten."],
    [7,"An einer bestimmten Stelle wurde eine Höhe von 1 840 Metern gemessen. Dieser eine Nagel verankert den ganzen Grat."],
    [15,"Genügt ein einziger Wert wirklich für jeden Graphen mit bekannter Ableitung? Dafür müssen wir klären, was beim Ableiten verloren geht."]
  ]},
  {paint:rows([[0,"F′(x) = f(x)","Stammfunktion"],[7,"(F + C)′ = f + 0","C ist fest"],
    [15,"G′(x) = f(x)","weitere Lösung"],[23,"H = G − F    ⇒    H′ = 0","Differenz"]],35),paper:"linen",lines:[
    [23,"F heißt Stammfunktion von f auf einem Intervall, wenn F dort die Ableitung f hat. An eingeschlossenen Rändern fordern wir Stetigkeit."],
    [30,"Jede Verschiebung von F um eine feste Zahl C liefert ebenfalls eine Stammfunktion. Die Ableitung einer Konstanten ist null."],
    [38,"Die schwierigere Richtung lautet so. Sei G irgendeine weitere Stammfunktion von f. Muss sie eine solche Verschiebung sein?"],
    [46,"Bilde die Differenz H gleich G minus F. Ihre Ableitung ist im Inneren überall null. Warum ist H dann konstant?"]
  ]},
  {paint:mean,paper:"meadow",lines:[
    [54,"Betrachte zuerst eine beliebige stetige Funktion H, innen differenzierbar. Verbinde ihre Werte bei u und v durch die gestrichelte Sekante L mit Steigung m."],
    [62,"Ziehe die Sekante an jeder Stelle von H ab. Der Abstand in senkrechter Richtung bleibt sichtbar. Die Restfunktion R hat an beiden Enden den Wert null."],
    [70,"R nimmt auf dem abgeschlossenen Stück ein Maximum und ein Minimum an. Wenn R irgendwo positiv ist, liegt ein Maximum im Inneren. Bei negativen Werten gilt das für ein Minimum."],
    [79,"Dort ist die Ableitung von R null. Ist R überall null, geht jede innere Stelle. Nenne eine passende Stelle ξ, gesprochen Xi."],
    [87,"Gib die Sekante zurück. Ihre Steigung m kommt überall hinzu. Die Tangente bei ξ und die Sekante sind deshalb parallel."]
  ]},
  {paint:rows([[0,["H′(ξ) =",slope],"Mittelwertsatz"],[9,"H′(ξ) = 0","für H = G − F"],
    [16,"H(v) = H(u)","u < v beliebig"],[23,"G(x) = F(x) + C","C = H(u)"]],35),paper:"tide",lines:[
    [96,"Das ist der Mittelwertsatz der Differentialrechnung. Für jedes solche Paar u kleiner v stimmt die mittlere Steigung mit mindestens einer inneren Tangentensteigung überein."],
    [105,"Zurück zu unserer Differenz H. Dort ist jede Tangentensteigung null, also auch die mittlere Steigung zwischen u und v."],
    [112,"Die Breite v minus u ist positiv. Der Zähler muss null sein. H hat an den beiden Stellen denselben Wert."],
    [119,"Da beide Stellen beliebig waren, ist H konstant. Die Steigungen bestimmen G bis auf ein festes C. Ein bekannter Punkt bestimmt C."]
  ]},
  {paint:broken,paper:"linen",lines:[
    [127,"Warum gehört das Wort Intervall dazu? Nimm aus der Zahlengeraden die Null heraus. Hebe nur die rechte Hälfte einer waagerechten Geraden an."],
    [135,"Überall, wo der neue Graph definiert ist, beträgt die Steigung null. Links ist H gleich eins, rechts gleich drei."],
    [143,"Zwischen einem linken und einem rechten Punkt fehlt die Null. Auf der ganzen Strecke gilt die Voraussetzung des Mittelwertsatzes nicht. Jede Seite hat ihre eigene Konstante."]
  ]},
  {paint:panel([[0,p=>[[A,"(x) ="],integral("a","x","f(t)","t",p.other)]],
    [7,p=>[[sub("A′","a"),"(x) = f(x) = F′(x)"]]],
    [15,p=>[[A,"(x) = F(x) + C"]]]]),paper:"meadow",lines:[
    [152,"Sei jetzt f stetig auf einem Intervall. Fixiere einen Anfang a. Die Integralfunktion sammelt von dort bis zur veränderlichen Grenze x."],
    [159,"Nach dem ersten Teil des Hauptsatzes ist ihre Ableitung f. Sie ist also selbst eine Stammfunktion. Sei F eine beliebige andere."],
    [167,"Aus dem gerade bewiesenen Satz folgt, dass die Integralfunktion gleich F plus eine Konstante ist. Ihr Startwert ist bekannt."]
  ]},
  {paint:panel([[0,p=>[[A,"(a) ="],integral("a","a","f(t)","t",p.other),"= 0"]],
    [7,p=>["0 = F(a) + C","⇒","C = −F(a)"]],
    [14,p=>[[A,"(x) = F(x) − F(a)"]]]]),paper:"linen",lines:[
    [175,"Gleiche Grenzen lassen keine Breite übrig. Die Integralfunktion nimmt bei a den Wert null an."],
    [182,"Setze x gleich a in F plus C ein. Die Konstante ist also genau der negative Anfangswert von F."],
    [189,"Damit haben wir eine Formel für jede obere Grenze im Intervall. Die Kenntnis einer einzigen Stammfunktion genügt."]
  ]},
  {paint:panel([[0,p=>[integral("a","b","f(t)","t",p.other),"=",evaluateAt("a","b","F(t)",p.mark)]],
    [7,p=>["= F(b) − F(a)"]],
    [14,p=>["(F(b) + C) − (F(a) + C) = F(b) − F(a)"]]]),paper:"tide",lines:[
    [197,"Nenne die obere Grenze b. Die eckige Klammer um F mit den beiden Grenzen ist ein kurzer Auftrag zum Einsetzen."],
    [204,"Setze zuerst die obere Grenze ein. Ziehe dann den gesamten Ausdruck der unteren Grenze ab. Auch b kleiner a ist erlaubt."],
    [211,"Benutzt du F plus C, taucht dasselbe C zweimal auf, einmal mit Plus und einmal mit Minus. Die Bilanz bleibt gleich."]
  ]},
  {paint:result,paper:"meadow",lines:[
    [219,"Prüfen wir das an der bekannten Geraden zwei minus t. Jetzt integrieren wir von eins bis vier. Im letzten Stück fällt die Kurve unter die Achse."],
    [227,"Eine Stammfunktion ist zweimal t minus t Quadrat halbe. Die Ableitung liefert tatsächlich zwei minus t."]
  ]},
  {paint:rows([[0,["F(4) − F(1) = 0 −",frac(3,2),"= −",frac(3,2)]],
    [8,["(0 + 7) −",parens([frac(3,2),"+ 7"]),"= −",frac(3,2)]],
    [16,[frac(1,2),"− 2 = −",frac(3,2)],"Flächenbilanz"]],36),paper:"linen",lines:[
    [235,"Bei vier erhalten wir null. Bei eins sind es drei Halbe. Oben minus unten ergibt also minus drei Halbe."],
    [243,"Hebe die Stammfunktion um sieben an. Die neuen Werte sind sieben und achteinhalb. Ihre Differenz ist dieselbe."],
    [251,"Zur Kontrolle am Bild. Das kleine Dreieck trägt ein Halb bei, das große minus zwei. Die Bilanz passt."],
    [258,"Für absolute Höhen brauchst du einen bekannten Punkt. Für Änderungen genügen die Steigungen."]
  ]}
],{cover:15});
