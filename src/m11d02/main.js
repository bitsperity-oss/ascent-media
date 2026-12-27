import { sequence } from "../../shared/math/stage/sequence.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { polynomialRate,derivative } from "../../shared/math/models/derivative.js";
import { plane } from "../../shared/math/models/plane.js";
import { track } from "../../shared/math/core/motion.js";
import { secant } from "../../shared/math/models/rates.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { brushTrail } from "../../shared/math/view/brush-trail.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { line,box,dot,label } from "../../shared/math/view/draw.js";
import { frac,pow,parens,sub } from "../../shared/math/view/notation.js";
import { addRises } from "../../shared/math/view/add-rises.js";
import { mathLines } from "../../shared/math/view/math-lines.js";

const f=schoolPolynomial("3x²+x"),df=derivative(f),u=schoolPolynomial("3x²"),v=schoolPolynomial("x");
function rise(x,baseline){
  const pair=[u,v].map(g=>secant(g.value,x,x+1));
  return ({ctx,p,m})=>addRises(ctx,p,pair,{names:["3x²","x","3x² + x"],baseline,
    join:m.range(4,9),show:m.range(9,12)});
}
const D=g=>[sub("D","h"),g],L=sub("lim","h → 0");
const div=g=>frac(g+"(x + h) − "+g+"(x)","h");
const a=plane([-1.5,1.5],[-1,8.5],[142,27,535,145]);
const b=plane([-1.5,1.5],[-9,11],[142,218,535,146]);
const blue="#165077";
const brush=brushTrail(b,df.value,{ink:blue,width:7});
const position=track([0,-1.5],[6,-1],[9,-1],[15,-1/6],[20,-1/6],[25,0],[29,0],[36,1],[39,1],[42,1.5]);
function trace({ctx,p,m}){
  const x=m.at(position),y=f.value(x),s=df.value(x);
  for(const [grid,text,col,value] of [[a,"f",p.mark,y],[b,"f′",blue,s]]){
    label(ctx,text,59,grid.y(0)-29,{size:42,color:col,face:"Fraunces"});
    label(ctx,"≈ "+decimal(value,2),62,grid.y(0)+19,{size:24,color:col,max:106});
    line(ctx,[grid.point(grid.x0,0),grid.point(grid.x1,0)],p.ink,2.1);
    line(ctx,[grid.point(0,grid.y0),grid.point(0,grid.y1)],p.ink,1.5);
    for(let i=-1;i<=1;i++)line(ctx,[grid.point(i,.25),grid.point(i,-.25)],p.ink,3.8);
  }
  curve(ctx,a,f.value,p.mark,{width:5});
  const A=a.point(x,y),B=b.point(x,s);
  line(ctx,[A,B],p.ink,1.7,[5,6]);
  slopeLine(ctx,p,a,[x,y],s,{ink:p.other,width:3});
  dot(ctx,...A,7,p.mark,p.paper,2);
  brush(ctx,x,{scale:.42,angle:.67,tip:1-m.range(39,42)});
  box(ctx,317,178,126,36,p.paper,9);
  label(ctx,"x ≈ "+decimal(x,2),380,196,{size:24,color:p.ink});
}
const Q=parens("x + h"),square=pow("x",2);
sequence([
  {paint:rise(0,266),paper:"linen",lines:[
    [0,"Für f(x) = 3x² + x gehen wir von 0 bis 1. Der erste Summand steigt von 0 auf 3, der zweite von 0 auf 1."],
    [8,"Hänge die beiden Höhen aneinander. Zusammen sind das vier Einheiten Anstieg. Der waagerechte Schritt bleibt eins."],
    [16,"Beide Teile ändern sich während desselben Schritts. Die Steigungen addieren sich, weil sie denselben Nenner haben.","3/1 + 1/1 = (3 + 1)/1"]
  ]},
  {paint:rise(-1,133),paper:"tide",lines:[
    [26,"Gehe jetzt von −1 bis 0. Die erste Höhe nimmt um drei ab. Die zweite wächst immer noch um eins."],
    [35,"Beim Anlegen zeigt sich der Unterschied zwischen einer Länge und einer Änderung. Der zweite Pfeil macht einen Teil des ersten rückgängig."],
    [43,"Der Summengraph fällt insgesamt um zwei. Das ist die Steigung der Sekante. Was bleibt beim Verkleinern des Schritts?","−3 + 1 = −2"]
  ]},
  {paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,[...D("u"),"=",div("u")],"h ≠ 0"],
    [10,[...D("(c · u)"),"=",frac("c · u(x + h) − c · u(x)","h")]],
    [18,["=", "c ·",...D("u")],"c ist konstant"],
    [28,["(c · u)′(x) = c · u′(x)"],"Grenzwert"]
  ]);},paper:"clay",lines:[
    [53,"Wir nennen die Steigung zum festen Schritt h kurz D mit Index h. Alle Rechnungen gelten an derselben Stelle x."],
    [63,"Ersetze u durch c mal u. An beiden Stellen wird der Wert mit derselben Zahl c multipliziert."],
    [71,"Klammere c aus. Der Faktor bleibt vor dem Quotienten stehen. Ein negatives c kehrt die Richtung der Änderung um."],
    [81,"Wenn u bei x differenzierbar ist, nähert sich der Quotient u′(x). Der feste Faktor darf vor den Grenzwert. Das ist die Faktorregel."]
  ]},
  {paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,[...D("(u + v)"),"=",frac("u(x + h) + v(x + h) − u(x) − v(x)","h")]],
    [10,["=",div("u"),"+",div("v")]],
    [19,["=", ...D("u"),"+",...D("v")]],
    [28,[L,...D("(u + v)"),"= u′(x) + v′(x)"]]
  ]);},paper:"night",lines:[
    [92,"Setze jetzt eine ganze Summe ein. Der alte Wert wird vollständig abgezogen. Beide alten Summanden erhalten ein Minus."],
    [102,"Sortiere nach u und v. Teile jede einzelne Differenz durch denselben, von null verschiedenen Schritt."],
    [111,"Das ist die Rechnung zu den zwei Dreiecken. Sie gilt für positive und negative Schritte jeder zulässigen Größe."],
    [120,"Sind beide Teile bei x differenzierbar, existieren beide Grenzwerte. Nach der Summenregel für Grenzwerte ist ihre Summe die Ableitung der Summe."]
  ]},
  {paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,[...D(parens(square)),"=",frac([pow(Q,2),"−",square],"h")]],
    [9,["=",frac(["2xh +",pow("h",2)],"h"),"= 2x + h → 2x"]],
    [18,[...D("(x)"),"=",frac("x + h − x","h"),"= 1 → 1"]],
    [26,[...D("(c)"),"=",frac("c − c","h"),"= 0 → 0"]]
  ]);},paper:"linen",lines:[
    [132,"Die Bausteine für unser Beispiel sind klein. Zuerst x². Setze x + h in die ganze Potenz ein."],
    [141,"Die beiden Quadrate von x verschwinden. Nach Kürzen von h bleibt 2x + h. Im Grenzwert bleibt 2x."],
    [150,"Bei der Funktion x ist die Änderung gleich dem Schritt selbst. Die Steigung ist an jeder Stelle eins."],
    [158,"Und jede konstante Höhe hat die Änderung null. Eine senkrechte Verschiebung geht beim Ableiten verloren."]
  ]},
  {paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,["f(x) = 3",square,"+ x"]],
    [7,["f′(x) = 3 · 2x + 1 = 6x + 1"]],
    [15,["f(1) =",polynomialRate(f,1).value.number(),"   f′(1) =",polynomialRate(f,1).slope.number()]],
    [23,[...D("(f)"),"= 6x + 3h + 1"],"h ≠ 0"]
  ]);},paper:"meadow",lines:[
    [167,"Füge die Bausteine zusammen. Mit der Summenregel zerlegen wir. Mit der Faktorregel ziehen wir die Drei nach vorn."],
    [174,"Das Ergebnis 6x + 1 ist selbst eine Funktion. Sie ordnet jedem x die dortige Tangentensteigung zu."],
    [182,"Bei x = 1 hat der Graph die Höhe vier und die Steigung sieben. Zwei verschiedene Antworten auf zwei verschiedene Fragen."],
    [190,"Die Sekante von 0 nach 1 hatte doch Steigung vier. Setze x = 0 und h = 1 in den endlichen Quotienten ein. Erst für h gegen null verschwindet 3h."]
  ]},
  {paint:trace,paper:"linen",lines:[
    [202,"Oben wandert eine Tangente über die Parabel. Der untere Pinsel übernimmt jeweils ihre Steigung als Höhe."],
    [209,"Bei −1 fällt die Parabel steil. Die Tangente verliert fünf Einheiten pro waagerechter Einheit.","f′(−1) = −5"],
    [217,"Die Tangente wird waagerecht. Die Parabel hat hier ihr Minimum. Der untere Graph schneidet die Nulllinie.","6x + 1 = 0  ⇔  x = −1/6"],
    [226,"Am Ursprung ist die Parabel bereits wieder im Steigen. Der zweite Graph geht durch die Höhe eins.","f(0) = 0     f′(0) = 1"],
    [235,"Die Tangente wird immer steiler. Pro ganzer Einheit nach rechts steigt ihr Steigungswert um sechs."],
    [244,"Eine Parabel oben. Eine Gerade unten. Was wäre die nächste Spur?"]
  ]}
],{cover:239});
