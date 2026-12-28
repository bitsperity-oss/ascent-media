import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { nonIncreasingPair } from "../../shared/math/models/ordered-pair.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,frac,pow } from "../../shared/math/view/notation.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { dot,line,label,group,box,arrow } from "../../shared/math/view/draw.js";

const rising=x=>.16*x**3+.44*x,other=schoolPolynomial("x³-3x");
const g=plane([-2.3,2.3],[-3,3],[70,55,606,278]);
const visit=track([0,[-1.85,.29]],[9,[-1.34,.83]],[16,[.22,1.9]],[23,[-.28,-.04]]);
function points(ctx,p,f,values,labels){
  coordinateWindow(ctx,p,g,{size:19,xTitle:"x",yTitle:f===rising?"":"f(x)"});
  curve(ctx,g,f,p.ink,{width:4.7});
  for(const [j,x] of values.entries()){
    const color=[p.other,p.mark,p.ink][j],a=g.point(x,f(x));
    line(ctx,[[g.x(-2.3),a[1]],a,[a[0],g.y(-3)]],color,2.1,[7,6]);
    dot(ctx,...a,8,color,p.paper,2.5);
  }
  for(const [j,x] of values.entries()){
    const color=[p.other,p.mark,p.ink][j],a=g.point(x,f(x));
    label(ctx,labels[j],a[0]+(j===0?-21:21),a[1]+(j===1&&f===rising?24:-21),{color,size:28,face:"Fraunces",halo:p.paper});
  }
}
function compare({ctx,p,m}){
  const pair=m.at(visit);
  points(ctx,p,rising,pair,["a","b"]);
  notation(ctx,p,"a < b    ⇒    f(a) < f(b)",226,29,{ink:p.mark,size:28});
}
const first=nonIncreasingPair(other.exact,-2,1),frames=[first];
for(let i=0;i<7;i++)frames.push(frames.at(-1).next());
function split({ctx,p,m}){
  const test=m.range(6,8),keep=m.range(16,19),{left,middle,right}=first;
  const [a,c,b]=[left,middle,right].map(pt=>pt.x.number());
  group(ctx,{opacity:test},()=>box(ctx,g.x(a),g.y(3),g.x(c)-g.x(a),278,p.other+"22"));
  group(ctx,{opacity:keep},()=>box(ctx,g.x(c),g.y(3),g.x(b)-g.x(c),278,p.mark+"29"));
  points(ctx,p,other.value,test?[a,b,c]:[a,b],["a","b","m"]);
  group(ctx,{opacity:keep},()=>line(ctx,[g.point(c,other.value(c)),g.point(b,other.value(b))],p.mark,3.8));
}
function ladder({ctx,p,m}){
  const x=v=>96+(v+2)*188;
  for(let i=0;i<frames.length;i++){
    const {left,right,span}=frames[i],a=x(left.x.number()),b=x(right.x.number()),y=57+i*39;
    group(ctx,{opacity:i?m.stagger(i-1,2.25,2,1):1},()=>{
      label(ctx,"I"+["₀","₁","₂","₃","₄","₅","₆","₇"][i],44,y,{size:24,color:p.ink});
      line(ctx,[[a,y],[b,y]],p.other,6.8);
      for(const q of [a,b])line(ctx,[[q,y-9],[q,y+9]],p.ink,2.6);
      if(i<5)label(ctx,i?"3/"+2**i:decimal(span.number()),716,y,{size:22,color:p.mark,align:"right"});
    });
  }
  group(ctx,{opacity:m.range(16,20)},()=>{
    const k=x(-.5);
    line(ctx,[[k,21],[k,354]],p.mark,2.8,[4,5]);
    label(ctx,"c",k,373,{size:31,color:p.mark,face:"Fraunces"});
  });
}
function local({ctx,p,m}){
  const g=plane([-1.9,1.9],[-1.6,1.6],[77,40,602,245]);
  const fn=x=>.6*x+.28*Math.sin(1.75*x);
  const a=-1.52+.95*m.range(3,10),b=1.32-.78*m.range(3,10);
  line(ctx,[g.point(-1.9,0),g.point(1.9,0)],p.ink,1.9,[6,6]);
  curve(ctx,g,fn,p.ink,{width:4});
  for(const [name,x,col] of [["l",a,p.other],["r",b,p.mark],["c",0,p.ink]]){
    const P=g.point(x,fn(x));
    if(x){
      line(ctx,[P,g.point(0,0)],col,3.5);
      arrow(ctx,[P[0],g.y(0)],P,col,3,11);
    }
    dot(ctx,...P,7.5,p.glow,col,2.8);
    label(ctx,name,P[0]+(x<0?-22:20),P[1]+(x<0?22:-22),{size:29,color:col});
  }
  notation(ctx,p,"l < c < r    ⇒    f(l) < f(c) < f(r)",380,337,{size:35,width:674});
}
const slope=frac("f(c + h) − f(c)","h");
sequence([
  {paint:compare,paper:"linen",lines:[
    [0,"Ein Höhenprofil steigt streng, wenn jede weiter rechts gelegene Stelle höher liegt. Wähle zwei beliebige Stellen a und b im selben Intervall."],
    [9,"Ist a kleiner als b, muss auch f(a) kleiner als f(b) sein. Keine zwei verschiedenen Stellen dürfen dieselbe Höhe haben."],
    [18,"Die Abstände spielen keine Rolle. Auch zwei dicht benachbarte Punkte müssen die Reihenfolge einhalten."],
    [26,"Einige passende Messpaare reichen als Beweis nie für eine ganze Kurve. Schon ein einziges Paar mit f(a) ≥ f(b) würde die Aussage widerlegen."]
  ]},
  {paper:"meadow",paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,["I   offenes Intervall"],"f differenzierbar"],
    [7,["f′(x) > 0"],"für jedes x in I"],
    [15,["a < b   ⇒   f(a) < f(b)"],"für alle a, b in I"]
  ]);},lines:[
    [36,"Was sagt die Tangente über die Monotonie? Unsere Funktion ist auf dem offenen Intervall I differenzierbar."],
    [43,"Die Steigung sei an jeder einzelnen Stelle positiv. Die Ableitungswerte dürfen verschieden klein sein."],
    [51,"Dann wächst die Funktion auf I streng. Wie gelangen wir von der Steigung an jedem Punkt zu zwei weit entfernten Höhen?"]
  ]},
  {paper:"tide",paint:split,lines:[
    [60,"Nehmen wir zum Widerspruch ein Paar mit f(a) ≥ f(b) an. Diese Beispielkurve zeigt nur die Verletzung. Sie erfüllt die Steigungsvoraussetzung nicht."],
    [69,"Halbiere das Intervall bei m. Wären beide Hälften in der richtigen Ordnung, dann wäre f(a) < f(m) < f(b). Genau das ist ausgeschlossen."],
    [78,"Mindestens eine Hälfte behält also die Verletzung. Hier steigt es bis zur Mitte insgesamt an. In der rechten Hälfte ist der Endwert kleiner als der Anfangswert."],
    [88,"Wähle eine verletzende Hälfte und halbiere wieder. Auch bei gleichen Höhen funktioniert das Argument, denn wir verlangen strenges Wachstum."]
  ]},
  {paper:"dusk",paint:ladder,lines:[
    [98,"Jede Zeile zeigt ein kleineres geschlossenes Intervall im vorherigen. Links bleibt der Funktionswert mindestens so groß wie rechts."],
    [106,"Nach n Schritten beträgt die Länge (b − a) geteilt durch 2ⁿ. Sie geht gegen null."],
    [116,"Die Vollständigkeit der reellen Zahlen sichert einen gemeinsamen Punkt c. Konkret ist c die kleinste obere Schranke der linken Enden."],
    [126,"Jedes rechte Ende ist eine obere Schranke aller linken Enden. Deshalb liegt c in jedem Intervall. Wegen der schwindenden Längen ist c eindeutig."]
  ]},
  {paper:"linen",paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,["c ∈ [a, b] ⊂ I", "   ", "f′(c) > 0"]],
    [9,[slope,"→ f′(c)"],"für h → 0"],
    [19,[slope,">",frac("f′(c)",2),"> 0"],"0 < |h| < δ"]
  ]);},lines:[
    [137,"Jetzt kommt die Voraussetzung zum Einsatz. Selbst wenn c ein Randpunkt des Startpaares ist, liegt es im offenen Intervall I."],
    [146,"Alle Differenzenquotienten mit festem Anfang c gehen für h gegen null zur positiven Ableitung f′(c)."],
    [156,"Wähle als Toleranz die halbe Ableitung. Dann sind innerhalb eines Abstands δ alle Quotienten für h ungleich null positiv. Von beiden Seiten."]
  ]},
  {paper:"clay",paint:local,lines:[
    [166,"Das Bild zeigt die von der positiven Ableitung verlangte Situation um c. Nimm jetzt ein geschachteltes Intervall kürzer als δ."],
    [175,"Liegt sein linkes Ende l links von c, ist der Schritt negativ. Damit der Quotient positiv ist, muss der Höhenunterschied negativ sein. Also f(l) < f(c)."],
    [185,"Rechts ist der Schritt positiv. Ebenso folgt f(c) < f(r). Liegt c selbst auf einem der beiden Enden, genügt der Vergleich mit dem anderen."],
    [195,"In jedem Fall ist f(l) kleiner als f(r). Genau diese Ordnung haben alle geschachtelten Paare verletzt. Ein Widerspruch."]
  ]},
  {paper:"meadow",paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,["f′ > 0    ⇒    f streng wachsend"]],
    [9,["f′ < 0    ⇒    f streng fallend"]],
    [17,["f(x) = ",pow("x",3),"  ⇒   f′(0) = 0"]],
    [25,["a < b   ⇒  ",pow("a",3),"<",pow("b",3)]]
  ]);},lines:[
    [204,"Die Annahme eines störenden Paars war falsch. Positive Steigung überall im Intervall reicht für strenges Wachstum."],
    [213,"Bei negativer Steigung betrachte −f. Dessen Ableitung ist positiv, also wächst −f streng. Das heißt, f fällt streng."],
    [221,"Und die Umkehrung? Auf dem Grat lag vor dem Gipfel schon eine waagerechte Tangente. Ähnlich bei der dritten Potenz."],
    [230,"Die dritte Potenz bewahrt jede strenge Reihenfolge, ist bei null aber waagerecht. Die Bedingung ist hinreichend. Sie ist nicht notwendig."]
  ]}
],{cover:85});
