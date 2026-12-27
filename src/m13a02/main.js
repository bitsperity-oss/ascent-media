import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { stonePass } from "../../shared/math/scenes/stone-pass.js";
import { line,group,label,arrow,dot,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { reflectGraph } from "../../shared/math/view/inverse.js";
import { testLine } from "../../shared/math/view/test-line.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,root,parens,frac } from "../../shared/math/view/notation.js";

const f=vertexForm(1,2,0),g=plane([-2,6],[0,11],[80,48,600,297]),pass=stonePass(g,f);
const level=track([0,9],[4,9],[12,4],[19,0],[22,0],[29,9],[33,9],[42,1],[49,4]);
function valley({ctx,p,m},ending=false){
  const y=ending?9:m.at(level),left=ending,right=!ending&&m.t>=29;
  const lights=f.intersections(y).filter(x=>left?x<=2:right?x>=2:true);
  pass.paint(ctx,p,{left:!right,right:!left,lights,veil:.16});
  const v=g.y(y);
  line(ctx,[[42,v],[718,v]],"#07272c8f",6);
  line(ctx,[[42,v],[718,v]],p.ink,2.4,[11,6]);
  box(ctx,255,14,250,51,"#09292cdf",19);
  label(ctx,"Höhe "+(Number.isInteger(y)?"":"≈ ")+decimal(y,1),380,39,{size:26,color:p.ink});
  for(const x of lights){
    const u=g.x(x),dx=x<2?-77:77,Y=v<109?v+39:v-43;
    box(ctx,u+dx-55,Y-22,110,44,"#102d2ade",13);
    label(ctx,"x "+(Number.isInteger(x)?"=":"≈")+" "+decimal(x,2),u+dx,Y,{color:p.mark,size:21,max:98});
    dot(ctx,u,v,8,p.mark,p.ink,2.3);
  }
}
const sq=t=>pow(parens([t,"− 2"]),2),inv=pow("f","−1");
function grow({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["2 ≤ a < b"],"Rechter Ast"],
    [7,["f(b) − f(a)","=",sq("b"),"−",sq("a")]],
    [14,["=",parens("b − a"),parens("b + a − 4")]],
    [22,["b − a > 0","  ","b + a − 4 > 0"]],
    [31,["f(b) > f(a)"],"Streng steigend"]
  ],{size:38});
}
function solve({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["y","=",sq("x")],"y ≥ 0"],
    [8,[root("y"),"= |x − 2|"],"Hauptwurzel"],
    [15,[root("y"),"= x − 2"],"x ≥ 2"],
    [22,["x = 2 +",root("y")],"Einziger Ort"],
    [31,[sq(parens(["2 +",root("y")])),"= y"]]
  ],{size:36});
}
const unit=plane([0,10],[0,10],[56,44,303,303],true);
const branch=Array.from({length:161},(_,i)=>{
  const x=2+Math.sqrt(10)*i/160;
  return unit.point(x,f.value(x));
});
function fold({ctx,p,m}){
  const k=m.range(7,16),x=m.at(track([0,5],[19,5],[26,2],[31,2],[39,4],[44,4],[49,5]));
  const y=f.value(x);
  coordinateWindow(ctx,p,unit,{dx:2,dy:2,size:21});
  reflectGraph(ctx,p,unit,branch,[x,y],{phase:k,faint:.96,halo:false});
  testLine(ctx,p,unit,y,[x],{phase:k,copy:true,r:6,ink:p.ink});
  const txt=(expr,h,ink=p.ink,size=34)=>notation(ctx,p,expr,574,h,{size,width:322,height:87,ink});
  const point=(a,b)=>(Number.isInteger(a)&&Number.isInteger(b)?"":"≈ ")+"("+decimal(a,1)+" | "+decimal(b,1)+")";
  txt(["f(u)","=",sq("u")],53,p.mark);
  txt(point(x,y),130,p.mark,38);
  group(ctx,{opacity:m.range(7,15)},()=>{
    arrow(ctx,[574,167],[574,219],p.ink,3.8,15);
    txt(point(y,x),263,p.other,38);
    txt([inv,"(u) = 2 +",root("u")],343,p.other);
  });
}
function domains({ctx,p,m}){
  const dx=m.range(6,14);
  for(const [x,a,name] of [[152,2,"Lage"],[608,0,"Höhe"]]){
    const ink=a?p.mark:p.other;
    const u=x+(760-2*x)*dx,y=175+125*dx+(a?-1:1)*52*Math.sin(Math.PI*dx);
    label(ctx,name,x,32,{size:25,color:ink});
    box(ctx,x-112,59,224,68,p.soft,17,ink);
    label(ctx,a?"x ≥ 2":"y ≥ 0",x,94,{color:ink,size:36,face:"Fraunces"});
    if(dx>0){ctx.save();ctx.globalAlpha*=m.range(6,7);
      line(ctx,[[x,127],[x,139],[u,y-34]],ink,2.7,[5,6]);
      box(ctx,u-112,y-34,224,68,p.paper,17,ink);
      label(ctx,a?"x ≥ 2":"y ≥ 0",u,y,{color:ink,size:36,face:"Fraunces"});ctx.restore();
    }
  }
  arrow(ctx,[282,94],[478,94],p.ink,3,14);
  notation(ctx,p,"f",380,54,{size:39});
  group(ctx,{opacity:m.range(15,18)},()=>{
    arrow(ctx,[282,300],[478,300],p.ink,3,14);
    notation(ctx,p,inv,380,352,{size:35});
    label(ctx,"Eingaben",152,366,{size:24,color:p.ink});
    label(ctx,"Ausgaben",608,366,{size:24,color:p.ink});
  });
}
function check({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["f",parens([inv,"(y)"]),"=",pow(parens(root("y")),2),"= y"],"y ≥ 0"],
    [8,[inv,parens("f(x)"),"= 2 +",root(sq("x"))]],
    [15,["= 2 + |x − 2| = x"],"x ≥ 2"],
    [22,["2 + |−1 − 2| = 5 ≠ −1"],"Links gesperrt"],
    [30,[[inv,"(9)"],"= 5 ≠",frac("1","f(9)"),"=",frac(1,49)]]
  ],{size:35});
}
sequence([
  {paint:f=>valley(f),paper:"night",lines:[
    [0,"Zwei Lichter markieren die Höhe neun. Die Höhenlinie überquert die Schlucht waagerecht. Links liegt die Stelle −1, rechts die Stelle 5."],
    [8,"Die Lichter sinken auf Höhe vier. Jetzt stehen sie bei null und vier. Ihr Abstand zur Mitte ist jeweils zwei.","y = (x − 2)²"],
    [16,"Am Talboden werden zwei Treffer zu einem. Eine negative Höhe kommt in diesem Modell gar nicht vor."],
    [23,"Zu jeder positiven Höhe gehören wieder zwei mögliche Orte. Unsere Frage lautet jetzt, wie man aus der Höhe einen Ort zurückgewinnt."],
    [30,"Wir behalten den Stein bei x = 2 und den rechten Hang. Links ist der Weg gesperrt. Eine Waagerechte trifft den erlaubten Hang nur noch einmal."],
    [40,"Einen einzelnen Treffer sehen wir im Bild. Wie beweisen wir das für alle Höhen, auch jenseits des Bildrands?"]
  ]},
  {paint:grow,paper:"linen",lines:[
    [50,"Wir wählen zwei beliebige erlaubte Orte. Der erste heißt a. Der zweite, b, liegt weiter rechts."],
    [57,"Wie groß ist die Höhendifferenz? Setze die beiden Stellen in die Funktionsgleichung ein und ziehe die erste Höhe von der zweiten ab."],
    [64,"Eine Differenz von Quadraten ist ein Produkt. Der erste Faktor misst den Abstand, beim zweiten addieren wir die verschobenen Stellen."],
    [72,"b ist größer als a. Außerdem ist b größer als zwei und a mindestens zwei. Also ist selbst am Rand b plus a größer als vier."],
    [81,"Beide Faktoren sind positiv. Weiter rechts heißt also immer höher. Strenge Monotonie schließt jeden doppelten Treffer aus."]
  ]},
  {paint:solve,paper:"meadow",lines:[
    [90,"Höchstens ein Treffer ist erst die halbe Antwort. Erreichen wir jede Höhe ab null? Wir suchen zu einem beliebigen y einen Ort."],
    [98,"Die Quadratwurzel bezeichnet die nichtnegative Lösung. Nach dem Quadrieren und Wurzelziehen bleibt daher zunächst ein Betrag."],
    [105,"Der rechte Hang beginnt bei zwei. Hier ist x minus zwei bereits nichtnegativ. Die Betragsstriche können entfallen."],
    [112,"Addiere zwei. Die gefundene Stelle liegt im erlaubten Bereich, denn eine Quadratwurzel wird nie negativ."],
    [121,"Einsetzen bestätigt die gewählte Höhe. Damit hat jede nichtnegative Höhe genau ein Urbild. Diese Zuordnung heißt bijektiv."]
  ]},
  {paint:fold,paper:"tide",lines:[
    [130,"Im Talbild war die Höhe gestaucht. Für eine Spiegelung brauchen wir jetzt gleich lange Einheiten. Die gestrichelte Diagonale hat die Gleichung y = x."],
    [137,"Wir klappen die Kurve um diese Diagonale. Der Treffpunkt und seine waagerechte Testlinie bewegen sich mit."],
    [146,"Aus (5 | 9) wird (9 | 5). Jede alte Höhe ist jetzt eine Eingabe. Die gedrehte Testlinie steht senkrecht und trifft die neue Kurve genau einmal."],
    [155,"Aus dem Talboden (2 | 0) wird (0 | 2). Der Rückweg beginnt bei der Eingabe null. Sein kleinster Ausgabewert ist zwei."],
    [162,"Bei der Stelle vier ist die Höhe selbst vier. Der Punkt (4 | 4) liegt auf der Spiegelachse und bleibt beim Klappen fest."],
    [171,"Die Buchstaben können wechseln. Entscheidend ist, welcher Wert hineingeht und welcher Wert herauskommt. Hier heißt die Eingabe jeweils u."]
  ]},
  {paint:domains,paper:"dusk",lines:[
    [180,"Für den rechten Hang ist die Definitionsmenge die Menge der Orte ab zwei. Die Wertemenge umfasst alle Höhen ab null."],
    [187,"Die erreichten Höhen wandern beim Rückweg auf die Eingabeseite. Jeder ursprünglich erlaubte Ort wird zur möglichen Ausgabe."],
    [196,"Bei der Umkehrfunktion ist die Definitionsmenge also durch y ≥ 0 beschrieben, die Wertemenge durch x ≥ 2."]
  ]},
  {paint:check,paper:"linen",lines:[
    [204,"Wir prüfen beide Richtungen. Aus der Höhe y gewinnen wir den Ort. Setzen wir ihn oben ein, kommt genau y wieder heraus."],
    [212,"Beginnen wir umgekehrt am Ort x, taucht nach der Rückrechnung die Wurzel aus einem Quadrat auf."],
    [219,"Weil der Ort rechts vom Stein oder am Stein liegt, ergibt zwei plus der Abstand zur Mitte wieder den Anfangsort."],
    [226,"Ein Start links bei −1 zeigt die Grenze. Über die Höhe neun führt uns der rechte Rückweg zum anderen Ort, zur Fünf."],
    [234,"Die hochgestellte minus eins bezeichnet bei f die Umkehrfunktion. Der Kehrwert des Funktionswerts bei neun wäre ein Neunundvierzigstel."]
  ]},
  {paint:f=>valley(f,true),paper:"night",lines:[
    [243,"Auch der linke Hang erlaubt eine Umkehrung. Dann liegt der Ort um den Wurzelabstand links vom Stein. Die Wahl der Eingabemenge entscheidet.","Für x ≤ 2 gilt x = 2 − √y   mit y ≥ 0"]
  ]}
],{cover:3});
