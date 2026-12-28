import { sequence } from "../../shared/math/stage/sequence.js";
import { pressedFern } from "../../shared/math/scenes/pressed-fern.js";
import { planarColumns } from "../../shared/math/models/vector-map.js";
import { basisNet } from "../../shared/math/view/basis-net.js";
import { columnPath,columnSheet } from "../../shared/math/view/column-path.js";
import { arrayMath,col,matrix } from "../../shared/math/view/array-math.js";
import { entry,arrayOf } from "../../shared/math/view/matrix-product.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,tint,sub,frac } from "../../shared/math/view/notation.js";
import { group,dot,line,label,arrow } from "../../shared/math/view/draw.js";
import { haloLabel } from "../../shared/math/view/halo.js";

const fern=pressedFern();
const T=planarColumns([1,1],[-1,2]),collapse=planarColumns([1,1],[1,1]);
const start=T.frame(0),v=[2,1],q=[-1,.5];
const e1=sub("e",1),e2=sub("e",2);
const vector=(v,ink)=>col(v.map(q=>entry(q)),{ink});
function specimen({ctx,m}){
  const k=m.range(4,13);
  fern(ctx,T.frame(k),{name:"Farnstudie",image:k===1?"Bild (1 | 4)":k===0?"Spitze (2 | 1)":""});
}
function base({ctx,p,m,index}){
  const g=columnSheet({unit:67,rx:2.48,ry:2.31});
  g.axes(ctx,p);
  basisNet(ctx,p,g,start,{names:index?[]:["e₁","e₂"],vectors:index?0:1});
  if(index){
    const t=m.range(7,11),s=m.range(12,15);
    columnPath(ctx,p,g,start,v,{showNet:false,progress:[t,s],join:m.range(15,17),name:"v",offset:[16,-23]});
  }
  const a=578;
  arrayMath(ctx,p,[e1,"=",col([1,0],{ink:p.mark})],a,82,{size:35});
  arrayMath(ctx,p,[e2,"=",col([0,1],{ink:p.other})],a,199,{size:35});
  group(ctx,{opacity:m.range(12,14)},()=>arrayMath(ctx,p,[col(v),"=",tint("2",p.mark),e1,"+",e2],a,318,{size:32,width:300}));
}
function unique({ctx,p,m}){
  arrayMath(ctx,p,[col(["x","y"]),"=","x",col([1,0],{ink:p.mark}),"+","y",col([0,1],{ink:p.other})],380,76,{size:43});
  group(ctx,{opacity:m.range(6,8)},()=>{
    arrayMath(ctx,p,["a",e1,"+ b",e2,"=",col(["a","b"])],380,208,{size:40});
  });
  group(ctx,{opacity:m.range(14,15.4)},()=>{
    notation(ctx,p,["a = x   und   b = y"],380,326,{size:39,ink:p.mark});
  });
}
function additive({ctx,p,m,index}){
  const g=columnSheet({unit:53,center:[207,198],rx:2.83,ry:2.71});
  g.axes(ctx,p,{gridLines:true});
  if(index<2){
    g.vector(ctx,p,[2,0]);
    const a=2*m.range(0,5);
    g.vector(ctx,p,[a,1],{ink:p.other,from:[a,0]});
    group(ctx,{opacity:m.range(4,6)},()=>g.vector(ctx,p,v,{ink:p.ink}));
    mathLines(ctx,p,m,[[0,"T(u + v)"],[5,"= T(u) + T(v)"],[8,"u, v ∈ ℝ²"]],{x:565,w:319,y:33,h:332,size:33});
  }else{
    const k=1-2.5*m.range(16,21)+1.5*m.range(25,28);
    g.vector(ctx,p,[1,1],{ink:p.other,width:3,dash:[6,6]});
    g.vector(ctx,p,[k,k],{ink:p.mark});
    mathLines(ctx,p,m,[[0,"T(λu) = λT(u)"],[16,"λ ∈ ℝ"],[20,index===3?["T(0) = 0"]:["λ = −",frac(3,2)]]],{x:565,w:315,y:38,h:317,size:34});
  }
}
function law({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["T(v) = T(x",e1,"+ y",e2,")"]],
    [7,["= T(x",e1,") + T(y",e2,")"],"Addition"],
    [14,["= x T(",e1,") + y T(",e2,")"],"Vielfache"],
    [21,["= x",tint("a",p.mark),"+ y",tint("b",p.other)],"zwei feste Bilder"]],{size:35});
}
function transform({ctx,p,m,index}){
  const g=columnSheet({unit:31,center:[209,200],rx:5.2,ry:5.32});
  const k=m.range(2,8),basis=T.frame(k);
  g.axes(ctx,p,{gridLines:false});
  if(index<2)basisNet(ctx,p,g,basis,{names:k===1?["a","b"]:k===0?["e₁","e₂"]:[]});
  else columnPath(ctx,p,g,basis,v,{progress:[m.range(16,20),m.range(21,24)],join:m.range(24,27),name:"T(v)",offset:[44,-12]});
  const a=577;
  arrayMath(ctx,p,["a = T(",e1,") =",vector(T.columns[0],p.mark)],a,78,{size:32,width:301});
  arrayMath(ctx,p,["b = T(",e2,") =",vector(T.columns[1],p.other)],a,193,{size:32,width:301});
  group(ctx,{opacity:m.range(16,18)},()=>arrayMath(ctx,p,["2a + b","=",m.t<25?"?":vector(T.apply(v))],a,315,{size:33,width:300}));
}
function columns({ctx,p,m}){
  const row=([a,b])=>[tint(entry(a),p.mark),tint(entry(b),p.other)];
  const A=matrix(T.A.map(row));
  arrayMath(ctx,p,["A =",A],380,68,{size:39});
  group(ctx,{opacity:m.range(6,8)},()=>{
    arrayMath(ctx,p,[A,col(["x","y"]),"=",col(["x − y","x + 2y"])],380,199,{size:38});
  });
  group(ctx,{opacity:m.range(14,16)},()=>{
    arrayMath(ctx,p,[A,col([2,1]),"=",col(["2 − 1","2 + 2"]),"=",vector(T.apply(v))],380,328,{size:34});
  });
}
function signed({ctx,p,m}){
  const g=columnSheet({unit:32,center:[207,200],rx:5.1,ry:5.24});
  g.axes(ctx,p);
  columnPath(ctx,p,g,T.frame(),q,{progress:[m.range(1,5),m.range(7,11)],join:m.range(13,15),name:"Q",offset:[-13,-22]});
  arrayMath(ctx,p,["v =",col(["−1",frac(1,2)])],575,73,{size:35});
  group(ctx,{opacity:m.range(7,9)},()=>arrayMath(ctx,p,["−",vector(T.columns[0],p.mark),"+",frac(1,2),vector(T.columns[1],p.other)],575,196,{size:34,width:314}));
  group(ctx,{opacity:m.range(13,15)},()=>arrayMath(ctx,p,["Q =",vector(T.apply(q))],575,321,{size:36}));
}
function arbitrary({ctx,p,m}){
  arrayMath(ctx,p,["A =",matrix([[tint("a",p.mark),tint("b",p.other)],[tint("c",p.mark),tint("d",p.other)]])],380,75,{size:41});
  group(ctx,{opacity:m.range(6,8)},()=>arrayMath(ctx,p,[matrix([["a","b"],["c","d"]]),col(["x","y"]),"=","x",col(["a","c"],{ink:p.mark}),"+ y",col(["b","d"],{ink:p.other})],380,204,{size:37}));
  group(ctx,{opacity:m.range(14,16)},()=>notation(ctx,p,["A(λu + μv) = λAu + μAv"],380,332,{size:36,ink:p.mark}));
}
function loss({ctx,p,m}){
  const g=columnSheet({center:[214,217],unit:41,rx:4,ry:3.64});
  g.axes(ctx,p);
  const k=m.range(1,9),basis=collapse.frame(k);
  basisNet(ctx,p,g,basis,{names:[]});
  // The tips follow x = 1 and y = 1. Keep the two letters on the
  // outside of those lines until the columns are exactly equal.
  const [x,y]=g.at(basis.first),[u,v]=g.at(basis.second);
  if(k<1){
    haloLabel(ctx,p,"a",x+25,y,{size:25,color:p.mark});
    haloLabel(ctx,p,"b",u,v-25,{size:25,color:p.other});
  }else haloLabel(ctx,p,"a = b",x+37,y-24,{color:p.mark});
  arrayMath(ctx,p,["A =",arrayOf(collapse.A)],584,78,{size:37});
  group(ctx,{opacity:m.range(8,10)},()=>arrayMath(ctx,p,[col(["x","y"]),"↦",col(["x+y","x+y"])],584,204,{size:32,width:295}));
  group(ctx,{opacity:m.range(14,16)},()=>notation(ctx,p,["T(",e1,") = T(",e2,")"],584,322,{size:30,width:303,ink:p.mark}));
}
function trap({ctx,p,m}){
  const g=columnSheet({unit:82,center:[158,286],rx:1.55,ry:1.11});
  const k=m.range(9,14),P=([x,y])=>g.at([x,y*(1+k*x)]);
  const O=g.at([0,0]),A=g.at([1,0]),B=g.at([0,1]),C=P([1,1]);
  line(ctx,[g.at([-.9,0]),g.at([2.4,0])],p.grid,2);
  line(ctx,[g.at([0,-.8]),g.at([0,2.85])],p.grid,2);
  line(ctx,[A,C,B],p.other,3);
  arrow(ctx,O,A,p.mark,5,14);arrow(ctx,O,B,p.other,5,14);
  line(ctx,[A,g.at([1,1]),B],p.ink,2,[6,6]);
  dot(ctx,...C,8,p.mark,p.paper,2);
  for(const [text,at] of [["O",O],["e₁",A],["e₂",B]])label(ctx,text,at[0]-18,at[1]+24,{size:25,color:p.ink});
  haloLabel(ctx,p,k===1?"N(1, 1)":"",C[0]+9,C[1]-29,{color:p.mark});
  mathLines(ctx,p,m,[[0,"N(x, y) = (x, y + xy)"],[6,["N(",e1,") =",e1,",  N(",e2,") =",e2]],
    [14,"N(1, 1) = (1, 2)"],[20,["≠ N(",e1,") + N(",e2,")"]]],{x:554,y:26,w:346,h:349,size:31});
}
function last({ctx,m}){
  fern(ctx,T.frame(m.range(0,5)),{name:"Zwei Spalten",image:m.t>=5?"(1 | 4)":""});
}
sequence([
  {paint:specimen,lines:[
    [0,"Ein gepresster Farn liegt auf einem Zeichennetz. Die Spitze liegt zwei Schritte rechts vom Stiel und einen höher."],
    [8,"Die Zeichenmaschine verändert das ganze Netz. Was müssten wir ihr sagen, damit sie jeden Punkt des Blattes richtig versetzt?"]]},
  {paint:base,paper:"linen",lines:[
    [17,"Beginne mit den beiden Einheitsvektoren e₁ und e₂. Sie bilden die Standardbasis der Ebene."],
    [24,"Vom Ursprung zur Spitze geht es zweimal in die erste Richtung. Dann folgt ein Schritt in die zweite."],
    [32,"Die Zahlen 2 und 1 sind die Gewichte dieser beiden Vektoren. Die Summe solcher Vielfachen heißt Linearkombination."]]},
  {paint:unique,paper:"tide",lines:[
    [41,"Genauso erreicht man jeden Vektor (x, y). Die zwei Richtungen spannen die ganze Ebene auf."],
    [48,"Könnte ein anderes Paar von Gewichten denselben Pfeil ergeben? Lies die beiden Koordinaten einzeln ab."],
    [56,"Die Gewichte sind eindeutig. Beides zusammen macht eine Basis aus. Sie erreicht jeden Vektor genau auf eine Weise."]]},
  {paint:additive,paper:"meadow",lines:[
    [65,"Eine Abbildung T heißt linear, wenn sie sich an zwei Regeln hält. Die erste betrifft das Aneinanderlegen."],
    [73,"Zwei Wege erst addieren und dann abbilden führt zum selben Ziel wie beide einzeln abbilden und die Bilder addieren."],
    [81,"Die zweite Regel betrifft Vielfache. Auch ein negativer oder gebrochener Faktor darf vor oder nach der Abbildung wirken."],
    [90,"Für den Faktor null folgt T(0) = 0. Der Ursprung bleibt also fest. Beide Regeln sollen für alle Vektoren und alle reellen Faktoren gelten."]]},
  {paint:law,paper:"dusk",lines:[
    [100,"Schicke jetzt einen beliebigen Vektor v durch eine lineare Zeichenmaschine. Zerlege ihn zuerst in die zwei Basisrichtungen."],
    [107,"Nach der ersten Regel wird aus dem Bild der Summe die Summe zweier Bilder."],
    [114,"Die zweite Regel zieht die Gewichte x und y nach vorn. Damit steht die Antwort für jeden Punkt fest."],
    [121,"Wir müssen nur a und b kennen, die Bilder von e₁ und e₂. Die ursprünglichen Gewichte werden unverändert übernommen."]]},
  {paint:transform,paper:"night",lines:[
    [130,"Nun zur Maschine für unseren Farn. Ein Schritt nach rechts wird zu einem Schritt nach rechts und einem nach oben."],
    [138,"Ein Schritt nach oben wird zu einem nach links und zwei nach oben. Das neue Netz hat schiefe Maschen."],
    [146,"Zur Farnspitze führen jetzt zwei Schritte mit a, dann einer mit b. Was übrig bleibt, ist die Summe dieser Pfeile."],
    [155,"Waagrecht sind es 2 − 1 = 1, senkrecht 2 + 2 = 4. Das ist die neue Spitze."]]},
  {paint:columns,paper:"linen",lines:[
    [164,"Schreibe die beiden Bildpfeile als Spalten nebeneinander. Die Reihenfolge folgt der Reihenfolge der Basisvektoren.","A = (a  b)"],
    [171,"Die erste Zeile berechnet die neue waagrechte Koordinate. Die zweite liefert die neue Höhe."],
    [179,"Der Vektor der Farnspitze liefert mit der Matrix genau dasselbe Ergebnis wie der Weg im schiefen Netz."]]},
  {paint:signed,paper:"tide",lines:[
    [188,"Auch zwischen den Maschen funktioniert der Weg. Der erste Koeffizient ist −1. Gehe den ersten Bildpfeil rückwärts."],
    [195,"Nimm von dort die Hälfte des zweiten Bildpfeils. Sein Beitrag zur Höhe beträgt genau eins."],
    [202,"Die Höhen löschen sich aus. Der Endpunkt Q liegt anderthalb Einheiten links vom Ursprung."]]},
  {paint:arbitrary,paper:"meadow",lines:[
    [210,"Das geht auch umgekehrt. Lege zwei beliebige Spalten in einer Matrix fest. Hier bezeichnen a, b, c und d ihre Einträge."],
    [217,"Die Multiplikation bildet jeden Vektor als Summe der beiden gewichteten Spalten ab."],
    [225,"Verteile in jeder Zeile die Produkte über die Summen. Dann folgen beide Regeln der Linearität. Also legt jedes Spaltenpaar genau eine lineare Abbildung fest."]]},
  {paint:loss,paper:"clay",lines:[
    [236,"Was passiert bei zwei identischen Spalten? Die Bilder der beiden Einheitsvektoren fallen zusammen."],
    [244,"Jedes Ergebnis liegt auf einer Geraden. Die Abbildung ist weiterhin linear. Eine Basis der Ebene sind die Bildpfeile jetzt nicht mehr."],
    [252,"Aus dem Ergebnis allein lässt sich der Eingang nicht mehr zurückholen. Das kennst du vom Schatten der beiden Perlen."]]},
  {paint:trap,paper:"dusk",lines:[
    [260,"Ohne die Voraussetzung der Linearität reichen zwei Pfeile nicht. Diese Regel lässt beide Einheitsvektoren unverändert."],
    [268,"Für (1, 1) kommt das Produkt xy dazu. Plötzlich liegt die Spitze bei (1, 2)."],
    [276,"Die Addition wird verletzt. Bei einer linearen Abbildung mit denselben beiden Achsenbildern wäre jeder Punkt an seinem Platz geblieben."]]},
  {paint:last,lines:[
    [285,"Für die lineare Maschine genügt das Achsenpaar. Was geschieht, wenn wir schon beim Ablesen ein schiefes Netz wählen?"]]}
],{cover:12.95});
