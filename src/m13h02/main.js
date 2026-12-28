import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,line,label,arrow,polygon } from "../../shared/math/view/draw.js";
import { numberLine } from "../../shared/math/view/plot.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,frac,root,tint } from "../../shared/math/view/notation.js";
import { complexPlane } from "../../shared/math/view/complex-plane.js";
import { complex } from "../../shared/math/models/complex.js";
import { turnOrbit,orbitFrame } from "../../shared/math/models/turn-orbit.js";
import { orbitTrail } from "../../shared/math/view/orbit-trail.js";
import { streamBank } from "../../shared/math/material/stream-bank.js";
import { polar } from "../../shared/math/models/rotation.js";

const bank=streamBank(),frame=orbitFrame([380,200],152);
const quarter=turnOrbit([1,0],90),i=complex(0,1),z=complex(2,1),w=complex(1,1);
function water({ctx,p,m}){
  group(ctx,{x:-30,y:-68},()=>bank(ctx,m.reduced?0:m.t));
  const k=m.range(1,5)+m.range(7,11);
  orbitTrail(ctx,quarter,k,frame,{ornaments:true});
  for(const [j,text] of ["1","?","−1"].entries()){
    const [x,y]=frame.screen(quarter.at(j));
    group(ctx,{opacity:j===0?1:m.range(j*6-3,j*6-1)},()=>{
      label(ctx,text,x+(j===0?36:j===1?35:-42),y,{size:35,color:p.ink,weight:600,halo:"#123837"});
    });
  }
}
function expand({ctx,p,m,index,beat}){
  const k=beat.range(.6,4.6);
  const x=numberLine(ctx,-3,4,65,194,630,p,{size:25});
  if(index<2){
    for(let n=0;n<5;n++)dot(ctx,x(n),194,7,p.other,p.paper,2);
    notation(ctx,p,index?["3 − 5 = −2 ∈ ℤ"]:["ℕ = {0, 1, 2, …}"],380,57,{size:38});
    const v=index?5*k:0;
    for(let j=0;j<v;j++){
      const a=x(3-j),q=Math.min(1,v-j);
      const path=Array.from({length:25},(_,s)=>[a-90*q*s/24,181-46*Math.sin(Math.PI*q*s/24)]);
      line(ctx,path,p.mark,3.8);
    }
    dot(ctx,x(3-v),194,10,p.mark,p.paper,2);
    if(index)group(ctx,{opacity:beat.range(4.5,5.5)},()=>label(ctx,"fünf nach links",x(.5),309,{size:30,color:p.mark}));
  }else if(index===2){
    notation(ctx,p,["3x = 2,   x ∈ ℚ"],380,57,{size:38});
    for(let j=0;j<3;j++){
      const u=beat.stagger(j,1,.4,1);
      const v=x(2*j/3);
      if(u)line(ctx,[[v,149],[v+60*u,149]],j===1?p.other:p.mark,6);
      if(u)line(ctx,[[v+60*u,142],[v+60*u,156]],p.ink,3);
    }
    group(ctx,{opacity:beat.range(3.4,4.5)},()=>{
      dot(ctx,x(2/3),194,10,p.mark,p.paper,2);
      notation(ctx,p,["x =",frac(2,3)],x(2/3),309,{size:37,ink:p.mark});
    });
  }else{
    notation(ctx,p,[pow("d",2),"= 1 + 1 = 2"],380,46,{size:36});
    const u=x(0),v=x(1),y=194;
    polygon(ctx,[[u,y],[v,y],[v,y-90],[u,y-90]],p.soft,p.other,2.4);
    const a=polar(90*Math.SQRT2,Math.PI/4*(1-k));
    line(ctx,[[u,y],[v,y-90]],p.other,2.5,[5,6]);
    line(ctx,[[u,y],[u+a[0],y-a[1]]],p.mark,5);
    dot(ctx,u+a[0],y-a[1],8,p.mark,p.paper,2);
    group(ctx,{opacity:beat.range(4.4,5.3)},()=>notation(ctx,p,["d =",root(2)],u+a[0],308,{size:40,ink:p.mark}));
  }
}
function irrational({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[root(2),"=",frac("a","b")],"vollständig gekürzt"],
    [2,[pow("a",2),"= 2",pow("b",2)],"a gerade"],
    [8,["a = 2k  ⇒  4",pow("k",2),"= 2",pow("b",2)]],
    [16,[pow("b",2),"= 2",pow("k",2)],"auch b gerade"]],{size:37});
}
function real({ctx,p,m}){
  const x=numberLine(ctx,-3,3,69,178,622,p,{size:24});
  line(ctx,[[x(-3),178],[x(3),178]],p.other,4.5);
  dot(ctx,x(Math.SQRT2),178,8,p.mark,p.paper,2);
  notation(ctx,p,["ℝ"],x(-2.75),97,{size:44,ink:p.other});
  notation(ctx,p,[root(2)],x(Math.SQRT2),99,{size:33,ink:p.mark});
  group(ctx,{opacity:m.range(7,9)},()=>{
    const a=m.range(9,14);
    notation(ctx,p,[pow("(−x)",2),"=",pow("x",2),"≥ 0"],380,313,{size:39});
    for(const sign of [-1,1])dot(ctx,x(sign*2.7*(1-a)),178,8,p.ink,p.paper,2);
  });
}
const plane=complexPlane({center:[225,199],unit:53,rx:3.25,ry:3.1});
function pairs({ctx,p,m,index}){
  plane.axes(ctx,p,{vertical:m.range(1,5),zero:true,size:21});
  const u=index===0?complex(2):index===1?i:z;
  const f=index===0?1:m.range(6,9);
  group(ctx,{opacity:f},()=>{
    if(index===2)plane.drop(ctx,p,u);
    plane.vector(ctx,p,u);
    plane.mark(ctx,p,u);
  });
  const a=index===0?["a","↔","(a, 0)"]:index===1?["i","=","(0, 1)"]:["2 + i","↔","(2, 1)"];
  notation(ctx,p,a,583,136,{width:289,size:38,ink:p.mark});
  if(index===2){
    notation(ctx,p,["Re(z) = 2"],583,219,{size:32});
    notation(ctx,p,["Im(z) = 1"],583,286,{size:32});
  }else notation(ctx,p,index?["Im(i) = 1"]:["2","↔","(2, 0)"],583,258,{width:289,size:35});
}
function plus({ctx,p,m}){
  plane.axes(ctx,p,{size:20});
  const v=z.add(w);
  plane.vector(ctx,p,z);
  plane.mark(ctx,p,z,{name:"z",offset:[6,24]});
  const k=m.range(1,6);
  const u=z.point.map(x=>x*k);
  plane.vector(ctx,p,[u[0]+1,u[1]+1],{from:u,ink:p.other});
  group(ctx,{opacity:m.range(5.8,7.5)},()=>{
    plane.mark(ctx,p,v,{name:"z+w",offset:[-21,-24],ink:p.other});
    plane.drop(ctx,p,v);
  });
  mathLines(ctx,p,m,[[0,"z = 2 + i"],[0,"w = 1 + i"],[6,"z + w = 3 + 2i"]],{x:584,w:298,y:50,h:294,size:32});
}
function product({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["(a + bi)(c + di)"]],
    [6,["= ac + adi + bci +",tint(["bd",pow("i",2)],p.other)]],
    [14,["= ac",tint("− bd",p.other),"+ adi + bci"]],
    [21,["= (ac − bd) + (ad + bc)i"]]],{size:40});
}
function check({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["(a, b) · (c, d) = (ac − bd, ad + bc)"]],
    [6,["(a, 0) · (c, 0) = (ac, 0)"]],
    [12,["(0, 1) · (0, 1) = (−1, 0)"]]],{size:38});
}
function example({ctx,p,m}){
  plane.axes(ctx,p,{size:20});
  const orbit=turnOrbit(z.point,45,w.modulus);
  plane.vector(ctx,p,z,{ink:p.other,dash:[6,5]});
  const k=m.range(6,11);
  plane.vector(ctx,p,orbit.at(k));
  if(k===1){
    plane.drop(ctx,p,z.mul(w));
    plane.mark(ctx,p,z.mul(w));
  }
  mathLines(ctx,p,m,[[0,"(2 + i)(1 + i)"],[2,["= 2 + 2i + i +",pow("i",2)]],
    [7,"= 2 + 3i − 1"],[11,"= 1 + 3i"]],{x:581,w:307,y:36,h:317,size:32});
}
function inverse({ctx,p,m}){
  plane.axes(ctx,p,{numbers:false});
  plane.vector(ctx,p,z);
  plane.mark(ctx,p,z,{name:"a+bi",offset:[19,-26]});
  plane.drop(ctx,p,z);
  const k=m.range(0,4);
  plane.vector(ctx,p,[2,1-2*k],{ink:p.other});
  if(k===1)plane.mark(ctx,p,z.conj(),{ink:p.other,name:"a−bi",offset:[19,25]});
  mathLines(ctx,p,m,[[0,"(a + bi)(a − bi)"],[6,["=",pow("a",2),"+",pow("b",2)]],
    [13,[frac("1","a + bi"),"=",frac("a − bi",[pow("a",2),"+",pow("b",2)])]],[13,"a + bi ≠ 0"]],
    {x:579,w:321,y:22,h:346,size:32});
}
function roots({ctx,p,m}){
  mathLines(ctx,p,m,[[0,[pow("x",2),"= −1"]],[3,[pow("x",2),"−",pow("i",2),"= 0"]],
    [6,["(x − i)(x + i) = 0"]],[10,["x = i   oder   x = −i"]]],{size:41});
}
function turn({ctx,p,m}){
  const g=complexPlane({unit:128,rx:1.75,ry:1.26});
  g.axes(ctx,p,{numbers:false,gridLines:false});
  dot(ctx,...g.center,g.unit,null,p.other,2);
  const k=m.range(0,3)+m.range(3,6);
  g.turn(ctx,p,.61,0,Math.PI*k/2);
  for(const [j,name] of ["1","i","−1","−i"].entries())g.mark(ctx,p,i.pow(j),
    {name,offset:[[35,25],[-29,-16],[-34,-26],[31,22]][j],ink:j===3?p.other:p.mark,size:31});
  g.vector(ctx,p,quarter.at(k),{ink:p.ink});
}
sequence([
  {paint:water,paper:"night",lines:[
    [0,"Am Bach beginnt ein Licht bei 1. Ein Schritt dreht es um ein Viertel nach links."],
    [7,"Noch so ein Schritt bringt es zu −1. Könnte ein und dieselbe Zahl beide Drehungen auslösen?","1 · ? · ? = −1"]]},
  {paint:expand,paper:"meadow",lines:[
    [15,"Zum Zählen reichen die natürlichen Zahlen. Wir zählen hier die Null mit. Aber was ist drei minus fünf?"],
    [23,"Fünf Schritte nach links führen zu −2. Die ganzen Zahlen erweitern das Zählen um Gegenrichtungen.","ℕ ⊂ ℤ"],
    [31,"Teile zwei Einheiten in drei gleich lange Wege. Dafür brauchst du Brüche ganzer Zahlen mit Nenner ungleich null.","3x = 2"],
    [39,"Die Diagonale im Einheitsquadrat ist √2 lang. Könnte auch diese Länge ein Bruch sein?"]]},
  {paint:irrational,paper:"linen",lines:[
    [47,"Angenommen, √2 wäre ein gekürzter Bruch. Dann wäre a² gerade und damit auch a."],
    [55,"Denn das Quadrat einer ungeraden Zahl ist ungerade. Setze für das gerade a nun 2k ein."],
    [63,"Nach Division durch 2 ist auch b² gerade, also b. Beide wären durch 2 teilbar. Der Bruch wäre gar nicht vollständig gekürzt."]]},
  {paint:real,paper:"tide",lines:[
    [72,"Auf der reellen Zahlengeraden haben auch irrationale Längen wie √2 ihren Platz.","ℚ ⊂ ℝ"],
    [79,"Doch jedes reelle Quadrat ist mindestens null. Links und rechts vom Ursprung ist das Vorzeichen nach dem Quadrieren gleich.","x² = −1 hat hier keine Lösung"]]},
  {paint:pairs,paper:"dusk",lines:[
    [89,"Wir bauen eine Ebene aus Paaren reeller Zahlen. Die bisherige Gerade bleibt die waagrechte Achse."],
    [97,"Eine Einheit nach oben nennen wir i. Gleich legen wir fest, wie diese neue Zahl multipliziert wird."],
    [105,"Das Paar (2, 1) schreiben wir als 2 + i. Der Imaginärteil ist die reelle Zahl 1, der Koeffizient vor i.","z = a + bi"]]},
  {paint:plus,paper:"linen",lines:[
    [115,"Addiere, indem du den zweiten Pfeil an die Spitze des ersten verschiebst. Seine Richtung und Länge bleiben erhalten."],
    [123,"Die waagrechten Wege zählen zusammen, ebenso die senkrechten. Auf der alten Achse bleibt die gewohnte Addition.","(a, b) + (c, d) = (a+c, b+d)"]]},
  {paint:product,paper:"clay",lines:[
    [132,"Wie muss die Multiplikation aussehen, wenn i² gleich −1 sein soll und das Verteilungsgesetz weiter gilt?"],
    [139,"Jeder Summand trifft jeden. Nur im letzten Produkt kommt i zweimal vor."],
    [146,"Ersetze i² durch −1. So wird aus dem Produkt der beiden imaginären Anteile eine reelle Zahl."],
    [153,"Fasse die reellen Teile zusammen. Klammere in den beiden übrigen Termen i aus."]]},
  {paint:check,paper:"dusk",lines:[
    [161,"Diese Paarregel definiert das Produkt. Zusammen mit der Addition ergibt das die komplexen Zahlen ℂ."],
    [167,"Prüfe zuerst die alte Gerade. Bei zwei reellen Zahlen bleibt das Produkt reell, mit dem vertrauten Wert."],
    [174,"Jetzt das Paar (0, 1) mal sich selbst. Links entsteht 0 − 1, rechts 0. Die Regel leistet genau das Gewünschte.","i² = −1"]]},
  {paint:example,paper:"meadow",lines:[
    [183,"Nimm dieselben Zahlen wie bei der Addition. Die beiden Klammern liefern vier Produkte."],
    [190,"Aus i² wird −1. Der Realteil sinkt auf 1. Der Imaginärteil steigt auf 3."],
    [197,"Die Summe endete bei (3, 2), das Produkt bei (1, 3). Merk dir die Drehung für den nächsten Versuch."]]},
  {paint:inverse,paper:"tide",lines:[
    [205,"Spiegle a + bi an der reellen Achse. So erhältst du die konjugierte Zahl a − bi."],
    [212,"Beim Multiplizieren heben sich die gemischten Terme auf. Übrig bleibt die quadrierte Länge. Sie ist positiv, außer im Ursprung."],
    [220,"Für den Kehrwert teilen wir die konjugierte Zahl durch dieses Längenquadrat. Die Probe liefert das Produkt 1.","z ≠ 0"]]},
  {paint:roots,paper:"linen",lines:[
    [230,"Welche Zahlen haben das Quadrat −1? Ersetze −1 durch i² und bilde die Differenz der Quadrate."],
    [238,"Ist der erste Faktor ungleich null, multipliziere mit seinem Kehrwert. Dann muss der zweite null sein."],
    [246,"Also kommt genau i oder −i infrage. Beide bestehen die Probe, denn auch (−i)² ist −1."]]},
  {paint:turn,paper:"night",lines:[
    [254,"Zurück am Bach. Zweimal mit i multiplizieren bringt die 1 über i nach −1."],
    [260,"Welche Bewegung bewirkt derselbe Faktor bei einem beliebigen Pfeil?","ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ"]]}
],{cover:10});
