import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { ceramic,moss } from "../../shared/math/material/mosaic.js";
import { frameTiles } from "../../shared/math/view/pythagoras.js";
import { rightMark,wedge } from "../../shared/math/view/angles.js";
import { label,group,line,box,polygon } from "../../shared/math/view/draw.js";
import { interpolate } from "../../shared/math/models/plane.js";

const rug=moss(427);
const note=(ctx,p,s,x,y,size=31)=>label(ctx,s,x,y,{size,color:p.ink,face:"Fraunces"});
function one({ctx,p,m}){
  rug(ctx);
  const a=[166,323],b=[526,323],c=[166,53];
  ceramic(ctx,[a,b,c],{mode:"pearl",shadow:6});
  rightMark(ctx,p,b,a,c,{size:31,ink:"#582f19",weight:3});
  group(ctx,{opacity:m.range(1,6)},()=>{
    note(ctx,p,"a",346,354);note(ctx,p,"b",137,189);
    note(ctx,p,"c",368,162);
  });
  group(ctx,{opacity:m.range(9,13)},()=>{
    wedge(ctx,p,c,b,a,{r:39,ink:"#94361a",text:"α",size:26,offset:34,halo:"#ffead3"});
    wedge(ctx,p,a,c,b,{r:37,ink:"#134955",text:"β",size:26,offset:29,halo:"#ffead3"});
  });
  group(ctx,{opacity:m.range(15,21)},()=>{
    box(ctx,440,64,264,72,"#163733eb",13);
    note(ctx,p,"α + β = 90°",572,100,33);
  });
}
function frame({ctx,p,m}){
  rug(ctx);
  const a=m.range(5,11),b=m.range(19,23);
  const {tiles}=frameTiles(ctx,p,{count:1+3*a,lengths:m.t>=10&&m.t<20,seams:b,marked:m.t<20});
  group(ctx,{opacity:m.range(11,14)},()=>{
    box(ctx,559,130,165,116,"#12332ded",13);
    note(ctx,p,"a + b",642,160);
    note(ctx,p,"(a + b)²",642,213);
  });
  if(m.t>24){
    const v=tiles[0][1];
    group(ctx,{opacity:m.range(24,28)},()=>{
      wedge(ctx,p,tiles[0][2],v,tiles[1][1],{r:32,ink:"#ffe890",text:"?",size:30});
    });
  }
}
function angle({ctx,p,m}){
  const O=[419,79],A=[115,79],B=[647,79],U=[115,307],V=[647,383];
  ceramic(ctx,[A,O,U],{mode:"pearl",shadow:0});ceramic(ctx,[B,V,O],{mode:"amber",shadow:0});
  line(ctx,[A,B],p.ink,3);
  group(ctx,{opacity:m.range(1,6)},()=>{
    wedge(ctx,p,U,O,A,{r:63,ink:p.mark,text:"α",size:30,offset:39});
    wedge(ctx,p,B,O,V,{r:63,ink:p.other,text:"β",size:30,offset:38,arcs:2});
  });
  group(ctx,{opacity:m.range(9,14)},()=>{
    wedge(ctx,p,V,O,U,{r:55,text:"γ",size:28,ink:p.ink,offset:31});
    note(ctx,p,"α + γ + β = 180°",380,39);
  });
  group(ctx,{opacity:m.range(17,21)},()=>{
    rightMark(ctx,p,U,O,V,{size:27,ink:p.ink,weight:3.3});
    note(ctx,p,"γ = 90°",360,270,37);
  });
}
function slides({ctx,p,m}){
  rug(ctx);
  const t=m.at(track([0,0],[7,0],[17,.5],[25,.5],[35,1]));
  const squares=1-m.range(4,7)+m.range(36,40);
  frameTiles(ctx,p,{phase:t,squares,marked:true});
  if(t===1)group(ctx,{opacity:m.range(40,44)},()=>{
    for(const [x,y,s] of [[312,378,"a"],[470,21,"b"]])note(ctx,p,s,x,y,26);
    for(const [x,y,s] of [[200,268,"a"],[561,110,"b"]])note(ctx,p,s,x,y,26);
  });
}
function compare({ctx,p,m}){
  const same=m.range(20,25);
  for(const [i,x] of [74,440].entries()){
    frameTiles(ctx,p,{x,y:42,size:246,phase:i,squares:1,labels:i?["a²","b²"]:["c²"]});
  }
  group(ctx,{opacity:m.range(5,10)},()=>note(ctx,p,"=",380,166,43));
  group(ctx,{opacity:m.range(12,17)},()=>{
    note(ctx,p,"c² = a² + b²",380,348,41);
  });
  group(ctx,{opacity:same},()=>{
    box(ctx,88,11,220,26,p.paper);box(ctx,454,11,220,26,p.paper);
    note(ctx,p,"3² + 4²",563,19,24);note(ctx,p,"5²",197,19,24);
  });
}
function converse({ctx,p,m}){
  const A=[77,300],B=[308,300],C=[77,146],U=[366,300],V=[597,300],W=[366,146];
  function triangle(a,b,c,show){
    polygon(ctx,[a,b,c],p.soft,p.ink,3);
    note(ctx,p,"a",...interpolate(a,b,.5).map((v,i)=>i?v+26:v));
    note(ctx,p,"b",a[0]-26,223);
    note(ctx,p,show?"d":"c",a[0]+145,204);
    if(show)rightMark(ctx,p,b,a,c,{size:20});
  }
  triangle(A,B,C,false);
  group(ctx,{opacity:1-m.range(14,19)},()=>note(ctx,p,"?",107,269,29));
  group(ctx,{opacity:m.range(2,7)},()=>triangle(U,V,W,true));
  note(ctx,p,"a² + b² = c²",193,61);
  group(ctx,{opacity:m.range(8,12)},()=>note(ctx,p,"a² + b² = d²",487,61));
  group(ctx,{opacity:m.range(15,20)},()=>{
    rightMark(ctx,p,B,A,C,{size:20});
    note(ctx,p,"c = d",674,192,32);
    note(ctx,p,"SSS",674,244,28);
  });
}
sequence([
 {paper:"night",paint:one,lines:[
   [0,"Nimm ein beliebiges rechtwinkliges Dreieck. Die beiden Seiten am rechten Winkel heißen Katheten, hier a und b."],
   [8,"Dem rechten Winkel gegenüber liegt die Hypotenuse c. Wir nennen die beiden spitzen Winkel α und β."],
   [16,"Alle drei Winkel zusammen ergeben 180 Grad. Ziehe den rechten Winkel ab. Für α und β bleiben zusammen 90 Grad."]
 ]},
 {paper:"night",paint:frame,lines:[
   [25,"Ein quadratischer Rahmen. Wir legen das Dreieck mit seinem rechten Winkel in eine Ecke."],
   [33,"Drei deckungsgleiche Kopien kommen dazu. Drehe jede gegenüber der vorigen um eine Vierteldrehung."],
   [41,"An jeder Rahmenseite liegt eine lange und eine kurze Kathete. Der Rahmen hat innen also die Seitenlänge a + b.","A = (a + b)²"],
   [49,"Die freie Fläche hat vier gleich lange Seiten c. Das genügt zunächst nur für eine Raute. Sind auch die Ecken rechtwinklig?"]
 ]},
 {paper:"linen",paint:angle,lines:[
   [58,"Betrachte eine Stelle, an der zwei Fliesen die Rahmenkante berühren. Hier liegt der spitze Winkel der einen neben der Lücke und dort der andere."],
   [67,"Entlang der geraden Kante ergänzen sich die drei Winkel zu 180 Grad. Der Winkel in der Lücke heißt γ."],
   [76,"Wir wissen bereits, dass α und β zusammen 90 Grad ergeben. Für γ bleiben also ebenfalls 90 Grad.","γ = 180° − (α + β) = 90°"],
   [85,"Dieselbe Anordnung wiederholt sich an allen vier Ecken. Die freie Fläche ist ein Quadrat mit Seitenlänge c.","A₁ = c²"]
 ]},
 {paper:"night",paint:slides,lines:[
   [94,"Der Rahmen bleibt unverändert. Kannst du die vier Fliesen innen so verschieben, dass zwei freie Quadrate entstehen?"],
   [102,"Schiebe die Fliese rechts unten diagonal zur gegenüberliegenden Ecke. Zwei Hypotenusen treffen sich."],
   [111,"Oben links liegt jetzt ein Rechteck mit den Seiten a und b. Die beiden übrigen Fliesen schließen wir ebenfalls zu einem Rechteck."],
   [120,"Schiebe die obere rechte Fliese nach unten und die untere linke nach rechts. Die Längen jeder Fliese bleiben gleich."],
   [129,"Oben rechts bleiben zwei benachbarte Randstücke der Länge b frei. Die Seiten der kleinen Lücke sind parallel zum Rahmen."],
   [138,"Unten links bleibt entsprechend ein Quadrat der Seite a frei. Beide Lücken zusammen haben den Flächeninhalt a² + b².","A₂ = a² + b²"]
 ]},
 {paper:"meadow",paint:compare,lines:[
   [147,"Vergleiche die Rahmen. In beiden Fällen hat das äußere Quadrat denselben Inhalt. Die vier Fliesen beanspruchen ebenfalls dieselbe Fläche."],
   [156,"Was nach dem Abziehen übrig bleibt, muss gleich groß sein. Damit ist der Satz von Pythagoras bewiesen.","c² = a² + b²"],
   [165,"Zum Beispiel ergeben drei und vier als Katheten die Quadratsumme neun plus sechzehn. Die positive Länge c beträgt fünf.","3² + 4² = 25 = 5²"],
   [174,"Das Beispiel ist eine Probe. Der Beweis brauchte keine bestimmten Längen. Können wir aus der Gleichung auch auf den rechten Winkel schließen?"]
 ]},
 {paper:"tide",paint:converse,lines:[
   [183,"Gegeben ist ein Dreieck mit a² + b² = c². Baue daneben ein rechtwinkliges Dreieck mit den Katheten a und b. Seine dritte Seite heiße d."],
   [192,"Der bewiesene Satz liefert d² = a² + b² = c². Da beide Seitenlängen positiv sind, ist d gleich c."],
   [201,"Die Dreiecke stimmen in allen drei Seiten überein. Nach dem Kongruenzsatz SSS hat auch das erste gegenüber von c einen rechten Winkel."]
 ]}
],{cover:139});
