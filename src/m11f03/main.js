import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { spacePoints } from "../../shared/math/tasks/space-points.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { translate,halfWay,float3 } from "../../shared/math/models/triple.js";
import { planeGrid,axes3,spot3,shadows3,vector3,components3 } from "../../shared/math/view/space.js";
import { nest } from "../../shared/math/material/nest.js";
import { label,line } from "../../shared/math/view/draw.js";

const A=[1,2,1],shift=[4,0,2],B=float3(translate(A,shift)),M=float3(halfWay(A,B));
const box=[[0,6],[0,5],[0,4]],frame=spaceFrame({oblique:true,box,view:[80,49,600,300]});
const drawing=nest();
const task1=spacePoints({frame,targets:[{id:"start",name:"A"}],paper:"linen",axes:{originName:""},
  alt:"Schrägbild. Die x-Achse zeigt verkürzt nach links unten, y nach rechts, z nach oben. Am Regler die Höhe wählen, dann ins Raster tippen.",
  before({ctx,p},[a]){
    if(a)components3(ctx,p,frame,[0,0,0],a,{width:3.1,head:9});
    drawing(ctx,658,95,58);
    label(ctx,"Startpunkt",132,49,{size:29,color:p.mark});
  }});
const task2=spacePoints({frame,paper:"meadow",axes:{originName:""},targets:[{id:"end",name:"B",offset:[22,-38]},{id:"mid",name:"M",offset:[-17,25]}],
  alt:"Startpunkt A bei 1, 2, 1. Gesucht sind Nest B und Streckenmitte M. Die Auswahl B oder M wechselt den aktiven Punkt.",
  before({ctx,p,model},[b]){
    if(b)vector3(ctx,p,frame,A,b,{width:4.7});
    spot3(ctx,p,frame,A,{name:"A",offset:[29,5],ink:p.ink});
    if(model.done){
      const q=frame.project(B);
      drawing(ctx,115,74,67);
      line(ctx,[[165,97],[259,q[1]],q],p.ink,1.9,[5,6]);
    }
  }});
const other=spaceFrame({box,view:[45,50,465,303],yaw:2.33,pitch:.42});
exercise({decoration:false,
  lead:"Ein Vogel startet in A(1 | 2 | 1). Zum Nest B fliegt er geradlinig mit der Verschiebung v = (4 | 0 | 2). Im Schrägbild ist jede x-Einheit halb so lang gezeichnet und zeigt unter 45° nach links unten.",
  steps:[
    {tag:"Start",title:"Ein Ort und eine Verschiebung",question:"Markiere A. Stelle am Regler zuerst z ein und tippe dann auf die Zeichenfläche, oder schreibe direkt x | y | z ins Feld. Was bedeutet die Null im mittleren Eintrag von v?",
      widget:task1,
      fields:[tripleField("start","Startpunkt A",A,{wrong:(_,i)=>["Gehe eine Einheit schräg nach links unten.","Gehe zwei Einheiten nach rechts.","Die Höhe des Starts ist eins."][i]}),
        choice("role","Der mittlere Eintrag",{start:"Der Start liegt auf der xz-Ebene.",end:"Das Nest hat die y-Koordinate null.",same:"Die y-Koordinate bleibt beim Flug unverändert."},"same",{wrong:"Eine Null im Schritt sagt aus, was sich ändert. Nimm als Ausgangswert die zweite Koordinate von A."})],
      hint:"Die Ortsangabe beginnt am Ursprung. Der Verschiebungspfeil beginnt hier bei A. Der mittlere Eintrag gibt die Änderung von y an.",
      solution:"A ist (1 | 2 | 1). Bei der Verschiebung kommt zur y-Koordinate 2 genau null hinzu. Der gesamte Flug liegt in der Ebene y = 2."},
    {tag:"Halber Weg",title:"Wo findet sich der Vogel nach der halben Strecke?",question:"Trage den Endpunkt B und die Streckenmitte M ein. Wechsle zwischen B und M unter der Zeichnung. Welcher Schritt führt von A zu M?",
      widget:task2,
      fields:[tripleField("end","Nest B",B,{wrong:"Addiere 4, 0 und 2 zu den jeweiligen Koordinaten des Startes."}),
        tripleField("mid","Streckenmitte M",M,{wrong:"Halbiere die Verschiebung und gehe von A aus los. Oder bilde jeweils den Mittelwert der Koordinaten von A und B."}),
        tripleField("step","Schritt von A zu M",[2,0,1],{wrong:"Bilde M − A. Ein Verschiebungsvektor muss keine Höhe über dem Boden angeben."})],
      hint:"M = A + v/2. Nur wenn A der Ursprung wäre, ergäbe sich M direkt aus B/2.",
      solution:"B = (5 | 2 | 3). Der halbe Schritt ist (2 | 0 | 1). Vom Start kommt man so nach M(3 | 2 | 2). Noch einmal derselbe Schritt führt von M nach B. Das beweist die Mitte, unabhängig von der verkürzten Ansicht."},
    {tag:"Schatten",title:"Drei unabhängige Kontrollen",question:"Wir betrachten denselben Flug aus einer anderen Richtung. Gib von jedem senkrechten Schatten von M die zwei verbleibenden Koordinaten an. Halte die Reihenfolge der Achsen ein und trenne mit |.",
      paper:"tide",alt:"A, M und B in einer anderen Projektion. Die drei Schatten von M fallen jeweils senkrecht auf eine Koordinatenebene.",
      paint({ctx,p,model}){
        for(let i=0;i<3;i++)planeGrid(ctx,p,other,i,{fill:p.grid});
        axes3(ctx,p,other,{labels:true,numberEvery:2,originName:""});
        vector3(ctx,p,other,A,B);
        shadows3(ctx,p,other,M);
        for(const [q,n,offset] of [[A,"A",[22,24]],[B,"B",[-16,-24]],[M,"M",[6,-27]]])
          spot3(ctx,p,other,q,{name:n,offset});
        for(const [i,t] of ["xy","xz","yz"].entries()){
          label(ctx,t,620,64+i*109,{size:28,color:p.ink});
          label(ctx,model.done?["3 | 2","3 | 2","2 | 2"][i]:"? | ?",620,103+i*109,{size:31,color:p.mark});
        }
      },
      fields:[point("floor","xy-Ebene · x | y",[3,2],{wrong:"Streiche beim Schatten auf den Boden die Höhe z."}),
        point("back","xz-Ebene · x | z",[3,2],{wrong:"Diese Projektion verliert die y-Koordinate und behält die Höhe."}),
        point("side","yz-Ebene · y | z",[2,2],{wrong:"Von der Seite fallen die verschiedenen Tiefen x übereinander."})],
      hint:"In der xy-Ebene wird z zu null. Entsprechend wird in der xz-Ebene y zu null und in der yz-Ebene x zu null.",
      solution:"Die Schatten sind (3 | 2 | 0), (3 | 0 | 2) und (0 | 2 | 2). Ihre Koordinatenpaare lauten also 3 | 2, 3 | 2 und 2 | 2. Die ersten beiden Paare sehen gleich aus, gehören aber zu verschiedenen Ebenen."}
  ]});
