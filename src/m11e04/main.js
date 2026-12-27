import { sequence } from "../../shared/math/stage/sequence.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { derivative } from "../../shared/math/models/derivative.js";
import { plane } from "../../shared/math/models/plane.js";
import { track } from "../../shared/math/core/motion.js";
import { tangentDial } from "../../shared/math/view/tangent-dial.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { curve } from "../../shared/math/view/plot.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const path=track([0,-.94],[7,-.71],[17,-.28],[21,0],[29,0],[37,.55],[45,.94]);
const grid=plane([-1.45,1.45],[-1.42,1.42],[22,53,303,287],true);
const power=n=>{
  const f=schoolPolynomial("x^"+n),d=derivative(f),dd=derivative(d);
  return {f:f.value,d:d.value,dd:dd.value,name:n===3?"f":"g",letter:n===3?"³":"⁴"};
};
const cubic=power(3),quartic=power(4);
const dial=a=>({ctx,p,m})=>{
  const x=m.at(path);
  tangentDial(ctx,p,grid,a.f,a.d,x,{name:a.name,stamp:a.name+"(x) = x"+a.letter,
    sign:a.dd(x),ghost:[-.85,-.56,-.27,0,.27,.56,.85].filter(q=>q<x-.15)});
};
function compare({ctx,p,m}){
  const u=m.range(0,20),x=2.2*u-1.1;
  for(const [j,a] of [cubic,quartic].entries()){
    const g=plane([-1.21,1.21],[-4.5,4.5],[58+370*j,76,275,231]);
    notation(ctx,p,[a.name+"′(x) =",j?4:3,pow("x",j+2)],196+370*j,34,{size:31});
    line(ctx,[g.point(-1.21,0),g.point(1.21,0)],p.ink,2.1);
    line(ctx,[g.point(0,-4.5),g.point(0,4.5)],p.ink,2.1);
    curve(ctx,g,a.d,p.grid,{width:5.7});
    for(const dir of [-1,1]){
      const start=dir<0?-1.1:0,end=Math.min(x,dir<0?0:1.1);
      if(end>start)curve(ctx,g,a.d,a.dd(dir)<0?p.other:p.mark,{width:5.5,start,end});
    }
    const v=a.d(x);
    dot(ctx,...g.point(x,v),8,p.glow,p.ink,3.2);
    label(ctx,j?"steigt  ·  steigt":"fällt  ·  steigt",196+370*j,359,{size:27,color:p.ink});
  }
}
function geometry({ctx,p,m}){
  for(const [j,a] of [cubic,quartic].entries()){
    const g=plane([-1.28,1.28],[-1.3,1.3],[65+366*j,65,257,260],true);
    const x=m.at(track([0,-1],[9,0],[13,0],[22,1]));
    line(ctx,[g.point(-1.28,0),g.point(1.28,0)],p.ink,2.4,[6,6]);
    line(ctx,[g.point(0,-1.3),g.point(0,1.3)],p.grid,2);
    curve(ctx,g,a.f,p.mark,{width:5});
    label(ctx,"x"+a.letter,192+366*j,35,{size:37,color:p.ink,face:"Fraunces"});
    const q=g.point(x,a.f(x));
    line(ctx,[g.point(x,0),q],p.other,3.7);
    dot(ctx,...q,7,p.glow,p.ink,2.1);
    label(ctx,j?"Tiefpunkt":"Wendepunkt",192+366*j,360,{size:29,color:p.ink});
  }
}
sequence([
  {paper:"linen",paint:dial(cubic),lines:[
    [0,"Befestige eine kurze Tangente am Graphen von x³. Die Messingnadel rechts zeigt dieselbe Richtung, immer von links nach rechts gelesen."],
    [8,"Links vom Ursprung steigt die Kurve. Trotzdem nimmt ihre Steigung ab. Die Tangente dreht sich im Uhrzeigersinn."],
    [18,"Fast waagerecht. Die Zahl f′ beschreibt die aktuelle Steigung. Das Vorzeichen von f″ verrät, in welche Richtung sich die Steigung verändert."],
    [23,"Genau bei null ist f′ null. Die Tangente liegt waagerecht. Auch f″ ist jetzt null."],
    [31,"Auf der rechten Seite nimmt die Steigung wieder zu. Die Nadel dreht in die andere Richtung."],
    [40,"Das ist der Wechsel, den wir suchen. Der Graph steigt auf beiden Seiten, aber seine Tangente ändert den Drehsinn."]
  ]},
  {paper:"tide",paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,["f(x) =",pow("x",3)],"Höhe"],
    [8,["f′(x) = 3",pow("x",2)],"Steigung"],
    [16,["f″(x) = 6x"],"Änderung von f′"],
    [25,["−    0    +"],"Vorzeichen von f″"]
  ]);},lines:[
    [50,"Überprüfe, was die Nadel gezeigt hat. Der Funktionswert f(x) ist die Höhe der dritten Potenz."],
    [58,"Einmal ableiten ergibt 3x². Eine Parabel. Die Werte der Steigung sinken bis null und wachsen danach wieder."],
    [66,"Noch einmal ableiten liefert 6x. So wie f′ das Wachstum von f beschreibt, beschreibt f″ das Wachstum von f′."],
    [75,"Links ist f″ negativ, also nimmt f′ dort ab. Das nennen wir rechtsgekrümmt oder konkav. Rechts ist f″ positiv, also nimmt f′ zu. Dort ist der Graph linksgekrümmt oder konvex."],
    [88,"Im Ursprung liegt ein Wendepunkt. Die zweite Ableitung liefert hier das Vorzeichen der Krümmung. Sie ist im Allgemeinen kein Maß für deren genaue Stärke."]
  ]},
  {paper:"clay",paint:dial(quartic),lines:[
    [99,"Ersetze x³ durch x⁴. Die Tangente beginnt diesmal mit negativer Steigung. Die Kurve fällt von links in eine Mulde."],
    [108,"Die Nadel richtet sich zur Waagerechten auf. Die Steigung ist noch negativ, wird aber größer. Die Kurve ist linksgekrümmt."],
    [119,"Bei null steht die Nadel wieder waagerecht. Wieder verschwinden sowohl die erste als auch die zweite Ableitung."],
    [128,"Rechts wandert sie weiter in derselben Drehrichtung. Die Steigung wird positiv und nimmt weiter zu."],
    [138,"Hier wechselt das Vorzeichen der ersten Ableitung. Aber die Krümmung behält ihre Richtung."]
  ]},
  {paper:"linen",paint({ctx,p,m}){mathLines(ctx,p,m,[
    [0,["g(x) =",pow("x",4)]],
    [6,["g′(x) = 4",pow("x",3)]],
    [12,["g″(x) = 12",pow("x",2)]],
    [20,["g″(0) = 0", "   ", "g″(x) > 0  für x ≠ 0"]]
  ]);},lines:[
    [148,"Auch hier sichern wir die Beobachtung rechnerisch. Ausgangspunkt ist die vierte Potenz."],
    [154,"Die Steigung ist 4x³. Sie wechselt bei null von negativ nach positiv. Der Graph hat dort einen Tiefpunkt."],
    [160,"Ihre Änderung ist 12x². Das Quadrat wird weder links noch rechts negativ."],
    [168,"Darum fehlt der Wechsel. Die Bedingung g″(0) = 0 liefert bei diesem Polynom nur eine Stelle, die wir untersuchen müssen."]
  ]},
  {paper:"night",paint:compare,lines:[
    [179,"Hier siehst du beide Steigungsgraphen. Links wandert der Punkt auf der Parabel 3x², rechts auf der Kurve 4x³."],
    [188,"In der Mitte treffen beide die Höhe null. Nur die linke Steigungskurve kehrt hier um."],
    [197,"Ein Extremum der Steigung mit Wechsel der Monotonie kennzeichnet in unseren Beispielen die Wende des Ausgangsgraphen."]
  ]},
  {paper:"meadow",paint:geometry,lines:[
    [205,"Zurück zu den ursprünglichen Kurven. Beide haben im Ursprung dieselbe Tangente. Links nähert sich der Graph von unten, rechts von oben."],
    [215,"Beide verlassen die Tangente nach oben. Nur die dritte Potenz wechselt hier die Seite."],
    [222,"Für die Wende zählt der Wechsel der Krümmung."]
  ]}
],{cover:135});
