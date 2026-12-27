import { sequence } from "../../shared/math/stage/sequence.js";
import { pavilion } from "../../shared/math/scenes/pavilion.js";
import { vectorMap,planarColumns } from "../../shared/math/models/vector-map.js";
import { basis,origin } from "../../shared/math/models/space-frame.js";
import { vector3 } from "../../shared/math/view/space.js";
import { fibreSpace } from "../../shared/math/view/fibre-space.js";
import { columnSheet } from "../../shared/math/view/column-path.js";
import { basisNet } from "../../shared/math/view/basis-net.js";
import { arrayMath,matrix,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,tint,sub } from "../../shared/math/view/notation.js";
import { group,dot,line,label,box,arrow } from "../../shared/math/view/draw.js";

const house=pavilion();
const P=vectorMap([[1,0,0],[0,1,0]]);
const G=fibreSpace({yaw:.34});
const S=columnSheet({center:[568,207],rx:2.9,ry:2.65,unit:55});
const projection=v=>P.apply(v).map(x=>x.number());
function opening({ctx,m}){
  const u=m.range(0,7);
  house(ctx,{shell:1-u,yaw:-.31,pitch:.61,unit:59+49*u,close:u,low:.6+.4*m.range(7,11),
    high:2.29-.29*m.range(7,11),light:1,guides:u});
}
function correspondence({ctx,p,m,index}){
  G.axes(ctx,p);S.axes(ctx,p,{numbers:false,gridLines:true});
  label(ctx,"Raum",116,42,{size:31,color:p.ink,face:"Fraunces"});
  label(ctx,"Bild",568,31,{size:31,color:p.ink,face:"Fraunces"});
  const tip=projection([2,1,2]);
  if(!index){
    G.drop(ctx,p,[2,1,2],{progress:m.range(.3,4),name:"A"});
    G.drop(ctx,p,[2,1,1],{progress:m.range(1.4,5),name:"B"});
    group(ctx,{opacity:m.range(1,3)},()=>{
      S.mark(ctx,p,tip,{name:"(2 | 1)",ink:p.other,offset:[0,-27],ring:true});
    });
  }else{
    group(ctx,{opacity:m.range(7,10)},()=>{
      for(let j=0;j<=1;j++){
        vector3(ctx,p,G.c,origin,basis[j],{ink:p.other,width:5});
        S.vector(ctx,p,projection(basis[j]),{ink:p.other});
      }
    });
    if(index>=2){
      vector3(ctx,p,G.c,origin,basis[2],{ink:p.mark,t:m.range(14,17),width:5});
      group(ctx,{opacity:m.range(15,18)},()=>S.mark(ctx,p,[0,0],{ink:p.mark,name:"0",ring:true,offset:[-22,22]}));
    }
  }
}
function matrixView({ctx,p,m}){
  const A=matrix(P.A.map(row=>row.map((q,i)=>tint(String(q),i===2?p.mark:p.other))));
  arrayMath(ctx,p,["P =",A],380,83,{size:48});
  group(ctx,{opacity:m.range(6,8)},()=>arrayMath(ctx,p,[A,col(["x","y",tint("z",p.mark)]),"=",col(["x","y"],{ink:p.other})],380,262,{size:42}));
}
function image({ctx,p,m}){
  const g=columnSheet({center:[210,215],unit:55,rx:2.94,ry:2.65});
  const u=2*m.range(0,4),v=1*m.range(5,9);
  g.axes(ctx,p,{gridLines:true});
  g.vector(ctx,p,[u,0],{ink:p.other});
  g.vector(ctx,p,[u,v],{ink:p.other,from:[u,0]});
  g.mark(ctx,p,[u,v],{ink:p.other});
  group(ctx,{opacity:m.range(11,14)},()=>{
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)dot(ctx,...g.at([i,j]),4,p.other);
  });
  mathLines(ctx,p,m,[[0,"P(x, y, 0) = (x, y)"],[7,"Bild P = ℝ²"],[14,"dim Bild P = 2"]],
    {x:579,w:320,y:32,h:311,size:31});
}
function kernel({ctx,p,m}){
  G.axes(ctx,p);
  G.fibre(ctx,p,[0,0],{t:m.range(0,4),heights:[2-4*m.range(6,14)]});
  mathLines(ctx,p,m,[[0,"P(x, y, z) = (0, 0)"],[5,"x = 0,  y = 0"],[10,"(0, 0, t),   t ∈ ℝ"],[16,"dim Kern P = 1"]],
    {x:558,w:344,y:33,h:329,size:31});
}
function translated({ctx,p,m}){
  G.axes(ctx,p);
  const a=m.range(1,6),b=m.range(14,20);
  G.fibre(ctx,p,[0,0],{dash:true});
  G.fibre(ctx,p,[2*a,a],{heights:[1,2],ink:p.other});
  group(ctx,{opacity:1-b},()=>mathLines(ctx,p,m,[[0,"P(2, 1, t) = (2, 1)"],[6,["t ∈ ℝ"]],[10,"(2, 1, t) ≠ (0, 0, t)"]],
    {x:565,w:343,y:39,h:313,size:31}));
  group(ctx,{opacity:b},()=>{
    vector3(ctx,p,G.c,[2,1,1],[2,1,2],{ink:p.ink,width:5,head:14});
    arrayMath(ctx,p,[col([2,1,2]),"−",col([2,1,1]),"=",col([0,0,1],{ink:p.mark})],570,121,{size:30,width:323});
    notation(ctx,p,["P(u) = P(v)"],570,249,{size:32});
    notation(ctx,p,["⇔ u − v ∈ Kern P"],570,323,{size:32,width:329,ink:p.mark});
  });
}
function dimensions({ctx,p,m}){
  G.axes(ctx,p);
  for(const [j,z] of basis.entries()){
    const color=j===2?p.mark:p.other;
    vector3(ctx,p,G.c,origin,z,{ink:color,width:6,t:m.stagger(j,1,.1,1.1)});
  }
  mathLines(ctx,p,m,[[0,["dim ℝ³ = 3"]],[6,[tint("dim Bild P = "+P.rank,p.other)]],
    [12,[tint("dim Kern P = "+P.nullity,p.mark)]],[17,["3 =",tint("2",p.other),"+",tint("1",p.mark)]]],
    {x:567,w:347,y:29,h:348,size:33});
}
function cards({ctx,p,m,index}){
  const top=["k₁","k₂","u₁","u₂","u₃"];
  const low=["0","0","T(u₁)","T(u₂)","T(u₃)"];
  label(ctx,"Beispiel    ·    Basis im Ausgangsraum",380,37,{size:29,color:p.ink,face:"Fraunces"});
  for(const [j,x] of [105,238,371,504,637].entries()){
    const ink=j<2?p.mark:p.other;
    const k=j<2?1:m.stagger(j-2,.5,7,1);
    group(ctx,{opacity:k},()=>{
      box(ctx,x-56,77,112,68,ink+"21",11,ink);
      label(ctx,top[j],x,110,{size:35,color:ink,weight:600});
    });
    const h=m.stagger(j,.65,15,2.4);
    if(h)arrow(ctx,[x,155],[x,155+74*h],ink,2.9,13);
    group(ctx,{opacity:h},()=>{
      box(ctx,x-56,236,112,66,ink+"21",11,ink);
      label(ctx,low[j],x,268,{size:30,color:ink});
    });
  }
  label(ctx,["Zuerst den Kern aufspannen","Bis zu einer Basis ergänzen","T anwenden","Alle Bilder entstehen aus den letzten drei Spalten"][index],380,358,
    {size:27,color:p.ink,max:691});
}
function independent({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["a T(",sub("u",1),") + b T(",sub("u",2),") + c T(",sub("u",3),") = 0"]],
    [7,["v = a",sub("u",1),"+ b",sub("u",2),"+ c",sub("u",3)," ∈ Kern T"]],
    [14,["v = d",sub("k",1),"+ e",sub("k",2)]],
    [21,["a = b = c = 0"]]],{size:37});
}
function general({ctx,p,m}){
  mathLines(ctx,p,m,[[0,["T","∶","V → W"]],[6,["n =",tint("k",p.mark),"+",tint("(n − k)",p.other)]],
    [13,["dim V =",tint("dim Kern T",p.mark),"+",tint("dim Bild T",p.other)]]],{size:39});
}
const H=planarColumns([1,0],[0,0]);
function collapse({ctx,p,m}){
  const g=columnSheet({center:[206,200],rx:2.49,ry:2.45,unit:61});
  g.axes(ctx,p,{gridLines:false});
  const k=m.range(1,7);
  basisNet(ctx,p,g,H.frame(k),{n:2,names:[],vectors:0});
  line(ctx,[g.at([-2.2,0]),g.at([2.2,0])],p.other,4);
  line(ctx,[g.at([0,-2.16]),g.at([0,2.16])],p.mark,4,[8,6]);
  mathLines(ctx,p,m,[[0,"T(x, y) = (x, 0)"],[7,tint("Bild     x-Achse",p.other)],[8,tint("Kern     y-Achse",p.mark)],[10,"2 = 1 + 1"]],
    {x:565,w:340,y:20,h:365,size:32});
}
function finish({ctx,m}){
  house(ctx,{low:.48+.75*m.range(1,7),high:2.12,unit:105,close:1,pitch:.41,yaw:.29,light:1,guides:1,shell:0});
}
sequence([
  {paint:opening,lines:[
    [0,"Am Drahtpavillon verschwinden die Höhen. Jetzt betrachten wir das Papier als unbegrenzte Ebene."],
    [7,"Die beiden Perlen stehen am selben Ort über dem Tisch. Nur ihre dritten Koordinaten sind verschieden."]]},
  {paint:correspondence,paper:"night",lines:[
    [14,"Links ist der Raum, rechts die Ebene des Schattens. Die Projektion P streicht die letzte Koordinate.","P(x, y, z) = (x, y)"],
    [21,"Die ersten beiden Einheitsrichtungen bleiben im Bild unterscheidbar. Sie liefern die Standardbasis der Ebene."],
    [28,"Die dritte Richtung geht vollständig verloren. Dem senkrechten Einheitsvektor entspricht im Bild der Nullvektor."]]},
  {paint:matrixView,paper:"linen",lines:[
    [36,"Die Matrix hat drei Spalten für die drei Eingangsrichtungen. Jedes Bild hat zwei Koordinaten, also gibt es zwei Zeilen."],
    [43,"Die Nullspalte erklärt, warum z beim Multiplizieren keinen Beitrag leistet. Auch diese rechteckige Matrix beschreibt eine lineare Abbildung."]]},
  {paint:image,paper:"tide",lines:[
    [52,"Alle erreichbaren Ergebnisse bilden das Bild. Linearkombinationen von Bildern sind wieder Bilder."],
    [59,"Zu jedem Ziel (x, y) passt die Höhe 0. Wir erreichen die gesamte Zielebene. Das nennt man surjektiv."],
    [66,"Die Ebene hat eine Basis aus zwei Vektoren. Die Anzahl der Basisvektoren ist ihre Dimension. Die Dimension des Bildes heißt Rang."]]},
  {paint:kernel,paper:"dusk",lines:[
    [75,"Alle Eingaben mit Bild null bilden den Kern. Jede Linearkombination davon landet wieder bei null."],
    [81,"Die ersten beiden Koordinaten müssen null sein. Die dritte ist frei, im mathematischen Raum auch unterhalb des Papiers."],
    [89,"Alle Vielfachen von (0, 0, 1) liegen darin. Die Gerade durch den Ursprung hat Dimension eins.","Kern P = {(0, 0, t) | t ∈ ℝ}"]]},
  {paint:translated,paper:"meadow",lines:[
    [98,"Verschiebe die Kerngerade an den Ort des Fadens. Hier liegen sämtliche Urbilder von (2, 1)."],
    [105,"Diese parallele Gerade ist selbst kein Kern. Sie enthält den Nullvektor nicht und ihre Punkte landen nicht bei null."],
    [113,"Ziehe zwei Punkte auf dem Faden voneinander ab. Die Differenz liegt im Kern."],
    [120,"Das gilt in beide Richtungen. Wegen der Linearität ist P(u−v) = P(u)−P(v). Gleiche Bilder bedeuten genau eine Differenz im Kern."]]},
  {paint:dimensions,paper:"night",lines:[
    [129,"Zähle im Eingangsraum. Es gibt drei unabhängige Richtungen in einer Basis."],
    [135,"Zwei davon können wir so wählen, dass ihre Bilder die ganze Zielebene aufspannen."],
    [141,"Die dritte wählen wir im Kern. Gemeinsam ergibt das drei gleich zwei plus eins."],
    [147,"Warum geht diese Rechnung bei jeder linearen Abbildung eines endlichdimensionalen Raums auf?"]]},
  {paint:cards,paper:"linen",lines:[
    [154,"Nimm zuerst eine Basis des Kerns. In diesem Beispiel braucht der Kern zwei Richtungen."],
    [161,"Ergänze sie bis zu einer Basis des ganzen Ausgangsraums. Solange etwas fehlt, nimm einen Vektor außerhalb des bisherigen Spannraums hinzu."],
    [170,"Bilde alle Basisvektoren ab. Der Kernteil liefert nur Nullen. Zähle die übrigen Bilder."],
    [177,"Da jede Eingabe eine Linearkombination der Basis ist, spannen diese übrigen Bilder das gesamte Bild auf."]]},
  {paint:independent,paper:"clay",lines:[
    [185,"Sind die übrigen Bilder auch unabhängig? Betrachte eine Linearkombination dieser Bilder, die null ergibt."],
    [192,"Trage die Gewichte zurück zu den ergänzten Vektoren. Ihre Kombination v landet bei null, liegt also im Kern."],
    [199,"Dann lässt sich v auch nur mit der Kernbasis schreiben. Das wären zwei Darstellungen in derselben Gesamtbasis."],
    [206,"Die Darstellung ist eindeutig. Also müssen alle Gewichte der ergänzten Vektoren null sein. Genau das ist Unabhängigkeit."]]},
  {paint:general,paper:"dusk",lines:[
    [215,"Die Anzahl der Pfeile im Beispiel war beliebig. Sei n die Dimension des Ausgangsraums V und k die Dimension des Kerns."],
    [222,"Wir haben n − k Vektoren ergänzt. Ihre Bilder bilden eine Basis des Bildes, also ist dessen Dimension n − k."],
    [229,"Damit gilt die Dimensionsformel. Links steht die Dimension des Ausgangsraums. Das Bild kann kleiner sein als der Zielraum W."]]},
  {paint:collapse,paper:"tide",lines:[
    [237,"Zum Beispiel kann eine Abbildung der Ebene in die Ebene alles auf die x-Achse werfen."],
    [244,"Die y-Achse bildet den Kern. Eine Bildrichtung und eine Kernrichtung ergeben zusammen zwei."]]},
  {paint:finish,lines:[
    [250,"Was bleibt vom Weg der Perle?","P(2, 1, t) = (2, 1)"]]}
],{cover:17});
