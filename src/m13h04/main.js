import { sequence } from "../../shared/math/stage/sequence.js";
import { angleDesk } from "../../shared/math/scenes/angle-desk.js";
import { complexAction } from "../../shared/math/models/complex-action.js";
import { complex } from "../../shared/math/models/complex.js";
import { polar } from "../../shared/math/models/rotation.js";
import { rad } from "../../shared/math/models/geometry.js";
import { turnOrbit } from "../../shared/math/models/turn-orbit.js";
import { complexPlane } from "../../shared/math/view/complex-plane.js";
import { complexFrame } from "../../shared/math/view/complex-frame.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { group,dot,line } from "../../shared/math/view/draw.js";
import { notation,pow,root,tint } from "../../shared/math/view/notation.js";

const dial=angleDesk(),one=complex(1),w=complex(1,1);
const basis=complexAction(w.point);
function circle({ctx,m,index}){
  const turn=45+90*m.range(1,6)+360*m.range(10,17);
  dial(ctx,turn,{base:index?135:45,mark:"Der Zeiger",line1:index?"135° + 360°":"45° + 90°",line2:index?"gleicher Strahl":"links herum"});
}
const plane=complexPlane({center:[214,204],rx:1.75,ry:1.56,unit:104});
function length({ctx,p,m,index}){
  const a=rad(40+79*m.range(8,14)),r=1+.56*m.range(16,21);
  const z=polar(r,a);
  plane.axes(ctx,p,{numbers:false});
  dot(ctx,...plane.center,plane.unit,null,p.other,2.1);
  plane.drop(ctx,p,z);
  plane.turn(ctx,p,.44,0,a,{title:"α",extra:.26,head:0});
  plane.vector(ctx,p,z);
  plane.mark(ctx,p,z,{name:"z",offset:[z[0]>0?21:-21,-11]});
  mathLines(ctx,p,m,[[0,["z = x + iy"]],[5,["x = ",tint("r cos α",p.other)]],
    [8,["y = ",tint("r sin α",p.other)]],[16,["r =",root([pow("x",2),"+",pow("y",2)])]]],
    {x:583,y:22,h:346,w:322,size:35});
  if(index<2)notation(ctx,p,"r = 1",112,347,{size:31,ink:p.other});
}
function grid({ctx,p,m,index}){
  const a=m.range(3,8);
  const b=m.range(8,13);
  const c=complexPlane({unit:47,center:[221,202],rx:3.6,ry:3.45});
  c.axes(ctx,p,{numbers:false,gridLines:false});
  const u=complexAction(polar(1+(w.modulus-1)*b,w.angle*a));
  complexFrame(ctx,p,c,u,{names:!a?["1","i"]:b===1?["w","iw"]:[],legs:index>=2?[2,1]:null,
    vectors:index>=2?0:1,point:"P"});
  if(index<2){
    mathLines(ctx,p,m,[[0,"w = 1 + i"],[5,"1 · w = 1 + i"],[10,"i · w = −1 + i"]],{x:591,y:35,w:282,h:301,size:34});
  }else{
    mathLines(ctx,p,m,[[0,"z = 2 + i"],[16,"P = 2w + iw"],[21,"P = 1 + 3i"]],{x:591,y:35,w:282,h:301,size:34});
  }
}
function general({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["w = a + bi", "   ↔   ",tint("(a, b)",p.mark)]],
    [6,["iw = −b + ai", "   ↔   ",tint("(−b, a)",p.other)]],
    [13,["a · (−b) + b · a = 0"],"senkrecht"],
    [20,["|w| = |iw| =",root([pow("a",2),"+",pow("b",2)])],"gleich lang"]],{size:37});
}
function movement({ctx,p,m}){
  const c=complexPlane({unit:46.5,center:[205,200],rx:3.45,ry:3.5});
  const k=m.range(3,10),legs=[2,1];
  c.axes(ctx,p,{numbers:false,gridLines:false});
  const b=basis.frame(k);
  complexFrame(ctx,p,c,b,{legs,point:k===1?"zw":"",vectors:0});
  const z=complex(...legs);
  c.vector(ctx,p,z,{ink:p.mark,dash:[5,7],width:3.2});
  if(k>0)c.turn(ctx,p,1.65,z.angle,w.angle,{t:k,title:k===1?"β":"",extra:-.59,ink:p.other,head:0});
  mathLines(ctx,p,m,[[0,"z = x + iy"],[6,"zw = xw + y(iw)"],[12,"|zw| = |z| · |w|"]],{x:594,y:45,w:290,h:300,size:32});
}
function product({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["z = r(cos α + i sin α)"]],
    [6,["w = s(cos β + i sin β)"]],
    [12,["zw =",tint("rs",p.mark),"· (cos",tint("(α + β)",p.other),"+ i sin",tint("(α + β)",p.other),")"]],
    [19,["arg(zw) ≡ α + β  (mod 360°)"]]],{size:39});
}
function beyond({ctx,m,index}){
  const angle=300+120*m.range(1,7);
  dial(ctx,angle,{base:300,mark:"Über die Null",line1:"300° + 120°",line2:index?"420° − 360° = 60°":"Betrag 2 · 3 = 6"});
}
function powers({ctx,p,m,index}){
  const g=complexPlane({center:[246,198],unit:48,rx:4.15,ry:3.3});
  const trajectory=turnOrbit(one.point,45,w.modulus);
  const k=m.range(1,4)+m.range(6,10)+m.range(13,17)+m.range(20,24);
  g.axes(ctx,p,{numbers:false});
  let last=one;
  for(let j=0;j<=Math.floor(k);j++){
    const c=w.pow(j);
    if(j){
      line(ctx,[g.at(last),g.at(c)],p.other,2,[7,6]);
      g.turn(ctx,p,.69,(j-1)*Math.PI/4,Math.PI/4,{head:0,ink:j%2?p.other:p.mark});
    }
    g.mark(ctx,p,c,{ink:p.other,r:5});
    last=c;
  }
  g.vector(ctx,p,trajectory.at(k));
  g.mark(ctx,p,trajectory.at(k),{ring:true});
  const value=["1 + i","2i","−2 + 2i","−4"][index];
  const n=index+1;
  notation(ctx,p,[pow("w",n),"=",value],614,91,{size:34,width:244});
  notation(ctx,p,[pow("(√2)",n)],614,207,{size:40,width:200,ink:p.mark});
  notation(ctx,p,["45° · "+n+" = "+n*45+"°"],614,302,{size:31,width:240,ink:p.other});
}
function rule({ctx,p,m}){
  mathLines(ctx,p,m,[[0,[pow("z","n"),"=",pow("r","n"),"· (cos nα + i sin nα)"]],
    [7,[pow("z",0),"= 1"],"leeres Produkt"],
    [13,[pow("z","−1"),"=",pow("r","−1"),"· (cos(−α) + i sin(−α))"]]],{size:37});
}
function zero({ctx,p,m}){
  const g=complexPlane({unit:73,center:[222,210],rx:2.31,ry:2.1});
  const action=complexAction([0,0]).frame(m.range(1,6));
  g.axes(ctx,p,{numbers:false,gridLines:false});
  complexFrame(ctx,p,g,action,{legs:[2,1],vectors:0});
  notation(ctx,p,["0 · z = 0"],587,135,{size:39});
  notation(ctx,p,["|0| = 0"],587,231,{size:38,ink:p.mark});
}
function end({ctx,m}){
  const a=90*(m.range(0,2)+m.range(2,4)+m.range(4,6)+m.range(6,8));
  dial(ctx,a,{base:0,mark:"Vier Schritte",points:[0,90,180,270].filter(d=>d<=a),
    line1:"4 · 90° = 360°",line2:"Betrag bleibt 1"});
}
sequence([
  {paint:circle,lines:[
    [0,"Der Zeiger beginnt bei 45°. Drehe ihn um 90° gegen den Uhrzeigersinn. Er kommt bei 135° an."],
    [9,"Noch eine ganze Runde. 495° und 135° zeigen in dieselbe Richtung. Ein Winkel zu einem Pfeil ist nur bis auf volle Umläufe festgelegt."]]},
  {paint:length,paper:"tide",lines:[
    [19,"Miss den Winkel α von der positiven reellen Achse aus. Auf dem Einheitskreis ist die waagrechte Koordinate der Kosinus."],
    [27,"Die Höhe ist der Sinus. Oberhalb der reellen Achse ist er positiv. Links von der imaginären Achse wird der Kosinus negativ."],
    [36,"Verlängere den Pfeil auf die Länge r. Beide Koordinaten werden mit r multipliziert. Diese Länge heißt Betrag.","r = |z|"]]},
  {paint:grid,paper:"night",lines:[
    [46,"Beginne mit den beiden Einheitsrichtungen 1 und i. Was geschieht mit ihnen beim Multiplizieren mit w = 1 + i?"],
    [54,"Die 1 landet bei w. Die Zahl i landet bei iw. Beide Bilder sind gleich lang und stehen wieder senkrecht aufeinander."],
    [63,"Auch 2 + i findest du im neuen Netz. Gehe zweimal in die erste neue Richtung, einmal in die zweite.","2(1 + i) + (−1 + i) = 1 + 3i"]]},
  {paint:general,paper:"linen",lines:[
    [73,"Kann das bei jedem Faktor funktionieren? Wähle w = a + bi ungleich null. Einmal w liefert den ersten neuen Einheitsweg."],
    [80,"Multipliziere i mit w. Aus (a, b) wird (−b, a). Das ist genau eine positive Vierteldrehung."],
    [87,"Das Skalarprodukt verschwindet. Die beiden neuen Achsen stehen senkrecht, auch wenn a oder b negativ ist."],
    [94,"Pythagoras liefert für beide Einheitswege den gleichen Streckfaktor s = |w|. Die Reihenfolge der Achsen bleibt erhalten."]]},
  {paint:movement,paper:"dusk",lines:[
    [103,"Schreibe jeden Pfeil als x Schritte in die erste Richtung und y in die zweite. Negative Schritte gehen rückwärts."],
    [111,"Das Verteilungsgesetz trägt genau diese Schritte ins neue Netz. Jeder Pfeil dreht sich um den Winkel β von w."],
    [119,"Zugleich werden alle Abstände mit s multipliziert. Ein Pfeil der Länge r bekommt die Länge rs.","Beträge multiplizieren sich"]]},
  {paint:product,paper:"clay",lines:[
    [127,"Die Länge und eine Richtung beschreiben z ungleich null vollständig. Das ist seine Polarform."],
    [134,"Auch den Faktor w schreiben wir so. Sein Betrag ist s und sein Winkel β."],
    [141,"Der Pfeil mit Winkel α dreht sich um β. Seine neue Richtung ist α + β. Damit kennen wir das ganze Produkt."],
    [148,"Das Zeichen ≡ bedeutet hier, dass sich die Winkel um ein ganzzahliges Vielfaches von 360° unterscheiden dürfen."]]},
  {paint:beyond,lines:[
    [157,"Ein Pfeil der Länge 2 steht bei 300°. Multipliziere mit einer Zahl der Länge 3 und des Winkels 120°."],
    [165,"Der neue Pfeil ist sechs Einheiten lang. 420° zeigen genau so wie 60°. Der Übertritt über null ist kein Sprung im Bild."]]},
  {paint:powers,paper:"night",lines:[
    [174,"Was passiert bei immer demselben Faktor? Starte bei 1. Multipliziere mit w = 1 + i, also mit Länge √2 und Winkel 45°."],
    [180,"Noch einmal mit w multiplizieren. Der Winkel verdoppelt sich auf 90°. Der Betrag ist jetzt (√2)² = 2."],
    [187,"Der dritte Schritt führt nach links oben. Rechne nach. 2i mal (1 + i) ist −2 + 2i."],
    [194,"Nach vier Schritten liegt der Punkt auf der negativen reellen Achse. Vier Faktoren √2 ergeben 4, viermal 45° ergeben 180°."]]},
  {paint:rule,paper:"meadow",lines:[
    [202,"Bei n positiven Schritten mit z ungleich null wird die Länge n-mal als Faktor verwendet und der Winkel n-mal addiert.","Formel von de Moivre"],
    [210,"Auch für n = 0 passt das. Ohne Schritt bleiben wir bei Länge 1 und Winkel 0."],
    [216,"Ein Schritt rückwärts teilt durch r und dreht um −α. Damit stimmt die Regel auch für negative ganze Exponenten."]]},
  {paint:zero,paper:"tide",lines:[
    [226,"Der Faktor null zieht das ganze Netz in einen Punkt. Der Betrag ist null. Dem Nullpfeil kann man keine Richtung ablesen."],
    [234,"Deshalb gilt die Winkelregel nur bei Faktoren ungleich null. Durch null teilen kannst du auch in der Ebene nicht."]]},
  {paint:end,lines:[
    [243,"Vier gleich große Schritte mit i bringen die 1 zu sich selbst zurück. Welche anderen Zahlen schaffen das bei der vierten Potenz?","z⁴ = 1"]]}
],{cover:12});
