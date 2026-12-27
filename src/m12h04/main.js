import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { spaceFrame,delta3,move3,scale3 } from "../../shared/math/models/space-frame.js";
import { float3,crossProduct } from "../../shared/math/models/triple.js";
import { normalPatch } from "../../shared/math/view/normal-patch.js";
import { interceptFrame } from "../../shared/math/view/intercepts.js";
import { glassPlanes } from "../../shared/math/view/plane-window.js";
import { vector3,spot3,axes3 } from "../../shared/math/view/space.js";
import { rightCorner3 } from "../../shared/math/view/angle-space.js";
import { notation,tint } from "../../shared/math/view/notation.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { label,group,line } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const A=[2,0,0],B=[0,3,0],C=[0,0,6],u=delta3(A,B),v=delta3(A,C);
const large=float3(crossProduct(u,v)),n=scale3(large,1/6),page=interceptFrame();
const rows=(items,size=39)=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size});
const fixed=(yaw=1.46,center=[202,292],unit=34)=>spaceFrame({target:A,center,yaw,pitch:.68,unit});
function start({ctx,p,m}){
  page.paint(ctx,p,[2,3,6]);
  const c=page.c;
  for(const [i,Q] of [B,C].entries())vector3(ctx,p,c,A,Q,{t:m.range(i*4+2,i*4+6),ink:i?p.other:p.mark,width:5});
  group(ctx,{opacity:m.range(10,14)},()=>arrayMath(ctx,p,[col(u,{ink:p.mark}),"×",col(v,{ink:p.other})],594,110,{width:250,height:145,size:36}));
}
function cross({ctx,p,m}){
  arrayMath(ctx,p,[col(u,{ink:p.mark}),"×",col(v,{ink:p.other}),"=",col(["3 · 6 − 0","0 − (−2) · 6","0 − 3 · (−2)"]),"=",col(large)],380,108,{height:167,size:32});
  group(ctx,{opacity:m.range(9,13)},()=>arrayMath(ctx,p,[col(large),"= 6",col(n),"= 6 n"],380,299,{height:149}));
}
function both({ctx,p,m}){
  const turn=m.range(1,23);
  normalPatch(ctx,p,fixed(1.38+.35*turn,[199,292]),A,u,v,n,{normal:m.range(1,5),opposite:m.range(17,21)});
  for(const [i,x] of ["n · u = −6 + 6 + 0 = 0","n · v = −6 + 0 + 6 = 0","(−n) · u = (−n) · v = 0"].entries())
    group(ctx,{opacity:m.range(i*8+2,i*8+5)},()=>notation(ctx,p,x,549,110+85*i,{size:27,width:365,ink:[p.mark,p.other,p.ink][i]}));
}
const pair=track([0,[1,0]],[6,[.5,.5]],[10,[.5,.5]],[18,[.2,.7]],[25,[.8,.4]]);
function any({ctx,p,m}){
  const c=fixed(1.65,[165,286],34),[s,t]=m.at(pair);
  const w=normalPatch(ctx,p,c,A,u,v,n,{directions:0});
  const X=w.walk(s,t,{name:"X",offset:[21,-17]});
  vector3(ctx,p,c,A,X,{ink:p.ink,width:4});
  rightCorner3(ctx,p,c,X,A,move3(A,n),{mark:.64});
  notation(ctx,p,["X − A =",tint(decimal(s,2)+" u",p.mark),"+",tint(decimal(t,2)+" v",p.other)],530,87,{size:27,width:365});
  notation(ctx,p,"n · (X − A)",536,193,{size:34});
  group(ctx,{opacity:m.range(8,11)},()=>notation(ctx,p,["=",tint("s(n · u)",p.mark),"+",tint("t(n · v)",p.other)],536,251,{size:30,width:380}));
  group(ctx,{opacity:m.range(15,18)},()=>notation(ctx,p,"= 0",536,320,{size:38}));
}
function check({ctx,p,m}){
  const c=fixed(1.53,[178,274],37);
  const h=m.range(9,16),P=[1,1,1],X=move3(P,[0,0,h]);
  normalPatch(ctx,p,c,A,u,v,n,{net:{s:[-.22,1.1],t:[-.1,.95]},directions:0});
  vector3(ctx,p,c,A,X,{ink:p.other,width:5});
  if(!h)rightCorner3(ctx,p,c,P,A,move3(A,n),{mark:.44,ink:p.other});
  else{
    line(ctx,[P,X].map(c.project),p.ink,2,[5,6]);
    spot3(ctx,p,c,P,{ink:p.other,r:5});
  }
  spot3(ctx,p,c,X,{name:h?"Q":"P",offset:[23,-5],ink:p.other});
  arrayMath(ctx,p,[col(n),"·",col(["−1","1",decimal(1+h,2)]),"=",decimal(h,2)],541,139,{width:355,height:155});
  notation(ctx,p,["3 + 2 +",decimal(1+h,2),"=",decimal(6+h,2)],540,285,{size:31,width:351});
}
function shifted({ctx,p,m}){
  const c=spaceFrame({box:[[-.5,4],[-.5,5],[-.5,8]],yaw:1.75,pitch:.53,view:[72,52,390,283]});
  const d=6+3*m.range(2,10);
  glassPlanes(ctx,c,[{row:[3,2,1,6],ink:p.other},{row:[3,2,1,d],ink:p.mark}],{shine:true});
  axes3(ctx,p,c,{originName:"",steps:null});
  const P=move3([.6,1,2.2],n,(d-6)/14);
  vector3(ctx,p,c,P,move3(P,n),{ink:p.ink,width:5});
  notation(ctx,p,"3x + 2y + z = 6",570,135,{ink:p.other,size:31,width:335});
  notation(ctx,p,"3x + 2y + z = "+decimal(d,2),570,224,{ink:p.mark,size:31,width:335});
  group(ctx,{opacity:m.range(12,15)},()=>label(ctx,"gleiche Normale",570,304,{size:24,color:p.ink}));
}
sequence([
  {paint:start,paper:"meadow",lines:[
    [0,"Zurück zu den drei Achsenschnitten. Bisher sagen uns zwei Wege, wie wir jeden Punkt der schrägen Ebene erreichen."],
    [8,"Für eine schnelle Punktprobe wäre eine einzelne Gleichung praktisch. Erinnerst du dich an den Pfeil, der auf beiden Kanten senkrecht steht?"]
  ]},
  {paint:cross,paper:"linen",lines:[
    [17,"B minus A ergibt u mit den Einträgen minus zwei, drei, null. C minus A ergibt v mit minus zwei, null, sechs. Bilde u Kreuz v."],
    [25,"Die erste Komponente ist achtzehn. In der zweiten wird ein negatives Produkt abgezogen. So entsteht plus zwölf. Die dritte Komponente ist sechs."],
    [34,"Wir brauchen hier nur die Richtung. Teile alle Einträge durch sechs. Dieser kürzere Pfeil n heißt ein Normalenvektor der Ebene."]
  ]},
  {paint:both,paper:"tide",lines:[
    [43,"Prüfen wir n. Das Skalarprodukt mit u enthält die Beiträge minus sechs und plus sechs. Sie heben einander auf."],
    [51,"Bei v liefert die letzte Koordinate die positive sechs. Wieder kommt null heraus. Die Winkelmarken liegen im Raum. In der Ansicht sind sie verkürzt."],
    [59,"Auch der Gegenpfeil ist eine Normale. Jede Skalierung außer null ist zulässig. Der Nullvektor selbst würde überhaupt keine Richtung festlegen."]
  ]},
  {paint:any,paper:"night",lines:[
    [68,"Wähle jetzt eine beliebige Stelle X der Ebene. Der Prüfpfeil von A dorthin ist X minus A. Er setzt sich aus s mal u und t mal v zusammen."],
    [77,"Verteile das Skalarprodukt auf die Summe. Die beiden Zahlen s und t lassen sich jeweils vor das zugehörige Skalarprodukt ziehen."],
    [85,"Beide Produkte mit n sind null. Also ist das Ergebnis für jedes Zahlenpaar null. Auch am Startpunkt A stimmt die Gleichung."]
  ]},
  {paint:rows([[0,"n · (X − A) = 0","Normalenform"],[8,"n · X − n · A = 0"],[15,"n · X = n · A","fester Wert"]]),paper:"linen",lines:[
    [94,"Die Normalenform beschreibt die Ebene mit einem bekannten Punkt und einer Normalen. Der zweite Faktor ist eine Verschiebung innerhalb der Ebene."],
    [102,"Löse die Differenz im Skalarprodukt auf. Rechts steht noch null."],
    [110,"Bringe das feste Skalarprodukt mit A auf die andere Seite. Alle Punkte der Ebene haben denselben Wert, wenn wir ihren Ortsvektor mit n multiplizieren."]
  ]},
  {paint:({ctx,p,m})=>{
    arrayMath(ctx,p,[col(n),"·",col(["x","y","z"]),"=",col(n),"·",col(A)],380,86,{size:35,height:139});
    group(ctx,{opacity:m.range(4,7)},()=>notation(ctx,p,"3x + 2y + z = 3 · 2 + 2 · 0 + 1 · 0",380,216,{size:32}));
    group(ctx,{opacity:m.range(10,13)},()=>notation(ctx,p,"3x + 2y + z = 6",380,323,{size:47,ink:p.mark}));
  },paper:"clay",lines:[
    [119,"Setze die drei Einträge von n und den Stützpunkt A ein. Links bleiben die drei Koordinaten des gesuchten Punkts stehen."],
    [127,"Rechts liefert nur die x-Koordinate einen Beitrag. Drei mal zwei ergibt sechs."],
    [135,"Das ist die Koordinatenform. Die drei Koeffizienten vor x, y und z bilden eine Normale. Beim z steht die eins unsichtbar dabei."]
  ]},
  {paint:rows([[0,"3x + 2y + z = 6"],[7,"s = y / 3       t = z / 6"],[15,"x = 2 − 2s − 2t"],[22,"X = A + s u + t v"]],36),paper:"tide",lines:[
    [144,"Erfasst die Gleichung vielleicht noch andere Punkte? Starte zur Kontrolle umgekehrt bei irgendeiner Lösung der Gleichung."],
    [152,"Wähle s gleich y durch drei und t gleich z durch sechs. Damit passen schon die y- und z-Koordinate zum Weg ab A."],
    [160,"Löse die Gleichung nach x auf. Es folgt zwei minus zwei Drittel y minus ein Drittel z. Mit unseren Parametern ist das zwei minus zwei s minus zwei t."],
    [169,"Also passt die erste Koordinate ebenfalls. Jede Lösung lässt sich auf dem Netz erreichen. Wir haben die Gleichheit der Punktmengen in beiden Richtungen gezeigt."]
  ]},
  {paint:check,paper:"meadow",lines:[
    [178,"Für P mit den Koordinaten eins, eins, eins beginnt die Lotprobe mit P minus A. Das ist der Pfeil minus eins, eins, eins. Sein Skalarprodukt mit n ist null."],
    [187,"Verschiebe die Spitze um eine Einheit nach oben. Bei Q mit der Höhe zwei ergibt die Lotprobe jetzt eins."],
    [195,"In der Koordinatenform steht links sieben. Der Überschuss ist dieselbe eins. Er ist noch kein Abstand, denn n hat nicht die Länge eins."]
  ]},
  {paint:shifted,paper:"night",lines:[
    [204,"Ändere nur die rechte Seite von sechs auf neun. Die Ebene rückt parallel zur ersten weiter. Der Normalenvektor bleibt gleich."],
    [212,"Ein Punkt kann nicht beide Gleichungen erfüllen. Sein Skalarprodukt mit n müsste gleichzeitig sechs und neun sein."]
  ]},
  {paint:rows([[0,"3x + 2y + z = 6"],[8,"−6x − 4y − 2z = −12"],[15,"ax + by + cz = d","(a | b | c) ≠ 0"]],37),paper:"linen",lines:[
    [221,"Multipliziere nun stattdessen die ganze Gleichung mit minus zwei. Was ändert sich an der Punktmenge?"],
    [229,"Jede Lösung bleibt eine Lösung. Durch Division kommst du zurück. Der Normalenpfeil zeigt in die Gegenrichtung und ist doppelt so lang."],
    [237,"Allgemein brauchst du mindestens einen von null verschiedenen Koeffizienten. Dann bleiben zwei Koordinaten frei. Die Gleichung legt die dritte fest."]
  ]}
],{cover:56});
