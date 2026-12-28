import { sequence } from "../../shared/math/stage/sequence.js";
import { mosaic } from "../../shared/math/view/root-tiles.js";
import { moss } from "../../shared/math/material/mosaic.js";
import { plane } from "../../shared/math/models/plane.js";
import { integerPower } from "../../shared/math/models/integer-power.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { reflectGraph } from "../../shared/math/view/inverse.js";
import { testLine } from "../../shared/math/view/test-line.js";
import { group,line,arrow,label } from "../../shared/math/view/draw.js";
import { notation,pow,root,parens } from "../../shared/math/view/notation.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track } from "../../shared/math/core/motion.js";

const surface=moss(912,{inset:91}),square=integerPower(2);
const full=plane([-3,5],[-3,5],[49,47,308,308],true);
const half=plane([0,5],[0,5],[49,47,308,308],true);
const paths=(g)=>square.branches(g).map(k=>k.points.map(q=>g.point(...q)));
const [l,r]=paths(full),all=l.slice().reverse().concat(r),positive=paths(half).at(-1);
function text(ctx,p,expr,y,ink=p.ink,size=34){
  notation(ctx,p,expr,568,y,{width:324,height:78,size,ink});
}
function tile({ctx,p,m}){
  surface(ctx);
  const a=Number((2+m.range(20,25)).toFixed(2));
  mosaic(ctx,p,{x:107,y:314,unit:83,w:a,grid:true,mode:"blue"});
  const end=107+a*83;
  line(ctx,[[107,323],[107,336],[end,336],[end,323]],p.ink,2.4);
  label(ctx,decimal(a)+" m",(107+end)/2,364,{size:31,color:p.ink});
  text(ctx,p,[decimal(a),"m"],68,p.mark);
  const u=m.range(4,8),v=m.range(12,16);
  arrow(ctx,[507,105],[507,105+185*u],p.ink,3.8,14);
  arrow(ctx,[623,290],[623,290-185*v],p.mark,3.8,14);
  group(ctx,{opacity:u},()=>text(ctx,p,[decimal(a*a,4),"m²"],325,p.mark));
  label(ctx,"x²",474,194,{size:31,color:p.ink});
  group(ctx,{opacity:v},()=>label(ctx,"√x",663,194,{size:31,color:p.mark}));
}
function collision({ctx,p,m}){
  coordinateWindow(ctx,p,full,{size:20});
  const phase=m.range(16,25);
  reflectGraph(ctx,p,full,all,[2,4],{phase,axis:m.t>=10,halo:false,ink:phase?p.other:p.mark});
  if(m.t>3)testLine(ctx,p,full,4,[-2,2],{phase,ink:p.ink,copy:true});
  text(ctx,p,["y","=",pow("x",2)],56,p.mark,41);
  group(ctx,{opacity:m.range(3,6)},()=>text(ctx,p,"(−2 | 4)   (2 | 4)",135,p.mark));
  group(ctx,{opacity:m.range(16,18)},()=>text(ctx,p,"y = x",208));
  group(ctx,{opacity:m.range(23,26)},()=>{
    text(ctx,p,"(4 | −2)   (4 | 2)",281,p.other);
    text(ctx,p,"x = 4",352,p.ink);
  });
}
function uniqueness({ctx,p,m}){
  const u=m.range(2,7);
  coordinateWindow(ctx,p,full,{size:20});
  line(ctx,r,p.mark,4.7);
  group(ctx,{opacity:1-u},()=>line(ctx,l,p.mark,4.7));
  const x=m.at(track([0,2],[9,2],[16,0],[24,1.83]));
  testLine(ctx,p,full,x*x,u<1?[-x,x]:[x]);
  text(ctx,p,"0 ≤ a < b",52,p.ink,40);
  group(ctx,{opacity:m.range(11,14)},()=>text(ctx,p,[pow("b",2),"−",pow("a",2)],155,p.mark,40));
  group(ctx,{opacity:m.range(17,19)},()=>text(ctx,p,["=",parens("b − a"),parens("b + a")],223,p.mark));
  group(ctx,{opacity:m.range(24,27)},()=>text(ctx,p,[pow("b",2),">",pow("a",2)],325,p.ink,46));
}
function flip({ctx,p,m}){
  coordinateWindow(ctx,p,half,{size:23});
  const phase=m.range(7,15);
  const x=Number(m.at(track([0,2],[26,2],[28,1],[30,1],[33,.5],[35,.5],[38,0])).toFixed(2));
  reflectGraph(ctx,p,half,positive,[x,x*x],{phase,ink:phase?p.other:p.mark});
  testLine(ctx,p,half,x*x,[x],{phase,ink:p.ink,copy:true});
  const a=decimal(x),b=decimal(x*x,4);
  text(ctx,p,["f(x)","=",pow("x",2)],54,p.mark,38);
  text(ctx,p,"("+a+" | "+b+")",127,p.mark);
  text(ctx,p,"y = x",198);
  group(ctx,{opacity:m.range(11,15)},()=>{
    text(ctx,p,"("+b+" | "+a+")",265,p.other);
    text(ctx,p,[pow("f","−1"),"(x)","=",root("x")],340,p.other,38);
  });
}
function exchange({ctx,p,m}){
  const v=m.range(13,20);
  for(const [i,t] of ["Definitionsmenge","Wertemenge"].entries())
    label(ctx,t,186+388*i,44,{size:30,color:p.ink});
  for(const [i,t] of ["x ≥ 0","y ≥ 0"].entries()){
    const x=186+388*i,start=[x,130],end=[760-x,281];
    const c=i?p.other:p.mark;
    label(ctx,t,x,101,{size:34,color:c});
    arrow(ctx,start,[x+(end[0]-x)*v,130+151*v],c,4,16);
    group(ctx,{opacity:v},()=>label(ctx,t,end[0],314,{size:34,color:c}));
  }
  notation(ctx,p,m.t<13?["y","=",pow("x",2)]:["x","=",root("y")],380,m.t<13?200:364,{size:39});
}
function verify({ctx,p,m}){
  const rows=[
    [["x ≥ 0"],[root(pow("x",2)),"=","x"]],
    [["y ≥ 0"],[pow(parens(root("y")),2),"=","y"]],
    [["x = −3"],[root(pow(parens("−3"),2)),"=",root(9),"=",3]]
  ];
  rows.forEach(([domain,eq],i)=>group(ctx,{opacity:i?m.stagger(i-1,4,7,2):1},()=>{
    notation(ctx,p,domain,143,72+124*i,{size:33});
    notation(ctx,p,eq,464,72+124*i,{size:43,width:435,height:92,ink:i===2?p.mark:p.other});
  }));
}
sequence([
 {paper:"night",paint:tile,lines:[
   [0,"Ein quadratisches Mosaik hat zwei Meter Seitenlänge. Bestimme seine Fläche in Quadratmetern."],
   [8,"Vier Quadrate von einem Quadratmeter. Jetzt der Rückweg. Wie lang ist die Seite eines Quadrats mit vier Quadratmetern?"],
   [17,"Zwei Meter. Für neun Quadratmeter wären es drei. Beim Rückweg suchen wir die nichtnegative Zahl, deren Quadrat die gegebene Fläche ist."],
   [26,"Der Hinweg heißt Quadrieren. Die Quadratwurzel kehrt ihn für diese Seitenlängen um. Was passiert, wenn wir auch negative Zahlen eingeben dürfen?"]
 ]},
 {paper:"linen",paint:collision,lines:[
   [36,"Die ganze Parabel enthält zu jeder Eingabe genau eine Höhe. Darum beschreibt sie eine Funktion."],
   [44,"Eine Waagerechte bei vier trifft sie aber zweimal. Sowohl minus zwei als auch zwei ergeben vier."],
   [52,"Spiegle an der Diagonalen y = x. Sie liegt genau zwischen den gleich skalierten Achsen. Dabei tauschen die Koordinaten ihre Plätze."],
   [61,"Aus den beiden Treffern werden (4 | −2) und (4 | 2). Die Waagerechte wird zur Senkrechten."],
   [70,"Der neue Eingang vier hätte zwei Ausgänge. Die gespiegelte Kurve ist also kein Funktionsgraph über der x-Achse."]
 ]},
 {paper:"meadow",paint:uniqueness,lines:[
   [79,"Behalte nur Eingaben ab null. Auf dem rechten Ast trifft eine Waagerechte jede vorkommende Höhe genau einmal."],
   [88,"Ein Bild legt das nahe. Beweisen wir, dass zwei verschiedene nichtnegative Zahlen nie dasselbe Quadrat haben."],
   [97,"Sei a kleiner als b und mindestens null. Zerlege die Differenz der Quadrate in zwei Faktoren."],
   [105,"b minus a ist positiv. b plus a ist ebenfalls positiv, sogar wenn a null ist. Das Quadrat von b ist also größer."],
   [115,"Damit ist die Funktion streng steigend. Jede nichtnegative Höhe kommt auch vor. Zu ihr gehört ihre nichtnegative Quadratwurzel."]
 ]},
 {paper:"tide",paint:flip,lines:[
   [125,"Wir vergrößern den ersten Quadranten. Die Waagerechte trifft jetzt nur noch den Punkt (2 | 4)."],
   [133,"Falte ihn mit dem Graphen an der Diagonalen. Der gleiche Abstand zur Spiegelachse bleibt erhalten."],
   [141,"Die Vier ist die neue Eingabe, die Zwei das Ergebnis. Die hochgestellte minus eins an f bezeichnet hier die Umkehrfunktion.","f⁻¹(4) = 2"],
   [151,"Bei (1 | 1) bewegt sich nichts. Aus (½ | ¼) wird (¼ | ½). Und der Ursprung bleibt an seinem Ort."],
   [161,"Verwechsle die Umkehrfunktion nicht mit dem Kehrwert. Der Kehrwert von f(4) wäre ein Sechzehntel.","1/f(4) = 1/16"]
 ]},
 {paper:"dusk",paint:exchange,lines:[
   [170,"Unsere Eingaben x sind alle nichtnegativen Zahlen. Das ist die Definitionsmenge. Die tatsächlich erreichten Ausgaben y bilden die Wertemenge."],
   [181,"Beim Rückweg wird jede alte Ausgabe zur neuen Eingabe. Und jede alte Eingabe wird wieder erreicht. Die beiden Mengen tauschen ihre Rollen."],
   [191,"Hier sehen beide Mengen gleich aus. Bei einer verschobenen Parabel beginnen sie oft an verschiedenen Stellen."]
 ]},
 {paper:"linen",paint:verify,lines:[
   [199,"Die Probe funktioniert in beiden Richtungen. Aus einer nichtnegativen Länge wird eine Fläche und daraus wieder die Länge."],
   [208,"Auch die Fläche kommt zurück. Bei minus drei dagegen liefert die Wurzel nach dem Quadrieren plus drei. Genau dafür brauchen wir die Einschränkung."]
 ]}
],{cover:147});
