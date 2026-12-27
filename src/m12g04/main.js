import { sequence } from "../../shared/math/stage/sequence.js";
import { spaceFrame,origin,move3,scale3 } from "../../shared/math/models/space-frame.js";
import { spatialArc } from "../../shared/math/models/spatial-arc.js";
import { group,line,label,arrow } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { loomFrame } from "../../shared/math/material/loom-frame.js";
import { rightCorner3 } from "../../shared/math/view/angle-space.js";
import { vector3 } from "../../shared/math/view/space.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { notation,pow,frac,parens,tint } from "../../shared/math/view/notation.js";
import { crossRows } from "../../shared/math/view/cross-rows.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { decimal } from "../../shared/math/view/plot.js";

const sky=landscape(),O=origin,u=[2,0,0],v=[1,1,0],n=[0,0,2];
const slate=(ctx,p,c,A,B,{names=true,first="u",second="v"}={})=>{
  vector3(ctx,p,c,O,A,{ink:p.mark,width:6});
  vector3(ctx,p,c,O,B,{ink:p.other,width:6});
  if(names){
    label(ctx,first,...move3(c.project(A),[21,16]),{color:p.mark,size:26,weight:600});
    label(ctx,second,...move3(c.project(B),[-20,-21]),{color:p.other,size:26,weight:600});
  }
};
function dawn({ctx,p,m}){
  const turn=m.range(0,21),fade=m.range(15,23);
  const c=spaceFrame({target:[1.5,.5,.1],center:[380,218],unit:170,pitch:.42+.71*turn,yaw:.24-.66*turn});
  group(ctx,{opacity:1-fade},()=>sky(ctx,760,400,"dawn",731));
  loomFrame(ctx,c,O,u,v,{cloth:1-.63*fade,trim:1});
  group(ctx,{opacity:m.range(7,11)},()=>slate(ctx,{mark:"#913b17",other:"#183d6b"},c,u,v));
}
function surface({ctx,p,m}){
  const t=m.range(5,14),h=1.36-.98*t,b=Math.sqrt(2-h*h),w=[b,h,0];
  const c=spaceFrame({target:O,center:[113,292],pitch:Math.PI/2,yaw:0,unit:145});
  loomFrame(ctx,c,O,u,w,{cloth:.61,trim:.34});
  slate(ctx,p,c,u,w);
  const P=[b,0,0];
  line(ctx,[c.project(w),c.project(P)],p.ink,3.7,[5,6]);
  rightCorner3(ctx,p,c,w,P,u,{mark:.13});
  label(ctx,"h",...move3(c.project([b,h/2,0]),[19,0]),{size:25,color:p.ink});
  notation(ctx,p,["A = |u| h ≈",decimal(2*h,2)],380,365,{size:35});
}
function orientation({ctx,p,m},reverse=false){
  const k=reverse?1:m.range(0,10);
  const c=spaceFrame({target:O,center:[219,reverse?191:310],unit:reverse?93:124,
    yaw:-.47+.31*k,pitch:1.55-.77*k});
  const U=reverse?v:u,V=reverse?u:v,N=reverse?scale3(n,-1):n;
  const arc=spatialArc(U,V),amount=m.range(.1,6.6);
  const theta=t=>c.project(move3(O,arc.at(t),.67));
  loomFrame(ctx,c,O,u,v,{cloth:.35,trim:.37});
  slate(ctx,p,c,u,v);
  line(ctx,Array.from({length:48},(_,i)=>theta(amount*i/47)),p.ink,3.8);
  if(amount>.3)arrow(ctx,theta(amount-.25),theta(amount),p.ink,4.1,13);
  const grow=m.range(5,12);
  group(ctx,{opacity:grow},()=>{
    vector3(ctx,p,c,O,N,{ink:p.ink,t:grow,width:6.7,head:19});
    if(grow===1){
      rightCorner3(ctx,p,c,u,O,N,{mark:.2});
      rightCorner3(ctx,p,c,v,O,N,{mark:.19});
    }
  });
  const title=reverse?"v × u":"u × v";
  group(ctx,{opacity:m.range(8,12)},()=>{
    notation(ctx,p,title,548,reverse?237:282,{size:39,ink:p.ink});
    label(ctx,reverse?"entgegengesetzte Richtung":"senkrecht auf u und v",551,reverse?296:342,{color:p.other,size:23,max:357});
  });
}
const square=x=>pow(x,2),ulen=square("|u|"),vlen=square("|v|");
const rows=(items,size=34)=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size});
const cross=["br − cq","cp − ar","aq − bp"];
function orthogonal({ctx,p,m}){
  arrayMath(ctx,p,[col(["a","b","c"],{ink:p.mark}),"×",col(["p","q","r"],{ink:p.other}),"=",col(cross)],380,82,{size:36,height:145});
  const tokens=["a(br − cq)","+ b(cp − ar)","+ c(aq − bp)"];
  group(ctx,{opacity:m.range(3,5)},()=>notation(ctx,p,tokens,380,214,{size:32}));
  group(ctx,{opacity:m.range(10,13)},()=>notation(ctx,p,[tint("abr",p.mark),tint("− acq",p.other),"+ bcp",tint("− abr",p.mark),
    tint("+ acq",p.other),"− bcp"],380,283,{size:30}));
  group(ctx,{opacity:m.range(17,19)},()=>notation(ctx,p,"u · (u × v) = 0",380,357,{size:35}));
}
function coordinates({ctx,p,m}){
  arrayMath(ctx,p,[col([2,0,0],{ink:p.mark}),"×",col(v,{ink:p.other}),"=",col(n)],380,92,{size:40,height:165});
  group(ctx,{opacity:m.range(5,7)},()=>notation(ctx,p,"0 · 0 − 0 · 1 = 0",380,211,{size:30}));
  group(ctx,{opacity:m.range(7,9)},()=>notation(ctx,p,"0 · 1 − 2 · 0 = 0",380,272,{size:30}));
  group(ctx,{opacity:m.range(9,11)},()=>notation(ctx,p,"2 · 1 − 0 · 1 = 2",380,337,{size:33,ink:p.mark}));
}
function closing({ctx,p,m}){
  const c=spaceFrame({target:O,center:[189,253],unit:124,pitch:.82,yaw:.04});
  const t=1-m.range(1,11),w=[1,t,0],normal=[0,0,2*t];
  loomFrame(ctx,c,O,u,w,{trim:.44,cloth:.47});
  slate(ctx,p,c,u,w);
  if(t)vector3(ctx,p,c,O,normal,{ink:p.ink,width:5});
  notation(ctx,p,["|u × v| ≈",decimal(2*t,2)],390,342,{size:38});
}
sequence([
  {paint:dawn,paper:"meadow",lines:[
    [0,"Ein Stück Leinen sitzt in einem schrägen Rahmen. Die Kamera fährt darüber hinweg. Das Tuch bleibt gleich groß, obwohl sein Bild breiter wird."],
    [8,"Zwei Kanten beginnen an derselben Ecke. Nenne sie u und v. Sie spannen ein Parallelogramm auf."],
    [16,"Wir wollen seine Fläche und zugleich die Richtung festhalten, in die diese Seite des Tuchs zeigt. Beides passt in einen einzigen Pfeil."]
  ]},
  {paint:surface,paper:"linen",lines:[
    [25,"Schau senkrecht auf den Rahmen. Die erste Seite hat Länge zwei. Für die Fläche multiplizieren wir sie mit der Höhe h der anderen Spitze über der Grundlinie."],
    [33,"Jetzt klappen wir das Gelenk zu. Beide Seitenlängen bleiben gleich. Die Höhe und damit auch die Fläche nehmen ab."],
    [41,"Ist α der Winkel zwischen u und v, ergibt sich die Höhe aus der Länge von v mal Sinus von α. Auch beim stumpfen Winkel bleibt diese Höhe positiv."]
  ]},
  {paint:rows([[0,"A = |u| h = |u| |v| sin α"],
    [7,[square("A"),"=",ulen,vlen,parens(["1 −",pow("cos",2),"α"])]],
    [15,[square("A"),"=",ulen,vlen,"−",square(parens("u · v"))]]],36),paper:"tide",lines:[
    [50,"Halten wir die Flächenformel fest. Für den Winkel nehmen wir zunächst zwei nicht parallele Vektoren mit positiver Länge."],
    [57,"Quadriere beide Seiten. Wegen Sinus Quadrat plus Kosinus Quadrat gleich eins können wir den Sinus durch den Kosinus ersetzen."],
    [65,"Im abzuziehenden Teil steht jetzt das Quadrat des Skalarprodukts. Merke dir diese Zeile. Damit prüfen wir später die Länge des neuen Pfeils."]
  ]},
  {paint:f=>orientation(f),paper:"meadow",lines:[
    [74,"Die Fläche legt eine Länge fest. Welche von den beiden senkrechten Richtungen wählen wir? Folge der kurzen Drehung von u nach v."],
    [82,"Krümme die Finger deiner rechten Hand von u nach v. Der ausgestreckte Daumen zeigt in die gewählte Richtung. Das ist die Rechte-Hand-Regel."],
    [90,"Der Pfeil steht auf beiden Kanten senkrecht. Seine Länge ist die Fläche des Parallelogramms. Wir nennen ihn u Kreuz v."]
  ]},
  {paint:f=>orientation(f,true),paper:"clay",lines:[
    [98,"Vertausche die Reihenfolge. Die Drehung verläuft nun von v nach u. Die Fläche bleibt gleich."],
    [106,"Der Daumen zeigt auf die andere Seite. Deshalb ist v Kreuz u der Gegenvektor zu u Kreuz v. Beim Skalarprodukt war die Reihenfolge gleichgültig."]
  ]},
  {paint:({ctx,p,m})=>crossRows(ctx,p,{rows:i=>i?m.range(7*i,7*i+2):1,size:40}),paper:"linen",lines:[
    [115,"Wie rechnet man diesen Pfeil aus? Im rechtshändigen räumlichen Koordinatensystem bilden die y- und z-Koordinaten die erste Komponente."],
    [123,"Nimm u zwei mal v drei minus u drei mal v zwei. Für die zweite Komponente wandern die Indizes im Kreis weiter. Jetzt kommen drei und eins."],
    [131,"Für die dritte Koordinate folgen eins und zwei. Achte auf die Reihenfolge in jeder Differenz. Sie hält die Orientierung fest."],
    [139,"Die dritte Zeile ist die gerichtete Fläche in der xy-Projektion. Die ersten beiden gehören entsprechend zu yz und zx. An den Einheitsvektoren ergibt x Kreuz y die positive z-Richtung."]
  ]},
  {paint:orthogonal,paper:"tide",lines:[
    [148,"Prüfen wir zuerst das Lot. Schreibe u als a, b, c und v als p, q, r. Multipliziere den neuen Vektor skalar mit u."],
    [156,"Löse die drei Klammern auf. Jeder Beitrag erscheint zweimal mit verschiedenen Vorzeichen."],
    [164,"Die Summe ist null. Also steht der neue Pfeil senkrecht auf u, sofern beide Pfeile eine Richtung haben."],
    [172,"Vertausche u und v in derselben Rechnung. Alle Komponenten des Kreuzprodukts wechseln das Vorzeichen. Das Skalarprodukt mit v ist deshalb ebenfalls null."]
  ]},
  {paint:rows([[0,["|u × v|² =",square("(br − cq)"),"+",square("(cp − ar)"),"+",square("(aq − bp)")]],
    [8,["=",square("b"),square("r"),"+",square("c"),square("q"),"− 2bcqr + …"]],
    [16,["=","(a² + b² + c²)(p² + q² + r²) − (ap + bq + cr)²"]],
    [25,["=",ulen,vlen,"−",square(parens("u · v")),"=",square("A")]]],31),paper:"linen",lines:[
    [181,"Jetzt die Länge. Addiere die Quadrate der drei Komponenten. Schon das erste Quadrat liefert zwei reine Quadrate und ein gemischtes Produkt."],
    [189,"Aus allen drei Klammern entstehen sechs reine Quadrate, etwa b Quadrat mal r Quadrat, und drei gemischte Terme wie minus zwei b c q r."],
    [197,"Genau dasselbe liefert diese Differenz. Das erste Produkt enthält neun Quadrate. Beim Abziehen fallen die drei mit passenden Indizes weg. Dazu kommen die drei negativen gemischten Terme."],
    [206,"Wir erhalten das Produkt der Längenquadrate minus das Quadrat des Skalarprodukts. Das war die Formel für A Quadrat. Da beide Längen nichtnegativ sind, stimmt auch die Länge selbst."]
  ]},
  {paint:coordinates,paper:"meadow",lines:[
    [216,"Zurück zum Rahmen. Die erste Kante zeigt zwei Einheiten in x-Richtung. Die zweite geht eine Einheit nach rechts und eine in positive y-Richtung."],
    [224,"In den ersten beiden Komponenten kommt jeweils eine Null aus der z-Zeile vor. Beide Ergebnisse sind null."],
    [232,"In z-Richtung bleibt zwei mal eins minus null. Das Kreuzprodukt ist also null, null, zwei. Grundseite zwei mal Höhe eins ergibt genau die Länge zwei."],
    [240,"Werden die Seiten in Metern gemessen, steht der Betrag des Flächenvektors für zwei Quadratmeter. Ein Dreieck aus den beiden Seiten hätte die halbe Fläche."]
  ]},
  {paint:closing,paper:"linen",lines:[
    [249,"Schiebe die zweite Spitze auf die erste Gerade. Der Rahmen fällt zusammen und mit ihm verschwindet die Höhe."],
    [257,"Bei parallelen Kanten ist das Kreuzprodukt der Nullvektor. Dasselbe passiert, wenn eine Kante selbst die Länge null hat."],
    [265,"Dann bleibt die Flächenzahl null gültig. Eine bestimmte senkrechte Richtung kannst du aus diesem Nullvektor nicht ablesen."]
  ]}
],{cover:11});
