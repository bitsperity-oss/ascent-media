import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { spaceFrame,delta3,move3,scale3 } from "../../shared/math/models/space-frame.js";
import { threePosts } from "../../shared/math/scenes/three-posts.js";
import { affineNet } from "../../shared/math/view/affine-net.js";
import { spot3,vector3 } from "../../shared/math/view/space.js";
import { group,label,line,polygon } from "../../shared/math/view/draw.js";
import { notation,tint,frac } from "../../shared/math/view/notation.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { decimal } from "../../shared/math/view/plot.js";

const A=[1,1,1],B=[5,1,2],C=[1,4,3],u=delta3(A,B),v=delta3(A,C);
const posts=threePosts();
const names=(ctx,p,c,points=[A,B,C],codes="ABC")=>points.forEach((P,i)=>
  spot3(ctx,p,c,P,{ink:p.ink,name:codes[i],offset:[[-22,15],[24,16],[-24,-6]][i],r:6.4}));
function meadow({ctx,p,m}){
  posts(ctx,p,[A,B,C],{turn:m.range(1,21),labels:m.range(2,5),ropes:m.range(6,11),sheet:m.range(14,22)});
}
function hinge({ctx,p,m}){
  const c=spaceFrame({target:[3,1,1.5],center:[377,187],yaw:.31,pitch:.39,unit:91});
  const phi=m.at(track([0,.6],[7,-.94],[14,2.38],[23,.67]));
  const radius=[-Math.sin(phi)/Math.sqrt(17),Math.cos(phi),4*Math.sin(phi)/Math.sqrt(17)];
  const Q=move3(A,u,.6);
  affineNet(ctx,p,c,A,u,radius,{s:[-.23,1.23],t:[-1.6,1.6],step:.2,fill:p.other+"34"});
  line(ctx,[move3(A,u,-.25),move3(A,u,1.25)].map(c.project),p.mark,5);
  [A,B,Q].forEach((P,i)=>spot3(ctx,p,c,P,{ink:p.ink,name:"ABC"[i],offset:[0,i===2?-24:24],r:6.4}));
  label(ctx,"C = A + 0,6 · (B − A)",380,366,{size:29,color:p.ink});
}
function pair({ctx,p,m}){
  const c=spaceFrame({target:B,center:[521,311],yaw:.42,pitch:.52,unit:82});
  const k=m.range(14,22);
  group(ctx,{opacity:k},()=>{
    affineNet(ctx,p,c,A,u,v,{fill:p.grid,step:.25});
    polygon(ctx,[A,B,C].map(c.project),p.other+"1f");
  });
  vector3(ctx,p,c,A,B,{t:m.range(1,6),ink:p.mark,width:6});
  vector3(ctx,p,c,A,C,{t:m.range(7,13),ink:p.other,width:6});
  names(ctx,p,c);
  group(ctx,{opacity:m.range(3,5)},()=>label(ctx,"u",...move3(c.project(move3(A,u,.54)),[0,25]),{size:29,color:p.mark}));
  group(ctx,{opacity:m.range(8,10)},()=>label(ctx,"v",...move3(c.project(move3(A,v,.5)),[-26,0]),{size:29,color:p.other}));
}
function vectors({ctx,p,m}){
  arrayMath(ctx,p,["u =",col(B),"−",col(A),"=",col(u,{ink:p.mark})],380,104,{height:144});
  group(ctx,{opacity:m.range(7,10)},()=>arrayMath(ctx,p,["v =",col(C),"−",col(A),"=",col(v,{ink:p.other})],380,291,{height:144}));
}
const moves=track([0,[0,0]],[6,[1,0]],[9,[1,0]],[15,[1,1]],[18,[1,1]],
  [24,[.5,.5]],[27,[.5,.5]],[33,[-.5,.5]],[37,[-.5,.5]],[43,[-.5,1.25]]);
function walk({ctx,p,m}){
  const c=spaceFrame({target:A,center:[308,249],unit:54,yaw:.33,pitch:.47});
  const w=affineNet(ctx,p,c,A,u,v,{s:[-.65,1.35],t:[-.38,1.36],fill:p.grid,step:.25});
  polygon(ctx,[A,B,C].map(c.project),p.other+"24",p.other,1.6);
  names(ctx,p,c);
  const [s,t]=m.at(moves);
  w.walk(s,t,{name:"",arrow:6,tip:Math.hypot(s,t)>.02});
  notation(ctx,p,["X = A +",tint("("+decimal(s,2)+") u",p.mark),"+",tint("("+decimal(t,2)+") v",p.other)],380,361,{size:33});
}
function twoRoutes({ctx,p,m}){
  const c=spaceFrame({target:A,center:[170,279],unit:76,yaw:.42,pitch:.52});
  const w=affineNet(ctx,p,c,A,u,v,{step:.25,fill:p.grid});
  names(ctx,p,c);
  const a=.75,b=.5;
  w.walk(a,b,{name:"X",offset:[16,-20]});
  group(ctx,{opacity:m.range(3,8)},()=>w.walk(a,b,{reverse:true}));
  notation(ctx,p,"A + s u + t v = A + t v + s u",380,355,{size:35});
}
function equation({ctx,p,m}){
  arrayMath(ctx,p,["X =",col(A),"+ s",col(u,{ink:p.mark}),"+ t",col(v,{ink:p.other})],380,104,{height:152});
  const k=m.range(10,12);
  group(ctx,{opacity:1-k},()=>notation(ctx,p,"s, t ∈ ℝ",380,294,{size:39}));
  group(ctx,{opacity:k},()=>arrayMath(ctx,p,[col(["x","y","z"]),"=",col(["1 + 4s","1 + 3t","1 + s + 2t"])],380,291,{height:160}));
}
function witness({ctx,p,m}){
  const k=m.range(6,13),c=spaceFrame({target:A,center:[169,300],unit:67,yaw:.44,pitch:.52});
  const w=affineNet(ctx,p,c,A,u,v);
  names(ctx,p,c);
  const R=w.walk(.5,1),S=move3(R,[0,0,1],k);
  if(k){
    line(ctx,[R,S].map(c.project),p.mark,3,[4,5]);
    spot3(ctx,p,c,S,{ink:p.mark,name:"Q",offset:[22,1]});
  }
  spot3(ctx,p,c,R,{name:"P",ink:p.ink,offset:[17,25]});
  notation(ctx,p,"P(3 | 4 | 3,5)",580,83,{size:29});
  group(ctx,{opacity:m.range(9,12)},()=>notation(ctx,p,"Q(3 | 4 | 4,5)",580,135,{ink:p.mark,size:29}));
  label(ctx,"Dieselben x- und y-Werte",380,358,{size:24,color:p.ink});
}
function shift({ctx,p,m}){
  const c=spaceFrame({target:A,center:[149,279],unit:71,yaw:.39,pitch:.47});
  const w=affineNet(ctx,p,c,A,u,v,{s:[-.1,1.13],t:[-.13,1.12],step:.25});
  const R=w.at(.5,1),k=m.range(4,8);
  names(ctx,p,c);
  group(ctx,{opacity:1-k},()=>w.walk(.5,1,{name:"P",offset:[8,-22]}));
  group(ctx,{opacity:k},()=>{
    vector3(ctx,p,c,B,move3(B,u,-.5),{ink:p.mark,width:6});
    vector3(ctx,p,c,move3(B,u,-.5),R,{ink:p.other,width:6});
    spot3(ctx,p,c,R,{name:"P",ink:p.ink,offset:[8,-22]});
  });
  notation(ctx,p,["P = A +",frac(1,2),"u + v = B −",frac(1,2),"u + v"],380,348,{size:32});
}
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:36});
sequence([
  {paint:meadow,paper:"meadow",lines:[
    [0,"Drei Pflöcke auf der Wiese. Jeder ragt anders hoch aus dem Boden. Könntest du ein ebenes Brett so auflegen, dass es alle drei Spitzen berührt?"],
    [8,"Die gespannte Schnur zeigt ein Dreieck. A, B und C sollen Punkte sein. Von der Dicke des Holzes und der Schnur sehen wir ab."],
    [16,"Wir verlängern die Fläche in Gedanken in alle Richtungen. Gibt es genau eine solche Ebene? Die Antwort hängt davon ab, wie die drei Punkte liegen."]
  ]},
  {paint:hinge,paper:"night",lines:[
    [25,"Ein Gegenversuch. Setze C zwischen A und B auf dieselbe Gerade. Das Brett berührt alle drei Punkte."],
    [33,"Jetzt dreht es sich um die Gerade. Alle drei Punkte bleiben an ihrem Ort. Unendlich viele Ebenen passen zu denselben Daten."],
    [41,"C liegt hier sechs Zehntel des Weges von A nach B. Der Pfeil von A nach C ist ein Vielfaches des ersten Pfeils. Uns fehlt eine zweite Richtung."]
  ]},
  {paint:pair,paper:"linen",lines:[
    [50,"Zurück zur Wiese. Von A nach B zeigt u. Entlang dieser Richtung können wir vor und zurück."],
    [58,"Der Pfeil v von A nach C führt von der ersten Geraden weg. Keine Streckung und keine Umkehr von u kann das leisten."],
    [66,"Wir nennen die beiden Vektoren linear unabhängig. Sie spannen eine Ebene auf. Der Winkel zwischen ihnen braucht kein rechter zu sein."]
  ]},
  {paint:vectors,paper:"tide",lines:[
    [75,"Lege den Ursprung am Boden fest. Die Spitzen haben die Koordinaten A(1|1|1), B(5|1|2) und C(1|4|3). Ziehe jeweils den Start vom Ziel ab."],
    [83,"u führt vier in x-Richtung und eins nach oben. v führt drei in y-Richtung und zwei nach oben."],
    [91,"Warum ist die Unabhängigkeit hier sofort klar? Im ersten Pfeil ist der y-Anteil null. In jedem Vielfachen bleibt er null. Im zweiten Pfeil beträgt er drei."]
  ]},
  {paint:walk,paper:"meadow",lines:[
    [100,"Starte bei A. Der Faktor s sagt, wie weit du in Richtung u gehst. Bei s gleich eins und t gleich null landest du auf B."],
    [109,"Gehe von dort noch einmal den zweiten Pfeil v. Das ist erlaubt, denn ein Vektor kann parallel verschoben werden. Der neue Punkt ist die vierte Ecke."],
    [118,"Halbiere beide Schritte. Der neue Ort ist die Mitte von BC. Im Dreieck ist das bereits die Grenze. In der Ebene geht es weiter."],
    [127,"Ein negatives s führt entgegen der ersten Richtung. Auch dieser Ort gehört zur Ebene, obwohl er außerhalb des Dreiecks liegt."],
    [136,"Der zweite Schritt kann größer als eins sein. s und t dürfen unabhängig voneinander alle reellen Werte annehmen. Das sichtbare Netz hat einen Rand, die Ebene keinen."]
  ]},
  {paint:twoRoutes,paper:"night",lines:[
    [145,"Tausche die Reihenfolge der Wege. Die gegenüberliegenden Seiten des kleinen Parallelogramms sind parallel und gleich lang. Der Zielpunkt bleibt derselbe."],
    [153,"Umgekehrt kannst du jeden Zielpunkt X der Ebene erreichen. Ziehe durch X eine Parallele zu v. Sie trifft die erste Gerade in genau einem Punkt."],
    [161,"Dieser Treffpunkt legt den ersten Schritt fest, der Rest den zweiten. Weil die Richtungen unabhängig sind, gibt es für X genau ein solches Zahlenpaar."]
  ]},
  {paint:equation,paper:"linen",lines:[
    [170,"Wir schreiben Punkte mit ihren Ortsvektoren. A ist der feste Stützvektor, u und v sind die Spannvektoren. s und t heißen Parameter."],
    [179,"Die gesamte Zeile ist eine Parameterdarstellung der Ebene. Lies nun von oben nach unten. Die erste Koordinate enthält nur s, die zweite nur t."],
    [188,"In der Höhe wirken beide mit. Jedes eingesetzte Paar muss in allen drei Zeilen dasselbe sein. So kannst du prüfen, ob ein Punkt auf der Fläche sitzt."]
  ]},
  {paint:rows([[0,"P(3 | 4 | 3,5)"],[6,["3 = 1 + 4s","⇒","s =",frac(1,2)]],
    [12,"4 = 1 + 3t   ⇒   t = 1"],[17,["1 +",frac(1,2),"+ 2 · 1 = 3,5"]]]),paper:"tide",lines:[
    [197,"Nimm P mit den Koordinaten drei, vier und dreieinhalb. Aus der ersten Zeile folgt s gleich ein halb."],
    [205,"In der zweiten Zeile muss eins plus drei t den Wert vier ergeben. Also ist t genau eins."],
    [213,"Mit diesen beiden Werten ergibt die letzte Zeile dreieinhalb. Das stimmt mit der Höhe überein. P gehört zur Ebene."]
  ]},
  {paint:witness,paper:"clay",lines:[
    [222,"Auf dem Netz liegt P eine halbe Masche in der ersten und eine ganze in der zweiten Spannrichtung von A entfernt."],
    [230,"Hebe P um eine Einheit senkrecht nach oben zu Q. Seine ersten zwei Koordinaten erzwingen in diesem Beispiel weiterhin s gleich ein halb und t gleich eins."],
    [238,"Die dritte Zeile passt jetzt nicht. Q liegt außerhalb. Bei anderen Spannvektoren können andere Zeilen die unabhängigen Bedingungen liefern. Prüfe immer alle drei."]
  ]},
  {paint:shift,paper:"meadow",lines:[
    [247,"Muss A der Stützpunkt sein? Starte jetzt bei B. Um P zu erreichen, gehst du erst eine halbe Einheit des ersten Pfeils zurück."],
    [255,"Der zweite Schritt bleibt gleich. Der Start hat sich um u verschoben, dafür ist der erste Faktor um eins gesunken."],
    [263,"Zu jedem alten Paar s und t gehört am neuen Start das Paar s minus eins und t. Das geht auch rückwärts. Beide Beschreibungen liefern dieselbe Punktmenge."]
  ]},
  {paint:({ctx,p,m})=>posts(ctx,p,[A,B,C],{turn:1-m.range(1,17),sheet:1-.77*m.range(8,18)}),paper:"meadow",lines:[
    [272,"Jetzt kennen wir die Antwort für die Wiese. Jede Ebene durch die drei Spitzen muss beide Richtungen und alle daraus gebauten Wege enthalten."],
    [281,"Diese Wege füllen genau eine Ebene. Drei Punkte, die kein echtes Dreieck bilden, lassen dagegen eine Drehung zu. Drei verschiedene Höhen allein entscheiden das noch nicht."]
  ]}
],{cover:20});
