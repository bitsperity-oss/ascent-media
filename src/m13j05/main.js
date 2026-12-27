import { sequence } from "../../shared/math/stage/sequence.js";
import { rootPaths } from "../../shared/math/models/root-paths.js";
import { plane } from "../../shared/math/models/plane.js";
import { newton } from "../../shared/math/models/newton.js";
import { ridgeline } from "../../shared/math/material/ridgeline.js";
import { iterationLanes } from "../../shared/math/view/iteration-lanes.js";
import { bracket } from "../../shared/math/view/bracket.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { zeroWindow } from "../../shared/math/view/zero-window.js";
import { newtonTrace } from "../../shared/math/view/newton.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,root,sub,parens,notation } from "../../shared/math/view/notation.js";
import { dot,line,label,group,box } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const {f,rows}=rootPaths(2,1,2,3);
const grid=plane([.92,1.63],[-1.02,.68],[0,0,760,400]);
const hills=ridgeline(grid,f.value,{seed:553,sun:[183,67],air:"#527282"});
const start=rows[0].step;
function mountain({ctx,p,m}){
  hills(ctx,m.reduced?0:m.t);
  for(const [color,w] of [["#092834",8],["#fff6ce",3.3]]){
    line(ctx,[[0,grid.y(0)],[760,grid.y(0)]],color,w);
  }
  const x=start.x.number(),y=start.y.number(),u=start.next.number(),t=m.range(4,11);
  for(const [ink,width] of [["#163032",10],["#9dfee2",4.4]])
    slopeLine(ctx,p,grid,[x,y],start.slope.number(),{ink,width,progress:t});
  dot(ctx,...grid.point(x,y),10,"#ffca60","#0c2731",2.5);
  group(ctx,{opacity:m.range(10,12)},()=>{
    dot(ctx,...grid.point(u,0),10,"#9dfee2","#183839",3);
    dot(ctx,...grid.point(u,0),17,null,"#ffffd3",2);
  });
  box(ctx,37,304,300,65,"#122a31e8",16);
  label(ctx,"f(x) = x² − 2",187,337,{size:35,color:"#ffedb4",face:"Fraunces"});
}
const small=zeroWindow(f.value,[1.38,1.52],[-.125,.34],{axes:{dx:.04,dy:.1,yTitle:"f(x) = x² − 2"}});
function path({ctx,p,m}){
  small.paint(ctx,p);
  newtonTrace(ctx,p,small.g,f,start,{tangent:m.range(.1,3),walk:m.range(3,8),back:m.range(12,17),ink:p.mark});
  label(ctx,m.t<8?"x₀ = 1,5":m.t<17?"x₁ = 17/12":"f(x₁) = 1/144",667,28,{size:26,color:p.mark,align:"right"});
}
function simplify({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["f(x) =",pow("x",2),"− 2"],"x > 0"],
    [5,["f′(x) = 2x"],"Steigung"],
    [10,[sub("x","neu"),"= x −",frac([pow("x",2),"− 2"],"2x")],"Tangente"],
    [17,["=",frac(1,2),parens(["x +",frac(2,"x")])],"Heron"]],{size:37});
}
function rectangle({ctx,p,m}){
  const k=m.range(7,14),x=mix(1.5,17/12,k);
  const u=155,q=mosaic(ctx,p,{x:85,y:318,w:x,h:2/x,unit:u,mode:"blue",caption:"A = 2",size:32});
  for(const [a,b] of [[[q.x,q.y+15],[q.x+q.width,q.y+15]],[[q.x-15,q.y],[q.x-15,q.y-q.height]]])
    line(ctx,[a,b],p.ink,3);
  label(ctx,k===0?"x₀":k===1?"x₁":"x",q.x+q.width/2,361,{color:p.ink,size:32});
  label(ctx,"2/x",38,q.y-q.height/2,{color:p.ink,size:25});
  mathLines(ctx,p,m,[[0,[sub("x",0),"=",frac(3,2)]],[3,[frac(2,sub("x",0)),"=",frac(4,3)]],
    [8,[sub("x","neu"),"=",frac(17,12)]]],{x:539,w:310,y:20,h:340,size:39});
}
function lanes({ctx,p,m,index}){
  const i=Math.max(0,index-1);
  iterationLanes(ctx,p,rows,{i,t:index?m.range([0,8,17,26][index],[1,10,19,28][index]):0,root:Math.SQRT2});
}
function guaranteed({ctx,p,m,index}){
  const i=Math.min(3,index+1),{h,gap}=rows[i];
  const a=h.lo.number(),b=h.hi.number(),u=gap.number();
  label(ctx,"Heron-Klammer   ·   Schritt "+i,380,39,{color:p.ink,size:30,face:"Fraunces"});
  bracket(ctx,p,{start:a-u/4,end:b+u/4,lo:a,hi:b,y:161,time:m.reduced?0:m.t,
    low:String(h.lo),high:String(h.hi),size:26});
  notation(ctx,p,["Breite =",frac(1,String(gap.d))],380,294,{size:34});
  if(index===3)notation(ctx,p,[root(2),"≈",rows[3].roundNewton(11)],380,365,{size:33,ink:p.mark});
}
function error({ctx,p,m}){
  const d=parens("x − ξ");
  mathLines(ctx,p,m,[[0,["ξ =",root(2),",    x ≥ ξ"]],
    [6,[sub("x","neu"),"− ξ =",frac([pow("x",2),"+ 2 − 2xξ"],"2x")]],
    [14,["=",frac(pow(d,2),"2x")]],
    [21,["0 ≤",sub("e","neu"),"≤",frac(pow("e",2),2),",    e = x − ξ"]]],{size:35});
}
const wide=zeroWindow(f.value,[-1.8,1.8],[-2.65,1.7],{axes:{dx:.5,dy:1,yTitle:"f(x) = x² − 2"}});
const flat=newton(f)(0);
function barrier({ctx,p,m}){
  wide.paint(ctx,p);
  newtonTrace(ctx,p,wide.g,f,flat,{tangent:m.range(2,8),ink:p.mark});
  label(ctx,"f(0) = −2    ·    f′(0) = 0",380,377,{color:p.mark,size:29});
}
function protect({ctx,p,m}){
  wide.paint(ctx,p,{span:[1,1.6]});
  wide.mark(ctx,p,1,{ink:p.other});wide.mark(ctx,p,1.6,{ink:p.other});
  newtonTrace(ctx,p,wide.g,f,start,{tangent:m.range(0,3),walk:m.range(4,7),back:m.range(7,9),ink:p.mark});
  line(ctx,[wide.g.point(1.15,0),wide.g.point(1.45,0)],p.other+"65",13);
  label(ctx,"Mittlere Hälfte von 1 bis 1,6",380,377,{color:p.ink,size:30});
}
sequence([
  {paint:mountain,paper:"night",lines:[
    [0,"Die helle Kante folgt x² − 2. Wo schneidet sie die waagrechte Nulllinie?"],
    [6,"Vom Start bei 1,5 legen wir eine Tangente an die Kurve. Sie ersetzt die gebogene Kante nur in der Nähe des Startpunkts."],
    [15,"Der Schnitt der Tangente mit der Nulllinie ist ein neuer Vorschlag. Auf dem Berg sieht er fast perfekt aus."]
  ]},
  {paint:path,paper:"tide",lines:[
    [24,"Vergrößere den Ausschnitt. Bei 1,5 ist der Funktionswert 1/4 und die Steigung 3."],
    [32,"Der Weg nach links ist ein Viertel geteilt durch drei, also ein Zwölftel. Von 3/2 bleiben 17/12."],
    [41,"Setze wieder in f ein. Das Quadrat von 17/12 ist 289/144. Es liegt genau 1/144 über zwei.","Der Rest ist ein Funktionswert."]
  ]},
  {paint:simplify,paper:"linen",lines:[
    [50,"Warum geht das so schnell? Ersetze den konkreten Start durch ein beliebiges positives x."],
    [55,"Die Tangente hat dann die Steigung 2x."],
    [60,"Ziehe den Funktionswert geteilt durch die Steigung von x ab."],
    [67,"Bringe alles auf den Nenner 2x. Übrig bleibt der Mittelwert aus x und 2/x. Das ist der Heron-Schritt aus Klasse 8."]
  ]},
  {paint:rectangle,paper:"meadow",lines:[
    [78,"Die Seiten x und 2/x bilden ein Rechteck der Fläche zwei. Die gesuchte Quadratseite liegt zwischen beiden."],
    [86,"Nimm ihre Mitte als neue Breite. Die Höhe folgt so, dass die Fläche zwei bleibt. Hier sind Heron und Newton derselbe Rechenweg."]
  ]},
  {paint:lanes,paper:"linen",lines:[
    [96,"Zwei Wege, derselbe Start bei 1,5. Oben liegt die Mitte des Intervalls von eins bis zwei. Unten steht Newton."],
    [104,"Ein Schritt. Die Halbierung behält den linken Abschnitt. Seine Mitte 1,25 liegt sogar weiter von √2 weg als zuvor. Die Garantie wird trotzdem enger."],
    [113,"Im zweiten Schritt erreicht Newton schon 577/408. Die Halbierung findet die neue Mitte 11/8."],
    [122,"Nach drei Schritten steht oben 23/16. Unten scheint die Raute auf der gestrichelten Linie zu liegen. Pixel können so kleine Abstände nicht belegen."]
  ]},
  {paint:guaranteed,paper:"tide",lines:[
    [133,"Für diese Quadratwurzel haben wir einen eigenen Beleg. Die beiden positiven Seiten des Heron-Rechtecks schließen √2 ein. Nach Schritt eins beträgt ihr Abstand 1/204."],
    [143,"Wir vergrößern jede neue Klammer. Der Abstand sinkt nach Schritt zwei unter fünf Millionstel."],
    [151,"Nach Schritt drei ist er kleiner als vier Billionstel. Die abgebildeten Brüche sind exakt."],
    [159,"Runde beide Grenzen auf elf Nachkommastellen. Sie stimmen überein. Jede Zahl dazwischen liefert dasselbe Ergebnis. Die Zusatzkontrolle verdanken wir dem Rechteck."]
  ]},
  {paint:error,paper:"meadow",lines:[
    [169,"Die genaue Wurzel heiße ξ. Beginne wie hier bei x oberhalb der Wurzel."],
    [175,"Ziehe ξ vom neuen Vorschlag ab und bringe die Differenz auf einen gemeinsamen Nenner."],
    [183,"Jetzt ersetze die Zwei im Zähler durch ξ². Eine binomische Formel macht daraus das Quadrat des alten Fehlers."],
    [190,"Der neue Fehler ist nichtnegativ und höchstens halb so groß wie das Quadrat des alten. Bei einem Fehler von 0,01 bleiben höchstens 0,00005."]
  ]},
  {paint:barrier,paper:"clay",lines:[
    [201,"Was wäre mit dem Start bei null? Die Kurve hat dort eine waagerechte Tangente unter der Nulllinie."],
    [209,"Die Tangente trifft die Achse nie. Der Rechenschritt würde durch null teilen. Prüfe immer zuerst, ob der Funktionswert selbst schon null ist."]
  ]},
  {paint:protect,paper:"tide",lines:[
    [221,"Beide Ideen lassen sich verbinden. Behalte eine sichere Klammer. Nutze einen Tangentenvorschlag nur innerhalb der mittleren Hälfte. Sonst teste die Mitte."],
    [230,"Prüfe auf einen Treffer. Sonst behalte den Vorzeichenwechsel. So bleiben höchstens drei Viertel der Breite. Newton kostet zusätzlich die Ableitung."]
  ]}
],{cover:13});
