import { sequence } from "../../shared/math/stage/sequence.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { track } from "../../shared/math/core/motion.js";
import { waterLevel,levelKey } from "../../shared/math/view/water-level.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { decimal } from "../../shared/math/view/plot.js";
import { notation,pow,parens,root,frac,tint } from "../../shared/math/view/notation.js";
import { line,label,group,dot,brace } from "../../shared/math/view/draw.js";

const g=plane([-2,4],[-3,5],[64,46,403,302]);
const f=quadratic(1,-2,0);
function pool({ctx,p,m,index}){
  const c=m.at(track([0,3],[2,3],[8,-2],[18,-2],[23,-1],[29,-1]));
  const xs=waterLevel(ctx,p,g,f,c,{time:m.t});
  levelKey(ctx,p,c,619,102,{count:xs.length});
  notation(ctx,p,index<1?["y","=","x² − 2x"]:["x² − 2x","=","c"],616,241,{size:35,width:250});
  group(ctx,{opacity:m.range(16,18)},()=>notation(ctx,p,["x² − 2x − c","=",0],616,315,{size:33,width:264}));
}
function derive({ctx,p,m}){
  const r=tint("−c",p.mark),b=tint("−2",p.other);
  const rows=[
   [["x²",b,"x",r,"=",0],0],
   [["a = 1",",","b =",b,",","d =",r],5],
   [["D","=",pow(parens(b),2),"−",4,"·",1,"·",parens(r)],9],
   [["D","=",4,"+",tint("4c",p.mark)],18]];
  for(const [i,[tokens,at]] of rows.entries())group(ctx,{opacity:m.range(at,at+1.6)},()=>{
    notation(ctx,p,tokens,380,54+96*i,{size:i===1?37:45});
  });
}
function lamp({ctx,p,m}){
  // The number printed, the point count and the pigment represent the
  // same hundredth of a unit, including on both sides of D = 0.
  const c=Math.round(100*m.at(track([0,-2],[10,-2],[18,-1],[30,-1],[38,0],[46,0],[53,3],[60,3])))/100;
  const D=4+4*c;
  const ink=D<0?p.mark:D>0?p.other:p.ink;
  const xs=waterLevel(ctx,p,g,f,c,{time:m.t,ink,project:true});
  levelKey(ctx,p,c,618,69,{count:xs.length,ink});
  line(ctx,[[516,200],[721,200]],p.grid,2);
  dot(ctx,618,216,25,ink,p.paper,3);
  label(ctx,D===0?"0":D>0?"+":"−",618,214,{color:p.paper,size:33,weight:600});
  label(ctx,"D = "+decimal(D,2),618,287,{size:34,color:ink,face:"Fraunces"});
  label(ctx,"4 + 4c",618,349,{size:27,color:p.ink});
}
function difference({ctx,p,m}){
  const g=plane([-2,4],[-5,5],[64,46,403,302]);
  const c=m.at(track([0,3],[8,3],[15,-1],[25,-1],[32,3]));
  const h=quadratic(1,-2,-c);
  const lift=m.range(.1,4.2);
  coordinateWindow(ctx,p,g);
  const shifted=quadratic(1,-2,-c*lift);
  const y=c*(1-lift);
  parabola(ctx,p,g,shifted,{axis:true});
  line(ctx,[g.point(-2,y),g.point(4,y)],p.other,3.8,[11,6]);
  const xs=h.intersections();
  for(const x of xs)dot(ctx,...g.point(x,y),8,p.glow,p.ink,3);
  if(lift===1&&c>-1){
    const r=xs[1];
    if(r>1.3)brace(ctx,g.x(1),g.x(r),g.y(0)-15,-13,p.ink);
  }
  label(ctx,(Number.isInteger(c)?"c = ":"c ≈ ")+decimal(c,2),620,65,{size:30,color:p.other});
  notation(ctx,p,["x² − 2x − c","=",0],618,144,{width:265,size:34});
  if(c===-1){
    notation(ctx,p,[pow(parens("x − 1"),2),"=",0],618,246,{size:35,width:256});
    label(ctx,"x = 1",618,317,{size:34,color:p.mark});
  }else{
    notation(ctx,p,["x","=",1,"±",root("1 + c")],618,237,{size:35,width:265});
    notation(ctx,p,[root("1 + c"),"=",frac(root("D"),2)],618,334,{size:32,width:250,height:89});
  }
}
sequence([
 {paint:pool,paper:"tide",lines:[
  [0,"Erinnerst du dich an die Rinne? Zwei Ufer rücken zusammen und verschwinden. Gibt es eine Rechnung, die das Bild vorhersagt?"],
  [8,"An einem gemeinsamen Punkt müssen beide Höhen gleich sein. Der Buchstabe c steht für den Pegel.","x² − 2x = c"],
  [16,"Ziehe die Höhe c ab. Nun suchen wir Nullstellen der Differenz.","x² − 2x − c = 0"]]},
 {paint:derive,paper:"linen",lines:[
  [26,"Vorsicht mit den Buchstaben. Der konstante Term ist jetzt das Negative des Pegels. Wir nennen diesen Term d.","ax² + bx + d = 0"],
  [34,"Die Diskriminante ist die Zahl unter der Wurzel. Setze b = −2, a = 1 und d = −c ein.","D = b² − 4ad"],
  [43,"Das Quadrat von −2 ist 4. Und aus minus vier mal minus c wird plus vier c.","D = 4 + 4c"]]},
 {paint:lamp,paper:"meadow",lines:[
  [52,"Bei Höhe −2 ist D negativ. Unter der Wurzel stünde −4. Kein reelles Quadrat hat diesen Wert.","c = −2    ⇒    D = −4"],
  [62,"Lass die Linie langsam steigen. Das Minuszeichen bleibt, bis wir die Scheitelhöhe erreichen."],
  [70,"Bei c = −1 wird D null. Im Zähler kann man null addieren oder abziehen. Es entsteht dieselbe Lösung.","x = (2 ± 0)/2 = 1"],
  [80,"Knapp darüber trennen sich die beiden Lösungen. Die Ufer liegen symmetrisch zur Geraden x = 1."],
  [90,"Bei Pegel null ist D gleich vier. Hier sieht man die Nullstellen der ursprünglichen Parabel.","x = 1 ± 1"],
  [98,"Noch höher, bei c = 3, ist D gleich sechzehn. Die Wurzel ist vier. Beim Teilen durch zwei bleiben zwei Schritte zu jeder Seite.","x = 1 ± 2"]]},
 {paint:difference,paper:"linen",lines:[
  [108,"Ziehe den Pegel von beiden Höhen ab. Die Linie landet auf der x-Achse. Die x-Stellen der Ufer bleiben erhalten.","g(x) = x² − 2x − c"],
  [116,"Was passiert mit dem Graphen der Differenz, wenn der Pegel wieder sinkt? Er bewegt sich nach oben."],
  [123,"Bei c = −1 hat die Differenz die Form (x − 1)(x − 1). Dieselbe Nullstelle steckt in beiden Faktoren.","g(x) = (x − 1)²"],
  [131,"Algebraisch zählt sie doppelt. Geometrisch sehen wir einen einzigen Punkt. Beim Berühren wechselt das Vorzeichen von g nicht."],
  [139,"Wenn der Pegel steigt, wächst der Abstand jedes Ufers zur Achse x = 1. Er ist die Wurzel aus der Höhe über dem Boden.","(x − 1)² = 1 + c"],
  [147,"Das Vorzeichen von D zählt die verschiedenen reellen Lösungen. Hier verrät uns √D sogar die ganze Breite zwischen den Ufern.","Bei c = 3 ist die Breite 4."]]}
],{cover:105});
