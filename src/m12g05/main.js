import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { spacePoints } from "../../shared/math/tasks/space-points.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { vectorProducts } from "../../shared/math/models/vector-products.js";
import { origin,spaceFrame } from "../../shared/math/models/space-frame.js";
import { float3,equal3,mult } from "../../shared/math/models/triple.js";
import { vector3 } from "../../shared/math/view/space.js";
import { rightCorner3 } from "../../shared/math/view/angle-space.js";
import { sail } from "../../shared/math/material/sail.js";
import { crossRows } from "../../shared/math/view/cross-rows.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label } from "../../shared/math/view/draw.js";

const u=[2,1,0],v=[1,0,2],q=vectorProducts(u,v),n=float3(q.normal);
const c=spaceFrame({yaw:.65,pitch:.56,box:[[0,2],[0,2],[0,2]],view:[89,48,582,298]});
const d=spaceFrame({box:[[0,2],[-4,1],[-1,2]],yaw:.98,pitch:.30,view:[55,42,650,319]});
function membrane(ctx,p,c,A,B){
  if(A&&B)sail(ctx,[origin,A,B].map(c.project),{opacity:.68});
  if(A)vector3(ctx,p,c,origin,A,{ink:p.mark,width:5});
  if(B)vector3(ctx,p,c,origin,B,{ink:p.other,width:5});
}
const roof=spacePoints({frame:c,targets:[{id:"A",name:"U",offset:[23,18]},{id:"B",name:"V",offset:[-22,-12]}],
  alt:"Schrägansicht. Die x-Achse zeigt nach rechts unten, die y-Achse nach rechts oben. U und V sind die Spitzen der beiden Kantenpfeile ab O.",
  paper:"meadow",axes:{originName:"",labels:true},
  before({ctx,p},[a,b]){
    membrane(ctx,p,c,a,b);
    label(ctx,"O",...c.project(origin).map((w,j)=>w+(j?23:9)),{color:p.ink,size:22});
  }});
const normal=spacePoints({frame:d,paper:"tide",targets:[{id:"n",name:"N",offset:[9,25]}],
  axes:{originName:"",numberEvery:2},alt:"Dreieck OUV in gedrehter Ansicht. Gesucht ist die Spitze des Flächenvektors ab O. Negative Höhen bezeichnen Positionen unter O.",
  before({ctx,p,model},[a]){
    membrane(ctx,p,d,u,v);
    if(a)vector3(ctx,p,d,origin,a,{ink:p.ink,width:5});
    if(model.done&&a&&equal3(a,n))for(const b of [u,v])rightCorner3(ctx,p,d,b,origin,a,{mark:.36});
  }});
exercise({decoration:false,lead:"Ein dreieckiges Segel hängt an O, U und V. Wähle den Anker O als Ursprung. Die beiden Kanten sind u = (2 | 1 | 0) und v = (1 | 0 | 2). Eine Einheit entspricht einem Meter.",
  steps:[{tag:"Aufspannen",title:"Setze die beiden übrigen Anker",
    question:"Wähle U oder V. Stelle jeweils die Höhe z ein und tippe dann in das Raster. Du kannst auch direkt x | y | z eingeben. Bestimme zusätzlich die Kante von U nach V.",
    widget:roof,
    fields:[tripleField("A","Spitze U",u,{wrong:"U liegt auf der Höhe null. Gehe von O zwei Einheiten in x- und eine in y-Richtung."}),
      tripleField("B","Spitze V",v,{wrong:"V hat Höhe 2 und liegt in der xz-Ebene."}),
      tripleField("edge","Von U nach V",[-1,-1,2],{wrong:"Rechne Ziel minus Start. Als Probe muss u plus diese Kante genau v ergeben."})],
    hint:"U und V sind vom Ursprung aus angegeben. Für den dritten Pfeil wechselt der Anfang nach U. Im Schrägbild ist die x-Achse verkürzt.",
    solution:"U(2 | 1 | 0) und V(1 | 0 | 2) bilden mit O das Dreieck. V − U = (−1 | −1 | 2). Die beiden Richtungen sind keine Vielfachen voneinander und spannen eine Fläche auf."},
  {tag:"Flächenvektor",title:"Gib der Fläche eine Richtung",
    question:"Berechne n = u × v und trage seine Spitze N ab O ein. Das Bild ist jetzt gedreht. Du kannst auch hier über die Höhe und das Raster arbeiten. Gib zusätzlich das Längenquadrat von n an.",
    widget:normal,
    fields:[tripleField("n","n = u × v",n,{wrong:(a,i)=>equal3(a,mult(n,-1))?"Das ist die Gegenrichtung v × u. Achte auf die Reihenfolge.":
      ["Bilde zuerst 1 · 2 − 0 · 0.","Beim mittleren Eintrag gilt die Reihenfolge z, x. Berechne 0 · 1 − 2 · 2.","Im letzten Eintrag gilt x, y. Rechne 2 · 0 − 1 · 1."][i]}),
      number("length","|n|²",String(q.area2),{wrong:"Quadriere jede der drei Komponenten und addiere. Die Wurzel wird hier noch nicht gezogen."})],
    hint:"Lass für die erste Komponente x weg und arbeite mit y und z. Für die nächste geht es mit z und x, für die letzte mit x und y weiter.",
    solution:"n = (1 · 2 − 0 · 0 | 0 · 1 − 2 · 2 | 2 · 0 − 1 · 1) = (2 | −4 | −1). Sein Längenquadrat ist 4 + 16 + 1 = 21. Der Betrag √21 misst die Parallelogrammfläche. Das Segel umfasst davon die Hälfte."},
  {tag:"Kontrolle",title:"Genügen zwei Lotproben?",
    question:"Prüfe n = (2 | −4 | −1) mit beiden Kanten per Skalarprodukt. Eine zweite Gruppe erhält den Gegenvektor. Würden die beiden Lotproben diesen Fehler entdecken?",
    widget:reveal({paper:"linen",alt:"Unten und oben am Segel liegen zwei Kanten. Beide sollen senkrecht zum selben Pfeil stehen.",
      explain:"Die zyklischen Differenzen liefern 2, −4 und −1. Vertauschen der Kanten kehrt alle drei Vorzeichen um.",
      paint({ctx,p,model,m}){
        if(!model.show){
          label(ctx,"n · u = 2 · 2 − 4 · 1 − 1 · 0",380,128,{size:35,color:p.mark});
          label(ctx,"n · v = 2 · 1 − 4 · 0 − 1 · 2",380,272,{size:35,color:p.other});
          return;
        }
        crossRows(ctx,p,{u,v,rows:i=>m.range(i,i+.9)});
      }}),
    fields:[number("u","n · u",0,{wrong:"Die ersten beiden Beiträge sind 4 und −4. Der letzte enthält eine Null."}),
      number("v","n · v",0,{wrong:"Der erste Beitrag ist 2, der letzte −2."}),
      choice("direction","Reichen die beiden Proben?",{no:"Nein. Jedes Vielfache von n erfüllt beide Gleichungen. Länge und Orientierung müssen zusätzlich stimmen.",yes:"Ja. Genau ein Vektor kann auf zwei Kanten senkrecht stehen.",one:"Eine einzige Lotprobe reicht schon aus."},"no",
        {wrong:"Multipliziere beide Gleichungen mit −1. Was ändert sich an ihren rechten Seiten?"})],
    hint:"Die Lotproben prüfen zwei Gleichungen mit rechter Seite null. Auch der doppelte Pfeil und der Nullvektor erfüllen sie.",
    solution:"n · u = 4 − 4 + 0 = 0 und n · v = 2 + 0 − 2 = 0. Auch −n liefert zweimal null und hat dieselbe Länge. Erst die Reihenfolge u, v nach der Rechte-Hand-Regel legt die Richtung fest."}
  ]});
