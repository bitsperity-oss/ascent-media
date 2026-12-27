import { sequence } from "../../shared/math/stage/sequence.js";
import { nightGrass,glow } from "../../shared/math/material/fireflies.js";
import { spaceFrame,move3,delta3 } from "../../shared/math/models/space-frame.js";
import { difference,translate,float3 } from "../../shared/math/models/triple.js";
import { planeGrid,axes3,spot3,shadows3,vector3,components3 } from "../../shared/math/view/space.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";

const field=nightGrass(85);
const A=[1,1,1],v=[1,4,3],C=[1,2,0];
const B=float3(translate(A,v)),D=float3(translate(C,v)),u=float3(difference(B,A));
const side=[21,52,425,305];
function space(ctx,p,view=side,yaw=2.61,dark=false){
  const c=spaceFrame({view,yaw,pitch:.32});
  if(dark){field(ctx);box(ctx,0,0,760,400,"#0c252f66");}
  planeGrid(ctx,p,c,2,{fill:p.grid});
  axes3(ctx,p,c,{originName:"",labels:true,numberEvery:2,size:24,tickSize:18});
  return c;
}
function pin(ctx,p,c,q,name,ink=p.mark,offset=[-19,-20]){
  spot3(ctx,p,c,q,{name,ink,offset});
}
function column(ctx,p,point,x,y,title,k=1){
  group(ctx,{opacity:k},()=>{
    label(ctx,title,x,y-94,{size:29,color:p.ink});
    arrayMath(ctx,p,[col(point,{ink:p.mark})],x,y+10,{size:47});
  });
}
function locate({ctx,p,m}){
  const c=space(ctx,p,side,2.61,true);
  const a=[m.range(6,11),m.range(12,17),m.range(20,25)];
  const P=components3(ctx,p,c,[0,0,0],A,{progress:a,inks:[p.mark,p.other,p.ink]});
  glow(ctx,...c.project(P),35,"#fff292");
  group(ctx,{opacity:m.range(26,30)},()=>{
    shadows3(ctx,p,c,A);
    pin(ctx,p,c,A,"A",p.mark,[-25,-15]);
  });
  box(ctx,467,22,234,355,"#112839c7",24);
  label(ctx,"Ort A",584,58,{color:p.ink,face:"Fraunces",size:37});
  for(const [j,n] of ["x","y","z"].entries()){
    label(ctx,n+" = "+(a[j]===1?"1":"?"),584,129+j*68,{size:33,color:a[j]?p.mark:p.ink});
  }
  group(ctx,{opacity:m.range(26,30)},()=>label(ctx,"(1 | 1 | 1)",584,348,{size:34,color:p.mark}));
}
function travel({ctx,p,m}){
  const c=space(ctx,p);
  const t=[m.range(0,6),m.range(7,14),m.range(15,22)];
  components3(ctx,p,c,A,v,{progress:t,inks:[p.ink,p.other,p.mark]});
  vector3(ctx,p,c,A,B,{t:m.range(23,28),width:5.5});
  pin(ctx,p,c,A,"A",p.ink,[-21,-19]);
  group(ctx,{opacity:t[2]},()=>pin(ctx,p,c,B,"B",p.mark,[20,-14]));
  column(ctx,p,v,583,161,"Schritt v");
  group(ctx,{opacity:m.range(22,26)},()=>label(ctx,"B (2 | 5 | 4)",583,335,{color:p.ink,size:29}));
}
const row=(ctx,p,t,x,y,k)=>group(ctx,{opacity:k},()=>arrayMath(ctx,p,t,x,y,{size:39,width:699,height:111}));
function reckon({ctx,p,m}){
  row(ctx,p,["A + v = B","   ",col(A),"+",col(v,{ink:p.mark}),"=",col(B)],380,68,1);
  row(ctx,p,[col(B),"−",col(A),"=",col(["2 − 1","5 − 1","4 − 1"]),"=",col(v,{ink:p.mark})],380,202,m.range(9,12));
  row(ctx,p,["B → A", "   ",col(A),"−",col(B),"=",col(["−1","−4","−3"],{ink:p.other})],380,334,m.range(21,24));
}
function copy({ctx,p,m}){
  const c=space(ctx,p,[66,46,621,309],m.at(track([0,2.59],[27,2.59],[36,1.9],[44,2.66])),true);
  const t=m.range(7,17),U=move3(A,delta3(A,C),t),V=move3(U,u);
  vector3(ctx,p,c,A,B,{ink:p.other,width:6});
  vector3(ctx,p,c,U,V,{ink:p.mark,width:6});
  for(const [q,n] of [[A,"A"],[B,"B"]])pin(ctx,p,c,q,n,p.other,n==="A"?[-23,-23]:[17,-21]);
  group(ctx,{opacity:m.range(12,17)},()=>{
    line(ctx,[c.project(A),c.project(U)],p.ink,1.8,[4,6]);
    line(ctx,[c.project(B),c.project(V)],p.ink,1.8,[4,6]);
    pin(ctx,p,c,U,"C",p.mark,[-20,18]);pin(ctx,p,c,V,"D",p.mark,[20,18]);
  });
  column(ctx,p,v,666,155,"v");
}
function compose({ctx,p,m}){
  row(ctx,p,[col(C),"+",col(v,{ink:p.mark}),"=",col(D)],380,68,1);
  row(ctx,p,[col(D),"−",col(C),"=",col(u,{ink:p.mark}),"=",col(B),"−",col(A)],380,202,m.range(9,12));
  row(ctx,p,["A  →  C", "   ",col(C),"−",col(A),"=",col([0,1,"−1"],{ink:p.other})],380,335,m.range(20,23));
}
function together({ctx,p,m}){
  const c=space(ctx,p,[51,48,572,306],2.55);
  const w=delta3(A,C);
  vector3(ctx,p,c,A,C,{ink:p.other,t:m.range(0,5)});
  vector3(ctx,p,c,C,D,{ink:p.mark,t:m.range(7,12)});
  vector3(ctx,p,c,A,D,{ink:p.ink,t:m.range(15,21),dash:[7,4]});
  for(const [q,n,offset] of [[A,"A",[-22,-20]],[C,"C",[-24,22]],[D,"D",[24,-15]]])pin(ctx,p,c,q,n,p.ink,offset);
  arrayMath(ctx,p,[col(w,{ink:p.other}),"+",col(v,{ink:p.mark}),"=",col(delta3(A,D))],612,147,{size:32,width:259});
  label(ctx,"w + v",609,239,{size:29,color:p.ink});
}
sequence([
  {paint:locate,paper:"night",lines:[
    [0,"Wo schwebt das Licht? Lege einen Ursprung im Tal fest und wähle drei senkrechte Achsen mit derselben Längeneinheit."],
    [7,"Die erste Zahl gehört zur x-Achse. Vom Ursprung gehen wir eine Einheit in positiver x-Richtung."],
    [14,"Die zweite Zahl zählt parallel zur y-Achse. Auch dort kommt eine Einheit hinzu."],
    [21,"Die dritte Zahl ist die Höhe über der xy-Ebene. Steige eine Einheit nach oben."],
    [29,"Das geordnete Tripel (1 | 1 | 1) beschreibt den Ort A. Seine Schatten lassen jeweils eine der drei Koordinaten weg."]
  ]},
  {paint:travel,paper:"linen",lines:[
    [40,"Jetzt starten wir bei A. Das nächste Tripel beschreibt einen Schritt. In x-Richtung geht es um eins weiter."],
    [48,"In y-Richtung kommen vier Einheiten dazu. Der mittlere Eintrag ist die Änderung, unabhängig vom Startwert."],
    [56,"Die Höhe wächst um drei. Jede einzelne Änderung ist genau einer Richtung zugeordnet."],
    [64,"Der direkte Pfeil führt zum selben Ziel B. Er ist ein Vertreter des Verschiebungsvektors v."],
    [73,"Aus eins plus eins wird zwei, aus eins plus vier wird fünf und aus eins plus drei wird vier. So entstehen die Koordinaten von B."]
  ]},
  {paint:reckon,paper:"tide",lines:[
    [83,"Die Spalten für A und B geben ihre Koordinaten an. Der Pfeil dazwischen beschreibt die Änderung. Ein Ort plus ein Schritt ergibt einen Ort."],
    [93,"Sind Anfang und Ende bekannt, ziehe in jeder Zeile den Anfang vom Ende ab. B minus A liefert wieder den Verschiebungsvektor."],
    [105,"Von B zurück nach A drehen sich alle Vorzeichen um. Die Länge bleibt gleich. Der Gegenvektor zeigt in die entgegengesetzte Richtung."],
    [115,"Ein Schritt und sein Gegenvektor ergeben zusammen den Nullvektor. Der Ort bleibt dann unverändert."]
  ]},
  {paint:copy,paper:"night",lines:[
    [125,"Hebe eine Kopie des Pfeils an. Kann derselbe Schritt an einer anderen Stelle anfangen?"],
    [134,"Verschiebe die beiden Enden gleich weit in dieselbe Richtung. Länge und Orientierung des Pfeils bleiben dabei erhalten."],
    [144,"Der zweite Pfeil beginnt am Boden bei C und endet in D. Die Orte sind neu, die drei Änderungen sind dieselben."],
    [154,"Drehen wir den Blick, können Pfeile im Bild kürzer wirken. Wir drehen hier nur die Kamera. Im Raum bleiben beide Pfeile gleich gerichtet und gleich lang."],
    [165,"Gleiche Richtung allein genügt nicht. Ein doppelt so langer Pfeil stünde für einen doppelt so großen Schritt."]
  ]},
  {paint:compose,paper:"clay",lines:[
    [175,"C liegt bei (1 | 2 | 0). Addiere den Schritt (1 | 4 | 3). Das neue Ziel D liegt bei (2 | 6 | 3)."],
    [185,"Beide Differenzen liefern denselben Vektor. Sie verbinden verschiedene Punktpaare."],
    [196,"Für den Weg von A nach C brauchen wir einen anderen Schritt w. Keine Änderung in x, eins weiter in y, eine Einheit hinunter."]
  ]},
  {paint:together,paper:"meadow",lines:[
    [205,"Zuerst w von A nach C. Dann v von C nach D. Die Schritte hängen mit ihren Enden aneinander."],
    [214,"In jeder Richtung addieren wir die Änderungen. Null plus eins, eins plus vier, minus eins plus drei."],
    [223,"Der Gesamtweg als Verschiebung ist (1 | 5 | 2). Die Lage des Lichts und die Änderung seiner Lage spielen verschiedene Rollen."]
  ]}
],{cover:147});
