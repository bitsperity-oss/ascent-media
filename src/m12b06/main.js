import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { line,box,dot,group,label } from "../../shared/math/view/draw.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,parens,notation } from "../../shared/math/view/notation.js";

const g=plane([0,3],[0,3],[48,51,290,290],true);
const inverse=x=>1/x;
function tile({ctx,p,m}){
  const u=m.at(track([0,.5],[9,1],[17,2],[24,2],[32,1]));
  coordinateWindow(ctx,p,g,{size:20});
  const v=1/u;
  box(ctx,g.x(0),g.y(v),u*g.sx,v*g.sy,p.other+"48",0,p.other);
  curve(ctx,g,inverse,p.mark,{start:.3333,width:4.7});
  dot(ctx,...g.point(u,v),8,p.glow,p.ink,3);
  notation(ctx,p,["x ·",frac(1,"x"),"= 1"],556,71,{size:41,width:306});
  label(ctx,"x ≈ "+decimal(u,3),556,173,{size:29,color:p.ink});
  label(ctx,"1/x ≈ "+decimal(v,3),556,236,{size:29,color:p.other});
  group(ctx,{opacity:m.range(15,21)},()=>{
    slopeLine(ctx,p,g,[u,v],-1/u**2,{ink:p.other,dash:[8,5]});
    label(ctx,"Steigung ≈ "+decimal(-1/u**2,4),556,332,{size:28,color:p.mark});
  });
}
function reciprocal({ctx,p,m}){
  const single=frac(1,"x"),next=frac(1,"x+h");
  mathLines(ctx,p,m,[
    [0,["r(x) =",single],"x ≠ 0"],
    [7,[frac([next,"−",single],"h")],"h ≠ 0, x + h ≠ 0"],
    [15,["=",frac("x − (x+h)","h · x · (x+h)")],"gemeinsamer Nenner"],
    [23,["=",frac("−1","x · (x+h)")],"−h durch h"],
    [31,["r′(x) = −",frac(1,pow("x",2))],"h → 0"]
  ],{size:35});
}
function inside({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[frac("u","v"),"= u · r(v)"],"v ≠ 0"],
    [9,[parens(frac(1,"v")),"′ = r′(v) · v′"],"Kettenregel"],
    [18,["= −",frac(1,pow("v",2)),"· v′"],"äußere Ableitung"],
    [25,["= −",frac("v′",pow("v",2))],"innerer Faktor"]
  ],{size:40});
}
function rule({ctx,p,m}){
  const sq=pow("v",2);
  mathLines(ctx,p,m,[
    [0,[parens(frac("u","v")),"′ =", "u′ ·",frac(1,"v"),"+ u ·",parens(frac(1,"v")),"′"]],
    [9,["=",frac("u′","v"),"−",frac("u · v′",sq)],"Kehrwertregel"],
    [18,["=",frac("u′ · v",sq),"−",frac("u · v′",sq)],"mit v erweitern"],
    [26,["=",frac("u′v − uv′",sq)],"Quotientenregel"]
  ],{size:37});
}
function hole({ctx,p,m}){
  const g=plane([-2,3],[-1,4],[53,44,303,303],true);
  coordinateWindow(ctx,p,g,{size:19});
  curve(ctx,g,x=>x+1,p.other,{width:5});
  const q=g.point(1,2);
  dot(ctx,...q,9,p.paper,p.other,3.8);
  if(m.t>23){
    group(ctx,{opacity:m.range(23,26)},()=>{
      line(ctx,[g.point(-2,1),g.point(3,1)],p.mark,4,[10,5]);
      dot(ctx,...g.point(1,1),9,p.paper,p.mark,3.5);
    });
  }
  const lines=[
    [0,["f(x) =",frac("x² − 1","x − 1")]],
    [8,["= x + 1     (x ≠ 1)"]],
    [16,["f′(x) =",frac("2x(x−1) − (x²−1)","(x−1)²")]],
    [24,["=",frac("(x−1)²","(x−1)²"),"= 1"]],
    [32,["x ≠ 1"]]
  ];
  mathLines(ctx,p,m,lines,{size:29,x:565,y:8,w:326,h:380});
}
sequence([
  {paint:tile,paper:"meadow",lines:[
    [0,"Halte den Flächeninhalt des Rechtecks bei eins. Wird seine Breite größer, muss die Höhe kleiner werden."],
    [8,"Die obere Ecke folgt dem Graphen von eins durch x. Doppelte Breite bedeutet halbe Höhe."],
    [16,"Bei Breite zwei ist die Höhe ein halb. Die Tangente fällt mit Steigung minus ein Viertel."],
    [24,"Je kleiner die positive Breite wird, desto stärker reagiert die Höhe. Wir brauchen die Ableitung des Kehrwerts."]
  ]},
  {paint:reciprocal,paper:"linen",lines:[
    [33,"Jetzt verlassen wir das Rechteck. Die Funktion eins durch x ist auch für negative x definiert. Nur null ist ausgeschlossen."],
    [40,"Nimm eine zweite Stelle x plus h. Auch sie muss ungleich null sein. Teile den Unterschied der beiden Kehrwerte durch h."],
    [48,"Bringe oben beide Brüche auf einen gemeinsamen Nenner. Achte auf das Minus vor der ganzen Klammer."],
    [56,"Übrig bleibt minus h. Weil h ungleich null ist, dürfen wir kürzen."],
    [64,"Für h gegen null geht der Nenner gegen x zum Quadrat. Das ist positiv. Die Ableitung ist daher auf beiden Ästen negativ.","r′(x) = −1/x²"]
  ]},
  {paint:inside,paper:"tide",lines:[
    [73,"Schreibe den Quotienten aus u und v als Produkt von u und dem Kehrwert von v. Beide Funktionen seien an der betrachteten Stelle differenzierbar."],
    [82,"Der Nennerwert v muss ungleich null sein. Die Kettenregel fordert zuerst die äußere Ableitung von r an genau diesem Wert."],
    [91,"Das ergibt minus eins durch v zum Quadrat. Nun kommt die innere Ableitung v Strich als Faktor dazu."],
    [98,"So steckt die Veränderung des Nenners im Zähler der neuen Ableitung.","(1/v)′ = −v′/v²"]
  ]},
  {paint:rule,paper:"linen",lines:[
    [106,"Zurück zum ganzen Produkt. Leite einmal den Zähler und einmal den Kehrwert des Nenners ab."],
    [115,"Setze die gerade gewonnene Regel ein. Hier entsteht das Minus zwischen den beiden Beiträgen."],
    [124,"Der zweite Bruch hat schon v zum Quadrat als Nenner. Erweitere den ersten Bruch mit v."],
    [132,"Lies den Zähler in der richtigen Reihenfolge. Ableitung oben mal unten, abzüglich oben mal Ableitung unten."],
    [141,"Die Stetigkeit von v hält den Nenner auch in einer kleinen Umgebung von null fern. Wo v selbst null ist, fehlt schon der Ausgangswert."]
  ]},
  {paint:hole,paper:"meadow",lines:[
    [151,"Untersuche x zum Quadrat minus eins, geteilt durch x minus eins. An der Stelle eins steht im Nenner null."],
    [159,"Zerlege die Differenz der Quadrate. Nach dem Kürzen bleibt die Gerade x plus eins, mit einer offenen Stelle."],
    [167,"Leite zur Kontrolle den ungekürzten Bruch ab. Die Ableitung des Nenners ist eins."],
    [175,"Im Zähler bleibt x zum Quadrat minus zweimal x plus eins. Der Quotient ist überall dort eins, wo er definiert ist."],
    [183,"Auch die Ableitung hat an der Stelle eins eine Lücke. Die ursprüngliche Funktion besitzt dort keinen Wert."],
    [190,"Erst wenn wir die Funktion selbst stetig ergänzen, entsteht die vollständige Gerade mit Steigung eins."]
  ]}
],{cover:20});
