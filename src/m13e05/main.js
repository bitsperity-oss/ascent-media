import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { sphere } from "../../shared/math/models/sphere.js";
import { spacePlane } from "../../shared/math/models/space-plane.js";
import { lastLight } from "../../shared/math/scenes/last-light.js";
import { sphereSection } from "../../shared/math/view/sphere-section.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,sub,root } from "../../shared/math/view/notation.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { haloLabel } from "../../shared/math/view/halo.js";

const glass=lastLight(785),shape=sphere([1,-2,1],5);
const sq=x=>pow(x,2),square=(t,k)=>sq(["(",t,"−",sub("m",k),")"]);
const three=[square("x","x"),"+",square("y","y"),"+",square("z","z")];
const formula=[sq("(x − 1)"),"+",sq("(y + 2)"),"+",sq("(z − 1)")];
const side={x:590,y:14,w:295,h:369,size:32};
function orbit({ctx,p,m}){
  const x=232,y=197,r=148;
  const u=m.range(7,24),a=Math.PI*u;
  const at=(t,a)=>[x+r*Math.cos(t)*Math.cos(a),y-r*Math.sin(t)];
  const half=(angle,k)=>Array.from({length:83},(_,i)=>at(Math.PI*(k+i/82-.5),angle));
  dot(ctx,x,y,r,p.other+"16",p.other,2.4);
  for(let i=1;i<12;i++){
    const angle=i*Math.PI/12;
    if(angle>a)break;
    line(ctx,half(angle,0),p.other+"65",1.7,[5,6]);
    line(ctx,half(angle,1),p.other+"91",1.9);
  }
  line(ctx,[[x,y-r-23],[x,y+r+23]],p.ink,2.4,[7,6]);
  line(ctx,half(a,0),p.mark,3.8,[7,5]);line(ctx,half(a,1),p.mark,4.4);
  const P=at(2.55,a);
  line(ctx,[[x,y],P],p.ink,4.5);
  dot(ctx,...P,7,p.mark,p.paper,2);dot(ctx,x,y,6,p.ink,p.paper,2);
  haloLabel(ctx,p,"M",x+19,y+21);
  haloLabel(ctx,p,"P",P[0],P[1]-24,{color:p.mark});
  notation(ctx,p,["|MP| = R"],573,115,{size:39,ink:p.mark});
  group(ctx,{opacity:m.range(12,14)},()=>{
    label(ctx,"Kugelfläche",572,214,{size:29,color:p.ink,weight:600});
    label(ctx,"alle Richtungen",572,265,{size:26,color:p.other});
  });
}
function distance({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["M = (",sub("m","x"),"|",sub("m","y"),"|",sub("m","z"),")      P = (x | y | z)"]],
    [8,[sq("s"),"=",square("x","x"),"+",square("y","y")]],
    [17,[sq("|MP|"),"=",sq("s"),"+",square("z","z")]],
    [24,[...three,"=",sq("R")]]],{size:35});
}
function example({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["M = (1 | −2 | 1)     R = 5"]],
    [6,[...formula,"= 25"]],
    [14,["P = (4 | 2 | 1)    →   ",sq("3"),"+",sq("4"),"+",sq("0"),"= 25"]],
    [21,["M    →    0 < 25"]]],{size:35});
}
const tilt=track([0,.52],[11,.27],[19,.27],[27,0],[39,0]);
function section({ctx,p,m}){
  sphereSection(ctx,p,{R:5,h:3,x:231,y:207,unit:27,pitch:m.at(tilt),yaw:.13,drop:m.range(5,8),triangle:m.range(12,15)});
  mathLines(ctx,p,m,[[0,["|MP| = R"]],[7,["|MF| = d"]],[14,["|FP| = r"]],
    [22,[sq("R"),"=",sq("d"),"+",sq("r")]],[30,["r =",root([sq("R"),"−",sq("d")])]]],{...side,size:31});
}
function number({ctx,p,m}){
  const E=spacePlane([0,0,1,4]),C=shape.section(E);
  sphereSection(ctx,p,{R:shape.radius,h:Math.sqrt(C.distance2.number()),x:231,y:209,unit:27,
    pitch:.11+.17*m.range(18,24),labels:{d:"3",r:m.t>16?String(C.radius):"r",R:"5"}});
  mathLines(ctx,p,m,[[0,["E    z = 4"]],[6,["F = (1 | −2 | 4)"]],
    [10,["d = |4 − 1| = 3"]],[15,["r =",root("25 − 9"),"= 4"]]],side);
}
const levels=track([0,0],[5,0],[12,3],[15,3],[19,5],[25,5],[30,6],[34,6]);
function cases({ctx,p,m}){
  const h=m.at(levels);
  const G=sphereSection(ctx,p,{h,x:230,y:215,unit:25,pitch:.16,yaw:.14,triangle:0,
    heights:false,drop:m.range(7,10),letters:false});
  const name={circle:"Kreis",tangent:"Ein Punkt",empty:"Leerer Schnitt"}[G.section.kind];
  const relation=G.section.kind==="circle"?"<":G.section.kind==="tangent"?"=":">";
  notation(ctx,p,["d",relation,"R"],581,104,{size:47,ink:p.mark});
  label(ctx,name,581,200,{size:32,color:p.ink,face:"Fraunces"});
  if(G.section.kind==="circle")notation(ctx,p,["r =",root([sq("R"),"−",sq("d")])],581,302,{size:31,ink:p.other});
}
function touch({ctx,p,m}){
  const G=sphereSection(ctx,p,{h:5,x:231,y:222,unit:25,pitch:.27*(1-m.range(8,14)),
    yaw:.1,labels:{d:"R"},triangle:0});
  const X=[G.center[0]+122,G.center[1]];
  group(ctx,{opacity:m.range(5,8)},()=>{
    line(ctx,[G.origin,X,G.center],p.other,3.8);
    rightMark(ctx,p,G.origin,G.center,X,{size:17});
    dot(ctx,...X,6,p.other,p.paper,1.8);
    haloLabel(ctx,p,"X",X[0]+20,X[1]-13,{color:p.other});
  });
  mathLines(ctx,p,m,[[0,["|MT| = R"]],
    [9,[sq("|MX|"),"=",sq("R"),"+",sq("|TX|")]],
    [16,["X ≠ T    ⇒    |MX| > R"]],
    [24,["(T − M) · (X − T) = 0"]]],{...side,size:30});
}
sequence([
  {paint:({ctx,p,m})=>glass(ctx,p,m.t,{height:.6,ray:m.range(6,9),pitch:.31,calm:m.reduced}),paper:"night",lines:[
    [0,"Die Platte steht still. Sie schneidet die Glaskugel in einem leuchtenden Kreis. Wie groß ist dieser Kreis, wenn wir nur den Radius der Kugel und die Lage der Platte kennen?"],
    [10,"Wir isolieren ein Dreieck. Dafür klären wir zuerst, welche Punkte überhaupt zur Kugelfläche gehören."]
  ]},
  {paint:orbit,paper:"meadow",lines:[
    [19,"In einer Ebene bilden alle Punkte mit festem Abstand R vom Mittelpunkt M eine Kreislinie. Der Radius R sei positiv."],
    [27,"Drehe die Kreislinie um einen ihrer Durchmesser. Ein Halbkreis bewegt sich auf uns zu, der andere von uns weg. Der räumliche Abstand jedes Punkts von M bleibt R."],
    [38,"Umgekehrt liegt jeder Punkt im Raum mit diesem Abstand auf einer solchen Kreislinie. Lege eine Ebene durch ihn und die Drehachse. Der Schnitt darin liefert den Kreis."]
  ]},
  {paint:distance,paper:"linen",lines:[
    [49,"Schreibe M und einen beliebigen Punkt P in einem rechtwinkligen Koordinatensystem mit derselben Einheit auf allen Achsen."],
    [57,"In der waagerechten Projektion ist der Abstand s. Sein Quadrat ist die Summe der Quadrate der ersten beiden Koordinatendifferenzen."],
    [66,"Nun kommt senkrecht dazu der Höhenunterschied. Pythagoras liefert ein zweites Mal eine Summe von Quadraten."],
    [73,"Setze den räumlichen Abstand gleich R. Diese Gleichung beschreibt genau die Kugelfläche. Beide Seiten der ursprünglichen Abstandsgleichung sind nichtnegativ."]
  ]},
  {paint:example,paper:"tide",lines:[
    [82,"Wir nehmen den Mittelpunkt eins, minus zwei, eins und den Radius fünf."],
    [88,"Bei y steht ein Plus. Wir ziehen die negative Mittelpunktkoordinate ab. Rechts steht das Quadrat von fünf."],
    [96,"Der Punkt vier, zwei, eins passt. Die Differenzen drei, vier und null liefern zusammen die Quadratsumme 25."],
    [103,"Der Mittelpunkt selbst liefert null. Er liegt im Inneren. Für den ganzen abgeschlossenen Kugelkörper müsste dort kleiner oder gleich stehen."]
  ]},
  {paint:section,paper:"linen",lines:[
    [111,"Zurück zur Platte. Wir betrachten eine Ebene und einen gemeinsamen Punkt P mit der Kugelfläche. Die Strecke MP hat Länge R."],
    [118,"Das Lot von M auf die Ebene endet in F. Seine Länge d ist der Abstand der Ebene vom Kugelmittelpunkt."],
    [125,"FP liegt ganz in der Ebene. MF steht darauf senkrecht. Nenne die Länge von FP klein r."],
    [133,"Von der Seite siehst du das rechtwinklige Dreieck in wahrer Größe. Die Hypotenuse ist der Kugelradius. Es gilt R Quadrat gleich d Quadrat plus r Quadrat."],
    [141,"Jeder Schnittpunkt hat damit denselben Abstand von F. Auch umgekehrt trifft jeder Punkt der Ebene mit diesem Abstand die Kugelfläche. F ist die Kreismitte."]
  ]},
  {paint:number,paper:"meadow",lines:[
    [150,"Schneide unsere Kugel mit der Ebene z gleich vier. Der Mittelpunkt war eins, minus zwei, eins."],
    [156,"Beim Lot auf eine waagerechte Ebene bleiben x und y gleich. Nur die Höhe wird vier."],
    [161,"Der Abstand ist der Betrag von vier minus eins, also drei."],
    [166,"Das Quadrat des Schnittkreisradius ist 25 minus neun. Der Radius ist vier. Einfach fünf minus drei zu rechnen würde die rechtwinklige Lage übergehen."],
    [174,"Auch für eine geneigte Ebene gilt dieselbe Rechnung mit dem Lotfuß."]
  ]},
  {paint:cases,paper:"tide",lines:[
    [179,"Geht die Ebene durch den Mittelpunkt, ist d null. Der Schnittkreis hat dann den vollen Kugelradius."],
    [186,"Solange der Abstand kleiner als R ist, bleibt unter der Wurzel eine positive Zahl. Der Schnitt ist ein Kreis."],
    [197,"Bei d gleich R bleibt der Lotfuß allein. Die Ebene berührt die Kugelfläche."],
    [206,"Bei noch größerem Abstand gibt es keinen Schnittpunkt. Das Quadrat einer reellen Länge wäre negativ."]
  ]},
  {paint:touch,paper:"linen",lines:[
    [213,"Umgekehrt sei T ein Punkt der Kugelfläche. Lege durch T die Ebene senkrecht zum Radius MT."],
    [220,"Für jeden weiteren Punkt X dieser Ebene erhalten wir wieder ein rechtwinkliges Dreieck. Die Strecke MX ist die Hypotenuse."],
    [229,"Für X ungleich T kommt zu R Quadrat eine positive Zahl hinzu. Alle anderen Punkte liegen also außerhalb. Damit ist die Berührung bewiesen."],
    [237,"Der Pfeil von M nach T ist eine Normale. Sein Skalarprodukt mit jedem Pfeil von T zu einem Ebenenpunkt X ergibt null. Die Buchstaben stehen hier für Ortsvektoren."],
    [248,"Auch die Eindeutigkeit folgt. Jede Ebene mit einzigem Schnittpunkt T hat dort ihren Lotfuß. Durch T gibt es nur eine Ebene mit dieser Normalenrichtung."]
  ]}
],{cover:32});
