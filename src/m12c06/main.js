import { sequence } from "../../shared/math/stage/sequence.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { newton } from "../../shared/math/models/newton.js";
import { newtonTrace } from "../../shared/math/view/newton.js";
import { chart } from "../../shared/math/view/chart.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve } from "../../shared/math/view/plot.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sub,frac,pow,parens } from "../../shared/math/view/notation.js";
import { ridgeline } from "../../shared/math/material/ridgeline.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { slopeLine } from "../../shared/math/view/rates.js";

const f=schoolPolynomial("x³−5"),step=newton(f),a=step(2),b=step(a.next);
const g=plane([.75,2.38],[-5,6],[0,0,760,400]);
const sky=ridgeline(g,f.value,{seed:870,sun:[139,72],air:"#718a89"});
function mountain({ctx,p,m}){
  sky(ctx,m.reduced?0:m.t);
  const A=g.point(2,3),B=g.point(a.next.number(),0);
  for(const [ink,w] of [["#13262b",7],["#fff3d8",3]])
    line(ctx,[[0,g.y(0)],[760,g.y(0)]],ink,w);
  const k=m.range(6,12);
  for(const [ink,width] of [["#15282c",9],["#7bebe4",4]])
    slopeLine(ctx,p,g,[2,3],12,{progress:k,ink,width});
  dot(ctx,...A,10,"#fff4bd","#222d33",3);
  group(ctx,{opacity:m.range(12,15)},()=>{
    dot(ctx,...B,11,"#74e3d8","#162827",3);
    dot(ctx,...g.point(Math.cbrt(5),0),8,"#ffdf89","#162827",3);
  });
  box(ctx,234,316,292,60,"#152b30eb",19);
  label(ctx,"f(x) = x³ − 5",380,346,{color:"#fff5cc",size:35,face:"Fraunces"});
}
function zoom(s,range,vertical,dx,dy){
  const grid=plane(range,vertical,[98,54,568,272]);
  return ({ctx,p,m})=>{
    chart(ctx,p,grid,{dx,dy,yTitle:"f(x)",xTitle:"x",size:21});
    line(ctx,[grid.point(grid.x0,0),grid.point(grid.x1,0)],p.ink,2.8);
    curve(ctx,grid,f.value,p.mark,{width:5});
    newtonTrace(ctx,p,grid,f,s,{tangent:m.range(.3,4),walk:m.range(5,9),back:m.range(13,17)});
    const text=s===a?["x = 2","T(1,75) = 0","f(1,75) = 0,359375"]:
      ["x = 1,75","x neu ≈ 1,710884","f(x neu) ≈ 0,007973"];
    label(ctx,text[m.t<9?0:m.t<17?1:2],661,28,{align:"right",color:p.other,size:26,max:400});
  };
}
function failure({ctx,p,m}){
  const grid=plane([-1,2.3],[-7,6],[91,35,582,297]);
  coordinateWindow(ctx,p,grid,{dx:.5,dy:2});
  curve(ctx,grid,f.value,p.mark,{width:5});
  newtonTrace(ctx,p,grid,f,step(0),{tangent:m.range(1,5)});
  label(ctx,"T(x) = −5",grid.x(1.7),grid.y(-5)-24,{size:26,color:p.other});
  label(ctx,"x³ − 5",grid.x(1.47),grid.y(4),{size:27,color:p.mark});
}
const h=schoolPolynomial("x³−2x+2"),cycle=newton(h);
function loop({ctx,p,m}){
  const grid=plane([-2.2,1.8],[-2,3],[90,42,584,303]);
  coordinateWindow(ctx,p,grid,{dx:.5,dy:1});
  curve(ctx,grid,h.value,p.mark,{width:4.7});
  for(const [i,t] of [1,9,17].entries())if(m.t>=t){
    const c=m.after(t);
    const old=i<2?1-.7*c.range(7,8):1;
    group(ctx,{opacity:old},()=>newtonTrace(ctx,p,grid,h,cycle(i%2),{
      tangent:c.range(0,2),walk:c.range(2,4.5),back:c.range(4.5,6.6),ink:i%2?p.ink:p.other}));
  }
  label(ctx,"x³ − 2x + 2",299,163,{size:26,color:p.mark});
}
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:41});
const x=sub("x","n"),z=sub("x","n + 1"),y=["f",parens(x)],d=["f′",parens(x)];
sequence([
  {paint:mountain,paper:"night",lines:[
    [0,"Wo trifft der goldene Grat die waagerechte Linie? Im Modell suchen wir die positive Zahl, deren dritte Potenz fünf ist."],
    [7,"Am hellen Punkt legen wir eine Gerade an. Dort hat sie genau die Steigung des Grats. Es ist die Tangente."],
    [14,"Zwei nahe Punkte auf der Achse. Die Tangente trifft die Achse etwas weiter rechts als der Grat. Nutzen wir ihren Treffer als nächsten Versuch."]
  ]},
  {paint:zoom(a,[1.5,2.1],[-2,4],.1,1),paper:"meadow",lines:[
    [22,"Vergrößern wir den Ausschnitt. Bei x gleich zwei beträgt der Funktionswert drei. Die Steigung ist zwölf.","f′(x) = 3x²"],
    [29,"Folge der Tangente bis zur Höhe null. Um drei Einheiten hinunterzukommen, muss man ein Viertel nach links gehen."],
    [36,"Die Gerade trifft bei 1,75. Gehe nun senkrecht zurück zur Kurve. Deren Punkt liegt noch über der Achse."],
    [43,"Der neue Funktionswert ist schon wesentlich kleiner als drei. Wie bekommen wir den nächsten Treffpunkt ohne Zeichnung?"]
  ]},
  {paint:rows([[0,"T(u) = 3 + 12 · (u − 2)","Tangente"],
    [7,"0 = 3 + 12 · (u − 2)","Achse"],[14,["u − 2 = ",frac("−3",12)],"durch 12"],
    [22,["u = 2 − ",frac(3,12)," = 1,75"],"erste Näherung"]]),paper:"linen",lines:[
    [51,"Nenne die laufende Stelle u. Die Tangentenhöhe ist die bekannte Höhe drei plus Steigung mal waagerechte Änderung."],
    [58,"An der Achse hat die Gerade die Höhe null. Gesucht ist u, also die Stelle, an der die Tangente verschwindet."],
    [65,"Ziehe drei ab und teile durch die Steigung. Das Ergebnis ist die Änderung der Stelle, also eine gerichtete Strecke."],
    [73,"Addiere die Änderung zum alten Wert. So entsteht aus dem Startwert zwei die erste verbesserte Näherung."]
  ]},
  {paint:rows([[0,["T(u) =",y,"+",d,parens(["u −",x])]],[9,["0 =",y,"+",d,parens([z,"−",x])]],
    [18,[z,"−",x,"= −",frac(y,d)]],[27,[z,"=",x,"−",frac(y,d)]]]),paper:"tide",lines:[
    [82,"Jetzt benutzen wir einen beliebigen bisherigen Wert x mit Index n. Dort kennen wir Höhe und Ableitung."],
    [91,"Den Schnitt der Tangente mit der Achse nennen wir x mit Index n plus eins. Setze ihn ein und die Tangentenhöhe auf null."],
    [100,"Schiebe die bekannte Höhe auf die andere Seite und teile durch die Steigung. Das geht nur, wenn die Steigung nicht null ist."],
    [109,"Addiere die alte Stelle. Damit ist der Newton-Schritt hergeleitet. Funktionswert und Ableitung gehören beide zur bisherigen Stelle.","f′(xₙ) ≠ 0"]
  ]},
  {paint:rows([[0,["f(x) = ",pow("x",3)," − 5       f′(x) = 3",pow("x",2)]],
    [8,[z,"=",x,"−",frac([pow(x,3),"− 5"],["3",pow(x,2)])]],
    [17,[sub("x",2),"= 1,75 −",frac("0,359375","9,1875")]],
    [26,[sub("x",2),"=",frac(503,294),"≈ 1,710884"]]]),paper:"linen",lines:[
    [118,"Für unsere dritte Wurzel setzen wir die konkrete Funktion und ihre Ableitung ein."],
    [126,"Im Zähler steht die gesamte Abweichung von fünf. Der Nenner ist dreimal das Quadrat der alten Stelle."],
    [135,"Bei 1,75 ist der Zähler 0,359375 und der Nenner 9,1875. Ziehe ihren Quotienten von 1,75 ab."],
    [144,"Der zweite Näherungswert liegt bei ungefähr 1,710884. Für den nächsten Schritt behalten wir möglichst viele Stellen."]
  ]},
  {paint:zoom(b,[1.68,1.77],[-.3,.6],.01,.1),paper:"meadow",lines:[
    [153,"Noch näher. Tangente und Kurve sind jetzt auf einem kurzen Stück kaum auseinanderzuhalten."],
    [161,"Die Tangente trifft die Achse etwas rechts von 1,71. Von dort führt derselbe Weg wieder senkrecht zum Graphen."],
    [169,"Die Resthöhe ist auf etwa acht Tausendstel gesunken. Bei jeder Näherung müssen wir die ursprüngliche Gleichung prüfen."]
  ]},
  {paint:failure,paper:"linen",lines:[
    [177,"Was geschieht beim Startwert null? Die Tangente liegt auf Höhe minus fünf. Sie verläuft parallel zur Achse."],
    [185,"Es gibt keinen Treffpunkt. In der Formel stünde eine Division durch null. Wir brauchen einen anderen Startwert."],
    [193,"Prüfe zuerst den Funktionswert. Wäre er bereits null, hätten wir die Lösung auch bei waagerechter Tangente gefunden."]
  ]},
  {paint:loop,paper:"meadow",lines:[
    [201,"Noch eine Gefahr. Bei der anderen Funktion x hoch drei minus zwei x plus zwei starten wir bei null. Die Steigung minus zwei führt zur Eins."],
    [210,"Bei eins sind Höhe und Steigung beide eins. Der nächste Schritt führt zurück zur Null. Die Folge wiederholt sich.","0 → 1 → 0 → 1"],
    [218,"Jeder Schritt ist erlaubt, trotzdem kommen wir der Nullstelle nicht näher. Achte auf Wiederholungen und die Resthöhe."],
    [224,"Ein kleiner Rest und ein kleiner Fehler der Stelle sind zwei verschiedene Aussagen."]
  ]}
],{cover:16});
