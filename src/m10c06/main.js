import { sequence } from "../../shared/math/stage/sequence.js";
import { included } from "../../shared/math/models/oblique.js";
import { oblique } from "../../shared/math/view/oblique.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { notation,parens,frac,pow,tint } from "../../shared/math/view/notation.js";
import { equivalences } from "../../shared/math/view/equivalences.js";
import { rightMark,wedge } from "../../shared/math/view/angles.js";
import { line,group,dot,box,label,arrow } from "../../shared/math/view/draw.js";
import { gorge } from "../../shared/math/material/gorge.js";
import { decimal } from "../../shared/math/view/plot.js";

const ravine=gorge(),map=included(5,8,60),abc=map.project([137,335],58);
const variable=alpha=>included(4.2,7,alpha);
const xy=angle=>variable(angle).project([218,274],51);
function survey({ctx,p,m}){
  const {A,B,C}=abc;
  ravine(ctx,m.reduced?0:m.t);
  box(ctx,0,0,760,400,"#141d18ad");
  const sector=m.range(4,9),far=m.range(11,17);
  for(const [a,b,t,ink,dashed] of [[A,B,1,p.ink],[A,C,sector,p.ink],[B,C,far,p.mark,true]]){
    const end=a.map((u,i)=>u+(b[i]-u)*t);
    line(ctx,[a,end],"#1d1b19",8);
    line(ctx,[a,end],ink,4.4,dashed?[10,8]:[]);
  }
  for(const [i,t] of [A,B,C].entries()){
    dot(ctx,...t,10,p.glow,p.ink,3);
    label(ctx,"ABC"[i],t[0],t[1]+(i===2?-29:28),{size:32,color:p.ink});
  }
  label(ctx,"8 m",370,366,{size:31,color:p.ink});
  group(ctx,{opacity:sector},()=>{
    wedge(ctx,p,B,A,C,{r:46,text:"60°",offset:31});
    label(ctx,"5 m",168,186,{color:p.ink,size:30});
  });
  group(ctx,{opacity:far},()=>label(ctx,"?",504,175,{size:44,color:p.mark}));
}
function height({ctx,p,m}){
  const pts=xy(42),{A,B,C,F}=pts;
  const k=m.range(7,11);
  oblique(ctx,p,pts,{altitude:k,showFoot:false});
  const u=m.range(15,18),v=m.range(24,27);
  for(const [i,X] of [A,B].entries()){
    const color=i?p.other:p.mark;
    group(ctx,{opacity:i?v:u},()=>{
      line(ctx,[F,C,X],color,4);
      notation(ctx,p,i?["h = a · sin β"]:["h = b · sin α"],i?548:205,363,{size:34,ink:color});
    });
  }
}
function exterior({ctx,p,m}){
  const a=m.at(track([0,47],[2,47],[10,122],[23,122],[29,90]));
  const t=xy(a),{A,B,C,F}=t;
  oblique(ctx,p,t,{altitude:1,showFoot:false,side:Math.abs(a-90)>20});
  if(a>105)wedge(ctx,p,F,A,C,{r:38,ink:p.other});
  label(ctx,"α = "+decimal(a,1)+"°",598,69,{size:30,color:p.mark});
  if(a>105)label(ctx,"180° − α = "+decimal(180-a,1)+"°",591,118,{size:27,color:p.other});
  group(ctx,{opacity:m.range(10,14)},()=>{
    notation(ctx,p,["sin(180° − α)","=","sin α"],380,358,{size:34});
  });
}
function sine({ctx,p,m}){
  equivalences(ctx,p,m,["b · sin α","=","a · sin β"],[
    [0,"⇔","durch sin α und sin β teilen",[frac("b","sin β"),"=",frac("a","sin α")]],
    [10,"⇔","Seiten vertauschen",[frac("a","sin α"),"=",frac("b","sin β")]]
  ],{domain:"0° < α, β < 180°     ·     sin α und sin β sind positiv"});
}
function all({ctx,p,m}){
  const {A,B,C}=xy(68);
  const u=m.range(4,9);
  const ab=variable(68);
  const k=ab.c*ab.x/(ab.b*ab.b);
  const D=A.map((q,i)=>q+(C[i]-q)*k);
  oblique(ctx,p,xy(68),{angles:false});
  wedge(ctx,p,B,A,C,{text:"α"});
  wedge(ctx,p,A,C,B,{text:"γ",ink:p.other});
  line(ctx,[B,B.map((q,i)=>q+u*(D[i]-q))],p.other,3.8,[8,5]);
  if(u===1)rightMark(ctx,p,B,D,A);
  if(k>1)line(ctx,[C,D],p.ink,2,[4,5]);
  const full=m.range(10,12);
  if(!full)notation(ctx,p,["c · sin α = a · sin γ"],380,359,{size:33});
  else notation(ctx,p,[frac("a","sin α"),"=",frac("b","sin β"),"=",frac("c","sin γ")],380,354,{size:36,height:74});
}
function projection({ctx,p,m}){
  const a=m.at(track([0,49],[14,49],[23,90],[30,90],[41,120,linear]));
  const t=xy(a),{A,B,C,F}=t;
  oblique(ctx,p,t,{altitude:1,showFoot:false,side:Math.abs(a-90)>14});
  const y=325;
  for(const [pt,ink] of [[A,p.ink],[B,p.ink],[F,p.mark]])line(ctx,[pt,[pt[0],y+12]],ink,1.9,[4,5]);
  arrow(ctx,[A[0],y],[F[0],y],p.mark,4,14);
  arrow(ctx,[F[0],y+15],[B[0],y+15],p.other,4,14);
  label(ctx,"x = b · cos α",196,374,{size:29,color:p.mark});
  label(ctx,"c − x",538,374,{size:29,color:p.other});
  label(ctx,"α ≈ "+decimal(a,1)+"°",582,62,{color:p.ink,size:30});
  label(ctx,"x ≈ "+decimal(variable(a).x,2),582,111,{color:p.mark,size:29});
}
function cosine({ctx,p,m}){
  const sq=t=>pow(t,2),a=sq("a"),b=sq("b"),c=sq("c"),h=sq("h"),x=sq("x");
  equivalences(ctx,p,m,[a,"=",h,"+",sq(parens("c − x"))],[
    [0,"⇔","Binom ausmultiplizieren",[a,"=",h,"+",c,"− 2cx +",x]],
    [11,"⇔","Quadrate umordnen",[a,"=",tint([h,"+",x],p.other),"+",c,"− 2cx"]],
    [21,"⇔","Pythagoras am linken Teil",[a,"=",tint(b,p.other),"+",c,"− 2cx"]],
    [31,"⇔","x = b · cos α einsetzen",[a,"=",b,"+",c,"− 2bc · cos α"]]
  ],{domain:"x ist die gerichtete Projektion der Seite b auf AB",size:40});
}
function cases({ctx,p,m}){
  const a=m.at(track([0,120],[9,120],[13,90],[19,90],[24,56]));
  const t=variable(a);
  oblique(ctx,p,xy(a),{altitude:0});
  label(ctx,"α = "+decimal(a,1)+"°",580,67,{size:31,color:p.mark});
  label(ctx,"cos α ≈ "+decimal(t.x/t.b,2),581,117,{size:27,color:p.other});
  notation(ctx,p,["a²",a===90?"=":a>90?">":"<","b² + c²"],380,361,{size:38});
}
function decide({ctx,p,m}){
  oblique(ctx,p,abc,{alpha:"60°",beta:"β",side:false});
  label(ctx,"8 m",363,362,{size:27,color:p.ink});
  label(ctx,"5 m",169,199,{size:27,color:p.ink});
  group(ctx,{opacity:m.range(5,9)},()=>label(ctx,"a = ?",493,176,{size:31,color:p.mark}));
  label(ctx,"b, c, α",574,51,{size:29,color:p.ink});
  group(ctx,{opacity:m.range(10,13)},()=>label(ctx,"Kosinussatz",574,96,{size:29,color:p.other,face:"Fraunces"}));
}
sequence([
 {paper:"night",paint:survey,lines:[
   [0,"Ein Bach trennt die Messpunkte A und B vom Ziel C. Zwischen den beiden Stationen liegen acht Meter."],
   [7,"Die erste Peilung ist bekannt. C ist von A fünf Meter entfernt. Die Richtung bildet mit AB einen Winkel von sechzig Grad."],
   [15,"Wie weit ist es von B bis C? Das Dreieck hat keinen rechten Winkel. Eine Hilfslinie wird zwei rechtwinklige Dreiecke schaffen."]
 ]},
 {paper:"linen",paint:height,lines:[
   [24,"Zuerst ein beliebiges Beispiel mit zwei spitzen Basiswinkeln. Die Seite a liegt gegenüber von A, b gegenüber von B, c gegenüber von C."],
   [31,"Fälle das Lot von C auf die Gerade AB. Seine Länge h ist die Höhe auf c. Sie gehört zu beiden Teildreiecken."],
   [40,"Links ist h die Gegenkathete zu α. Die Hypotenuse ist AC mit Länge b. Also ist h gleich b mal Sinus α."],
   [49,"Rechts ist dieselbe Höhe die Gegenkathete zu β. Die Hypotenuse BC hat Länge a. Daher ist h auch gleich a mal Sinus β."],
   [58,"Zwei Beschreibungen einer einzigen Strecke. Setze sie gleich.","b · sin α = a · sin β"]
 ]},
 {paper:"tide",paint:exterior,lines:[
   [66,"Was passiert, wenn der Winkel bei A stumpf wird? Der Fußpunkt wandert über A hinaus. Die Höhe bleibt ein Lot auf die ganze Gerade."],
   [76,"Links ist der Winkel im Hilfsdreieck jetzt 180 Grad minus α. Am Einheitskreis haben beide Winkel dieselbe Höhe."],
   [85,"Deshalb bleibt h gleich b mal Sinus α. Liegt der Lotfuß jenseits von B, gilt dieselbe Überlegung dort."],
   [94,"Bei genau neunzig Grad fällt die Höhe mit einer Seite zusammen. Der Sinus von neunzig Grad ist eins. Die Formel passt auch dann."]
 ]},
 {paper:"meadow",paint:sine,lines:[
   [102,"In einem echten Dreieck sind alle Innenwinkel zwischen null und hundertachtzig Grad. Ihre Sinuswerte sind positiv. Deswegen dürfen wir durch beide teilen."],
   [112,"Ordne die beiden Quotienten. Jede Seite steht jetzt über dem Sinus des gegenüberliegenden Winkels."]
 ]},
 {paper:"linen",paint:all,lines:[
   [121,"Das dritte Paar fehlt noch. Verwende die Höhe von B auf die Gerade AC. Ihre Länge ist c mal Sinus α und zugleich a mal Sinus γ."],
   [131,"Wiederhole die Division. Kombiniere die beiden Gleichheiten. Damit ist der Sinussatz bewiesen."],
   [140,"Er hilft, wenn ein Paar aus Seite und Gegenwinkel bekannt ist. Hüte dich bei der Winkelsuche vor der zweiten Möglichkeit mit demselben Sinus."]
 ]},
 {paper:"tide",paint:projection,lines:[
   [149,"Für unsere Schlucht kennen wir zwei Seiten und den Winkel dazwischen. Ein vollständiges Gegenpaar fehlt. Wir brauchen einen zweiten Weg."],
   [158,"Nenne die gerichtete Strecke von A zum Lotfuß x. Die positive Richtung geht nach B. Mit dem Kosinus ist x gleich b mal Kosinus α."],
   [168,"Der waagerechte Unterschied zwischen Lotfuß und B ist c minus x. Bei neunzig Grad ist x null."],
   [178,"Dreht der Schenkel weiter, wird x negativ. Der waagerechte Abstand bis B ist jetzt größer als c."],
   [188,"Auch für einen Lotfuß rechts von B gilt die Rechnung mit Vorzeichen. In Pythagoras steht das Quadrat des Unterschieds."]
 ]},
 {paper:"dusk",paint:cosine,lines:[
   [198,"Für die gesuchte Seite a liefert Pythagoras die Summe der Quadrate aus h und c minus x. Multipliziere das Binom aus."],
   [209,"Ordne h² und x² nebeneinander. Sie gehören zu den senkrechten und waagerechten Anteilen von AC."],
   [219,"Ihre Summe ist b². Das folgt direkt aus dem Satz des Pythagoras, auch wenn x negativ ist."],
   [229,"Ersetze x durch b mal Kosinus α. Damit steht der Kosinussatz da."],
   [239,"Die dritte Seite liegt gegenüber dem bekannten Winkel. Der Korrekturterm verwendet genau die beiden Seiten, die diesen Winkel einschließen."]
 ]},
 {paper:"meadow",paint:cases,lines:[
   [249,"Beim stumpfen Winkel ist der Kosinus negativ. Weil wir das Produkt abziehen, wächst das Quadrat der Gegenseite über die Summe der beiden anderen Quadrate."],
   [259,"Bei einem rechten Winkel verschwindet der Korrekturterm. Übrig bleibt Pythagoras."],
   [269,"Beim spitzen Winkel ist der Kosinus positiv. Das Quadrat der Gegenseite wird kleiner als die Summe."],
   [279,"So verraten drei Seiten auch den Winkeltyp. Vergleiche dafür die längste Seite mit den beiden anderen, jeweils im Quadrat."]
 ]},
 {paper:"linen",paint:decide,lines:[
   [288,"Zurück an den Bach. Fünf und acht Meter sowie der eingeschlossene Winkel sind bekannt."],
   [297,"Damit kannst du zuerst a berechnen. Danach kennst du a und α als Gegenpaar. Jetzt kann der Sinussatz den Winkel β liefern."],
   [307,"Konstruiere das Dreieck selbst und entscheide dann, welcher der zwei Winkel mit demselben Sinus zur Peilung passt."]
 ]}
],{cover:20});
