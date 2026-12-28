import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { line,group,dot,label,box } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { polar,rad } from "../../shared/math/models/geometry.js";
import { spruce } from "../../shared/math/material/spruce.js";
import { woodland } from "../../shared/math/material/trail.js";

const O=[265,215],r=146;
const [A,B,C,D]=[150,30,-151,-54].map(a=>polar(O,r,rad(a)));
const trees=[41,182,931,74].map(seed=>spruce(seed));
const forest=woodland([],{shore:800});
function map({ctx,p,model}){
  forest(ctx);
  box(ctx,34,19,692,362,"#ffefcfee",33,"#49351c");
  for(const [i,V] of [C,D].entries()){
    const ink=i?p.other:p.mark;
    line(ctx,[A,V,B],ink,3.8,i?[10,6]:[]);
    wedge(ctx,p,A,V,B,{r:38,ink});
    label(ctx,"∠A"+"CD"[i]+"B = 60°",560,110+i*71,{color:ink,size:30});
  }
  line(ctx,[A,B],p.ink,3.8);
  if(model.done){
    dot(ctx,...O,r,null,p.ink,3);
    line(ctx,[A,O,B],p.ink,3);
    wedge(ctx,p,A,O,B,{r:36,ink:p.ink});
    dot(ctx,...O,6,p.ink);
    label(ctx,"O",265,189,{size:26,color:p.ink});
  }
  for(const [i,[x,y]] of [A,B,C,D].entries()){
    trees[i](ctx,x,y,49);
    dot(ctx,x,y,6,p.ink,p.paper,2);
    label(ctx,"ABCD"[i],x+(i%2?25:-25),y+(i<2?19:-13),{size:27,color:p.ink});
  }
  label(ctx,"Lichtung",566,295,{face:"Fraunces",size:38,color:p.ink});
}
const construction=proof({tag:"Beweis",title:"Zwei Kreise oder einer?",question:"Zeige für beliebige solche Standorte, dass die beiden Umkreise denselben Mittelpunkt haben. Begründe auch, warum es nur einen Treffpunkt gibt.",
 cards:{
  same:{text:"Die beiden Winkel sind gleich. Das reicht allein schon für einen gemeinsamen Kreis.",error:"Das ist die zu beweisende Umkehrung. Auch die Seite von AB muss in die Begründung eingehen."},
  ray:{text:"Deshalb liegt O auf den beiden Strahlen, die von A und B auf der vorgegebenen Seite je 30° mit der Strecke AB bilden.",needs:["base","side"]},
  start:{text:"Nimm für P zuerst C, dann D. Weil der Winkel APB 60° misst, sind A, B, P nicht kollinear. Sie haben einen eindeutigen Umkreis mit Mittelpunkt O."},
  side:{text:"P liegt auf dem langen Bogen. Er liegt mit O auf derselben Seite von AB, denn der kurze Bogen liegt jenseits der Sehne.",needs:["arc"]},
  arc:{text:"Der Bogen AB ohne P misst 2 · 60° = 120°. Damit ist er der kurze Bogen, und der kleinere Winkel AOB beträgt 120°.",needs:["start"]},
  base:{text:"Im gleichschenkligen Dreieck AOB gilt OA = OB. Beide Basiswinkel messen (180° − 120°)/2 = 30°.",needs:["arc"]},
  finish:{text:"Die beiden Strahlen schneiden sich genau einmal. Für C und D sind es dieselben Strahlen. Also stimmen Mittelpunkt und Radius OA überein.",needs:["ray"]}
 },
 hint:"Beginne mit nur einem der beiden Dreiecke. Auf welcher Seite einer Sehne liegt der lange Bogen relativ zum Mittelpunkt?",
 solution:"Für jeden Standort ist der Gegenbogen 120° groß. Damit liegen Standort und Mittelpunkt auf der Seite des langen Bogens. Die gleichen Radien machen die beiden Basiswinkel zu je 30°. Die 30°-Strahlen auf dieser Seite haben genau einen Schnittpunkt. Beide Kreise haben also denselben Mittelpunkt und gehen durch A.",
 criteria:["Ich verwende zuerst nur einen der beiden Umkreise und bestimme den kurzen Bogen.","Ich begründe die Seite des Mittelpunkts und beide 30°-Winkel.","Ich zeige die Eindeutigkeit auf dieser Seite und begründe den gleichen Radius."]});
exercise({decoration:false,lead:"Die vier verschiedenen Bäume A, B, C und D markieren Punkte in einer Ebene. C und D liegen auf derselben Seite der Geraden AB. Von beiden aus sieht man AB unter 60°.",
 steps:[
 {tag:"Spur",title:"Suche den Mittelpunkt",question:"Betrachte zunächst nur den Umkreis von A, B und C mit Mittelpunkt O. Berechne den Winkel des Bogens ohne C und den Winkel OAB. Wo muss O liegen?",
  paper:"linen",paint:map,alt:"C und D stehen auf einer Lichtung oberhalb der Strecke AB. Zwei Paare von Sichtlinien schließen je 60° ein.",
  fields:[number("arc","Bogen AB ohne C",120,{unit:"°",wrong:"Dein Standort C sieht genau diesen Bogen. Verdopple den Blickwinkel."}),
   number("base","Winkel OAB",30,{unit:"°",wrong:"OA und OB sind Radien. Wie verteilt sich der Rest der Winkelsumme im Dreieck AOB?"}),
   choice("side","Lage von O",{on:"Auf der Geraden AB",same:"Auf der Seite von C",opposite:"Gegenüber von C"},"same",{wrong:"Der Bogen ohne C ist kürzer als ein Halbkreis. Wo verläuft der längere?"})],
  hint:"C liegt auf dem langen Bogen. Zeichne einen Kreis und eine Sehne knapp unterhalb des Zentrums.",
  solution:"Der Gegenbogen misst 120°. Daher liegt C auf dem längeren Bogen und O auf seiner Seite. OA = OB, also beträgt jeder Basiswinkel (180° − 120°)/2 = 30°."},
 illustrated(construction,{paper:"linen",alt:"Im Dreieck AOB ist der Scheitelwinkel 120°. Beide Radien gehen auf derselben Seite von AB von O aus.",paint({ctx,p}){
   group(ctx,{x:380,y:266,sx:1.75},()=>{
     const a=[-r*Math.sqrt(3)/2,0],b=[-a[0],0],o=[0,-r/2];
     line(ctx,[[-189,0],[189,0]],p.grid,1.8);
     line(ctx,[a,b],p.ink,2.4);
     for(const [v,u] of [[a,b],[b,a]]){
       line(ctx,[v,[v[0]*-.36,-r*.68]],p.other,2.1);
       wedge(ctx,p,u,v,o,{ink:p.mark,r:29,text:"30°",size:15,offset:16});
     }
     wedge(ctx,p,a,o,b,{r:24,ink:p.other,text:"120°",size:16,offset:14});
     for(const [v,s] of [[a,"A"],[b,"B"],[o,"O"]]){
       dot(ctx,...v,3.5,p.ink);
       label(ctx,s,v[0],v[1]+(s==="O"?-21:20),{color:p.ink,size:18});
     }
   });
 }}),
 {tag:"Seitenwechsel",title:"Eine Messung jenseits des Wegs",question:"Spiegle D an der Geraden AB zu E. Welchen Winkel misst man bei E? Welchen müsste man dort messen, wenn A, B, C und E auf einem Kreis lägen?",
  paper:"meadow",alt:"D und sein Spiegelbild E liegen auf beiden Seiten von AB. Die eingezeichneten Dreiecke sind deckungsgleich.",
  paint({ctx,p,model}){
    const R=116,a=[380-R*Math.sqrt(3)/2,200],b=[760-a[0],200];
    line(ctx,[[50,200],[710,200]],p.ink,3);
    const arcs=[-1,1].map((sign,i)=>({sign,ink:i?p.other:p.mark,o:[380,200+sign*R/2]}));
    if(model.done)for(const {o,ink} of arcs)dot(ctx,...o,R,null,ink,2.6);
    for(const [i,{sign,ink,o}] of arcs.entries()){
      const v=polar(o,R,rad(sign*54));
      if(model.done){
        dot(ctx,...o,6,ink);
        label(ctx,i?"O′":"O",o[0]+27,o[1]+sign*21,{color:ink,size:26});
      }
      line(ctx,[a,v,b],ink,3);
      wedge(ctx,p,a,v,b,{ink,r:40});
      label(ctx,i?"E":"D",v[0]+30,v[1],{color:ink,size:29});
      label(ctx,i?"B":"A",380+sign*134,178,{color:p.ink,size:28});
    }
  },
  fields:[number("real","Winkel AEB",60,{unit:"°",wrong:"Eine Spiegelung lässt Winkelgrößen unverändert."}),
   number("need","Für einen gemeinsamen Kreis erforderlich",120,{unit:"°",wrong:"Auf gegenüberliegenden Bögen ergänzen sich die Winkel zu 180°."}),
   choice("consequence","Was folgt?",{yes:"Die vier Punkte A, B, C und E haben einen gemeinsamen Kreis.",no:"Die Zentren der beiden Umkreise sind verschieden."},"no",{wrong:"Vergleiche deine beiden Werte."})],
  hint:"Die Spiegelung erhält den Winkel, wechselt aber die Seite. Welche Winkel könnten dann auf demselben Kreis liegen?",
  solution:"E sieht AB ebenfalls unter 60°. Auf dem Kreis durch A, B, C müsste der Blick von der anderen Seite 120° betragen. Die Spiegelung erzeugt einen anderen Mittelpunkt. Genau deshalb war die gleiche Seite nötig."}]});
