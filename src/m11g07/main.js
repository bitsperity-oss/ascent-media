import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { spaceLine,relative3 } from "../../shared/math/models/space-line.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { woodland,token } from "../../shared/math/material/trail.js";
import { box,label,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { line } from "../../shared/math/view/draw.js";

const g=spaceLine([0,0,0],[1,0,0]),h=spaceLine([1,-2,0],[0,1,0]),hit=relative3(g,h);
const meet=relative3(spaceLine([0,1,1],[2,0,0]),spaceLine([4,5,1],[0,-2,0]));
const wood=woodland([[[-35,136],[810,136]],[[450,430],[450,-12]]],{shore:842,seed:138,bed:32});
const time=track([0,0],[2,1,linear],[3.3,1],[5.3,2,linear],[7,2]);
function map({ctx,m}){
  wood(ctx);
  const t=m.at(time);
  dot(ctx,450,136,18,"#ffe7a9","#683a20",4);
  for(const [i,[x,y]] of [[340+110*t,136],[450,356-110*t]].entries())token(ctx,x,y,27,i);
  box(ctx,46,232,197,72,"#0f302ae6",23);
  label(ctx,"t = "+decimal(t,1)+" s",144,269,{size:35,face:"Fraunces",color:"#fff3ca"});
}
const flights=reveal({paper:"tide",duration:4,alt:"Draufsicht auf zwei Flugbahnen in Höhe 1. C startet links, D oben. Die Bahnen kreuzen sich.",
  explain:({done})=>done?"Beide brauchen zwei Sekunden bis zur Kreuzung. Diesmal treffen sie sich.":"Beide fliegen in gleicher Höhe. Wie weit hat es jedes bis zur Kreuzung?",
  paint({ctx,p,m,model}){
    const k=62,X=x=>74+k*x,Y=y=>366-k*y,t=model.done?2*m.range(.3,3):0;
    for(let i=0;i<=6;i++)line(ctx,[[X(i),Y(0)],[X(i),Y(5.4)]],p.grid,1.5);
    for(let i=0;i<=5;i++)line(ctx,[[X(0),Y(i)],[X(6),Y(i)]],p.grid,1.5);
    line(ctx,[[X(0),Y(1)],[X(6),Y(1)]],p.mark,3,[9,7]);
    line(ctx,[[X(4),Y(5)],[X(4),Y(0)]],p.other,3,[9,7]);
    const C=[2*t,1],D=[4,5-2*t];
    line(ctx,[[X(0),Y(1)],[X(C[0]),Y(1)]],p.mark,6);
    line(ctx,[[X(4),Y(5)],[X(4),Y(D[1])]],p.other,6);
    dot(ctx,X(4),Y(1),19,p.paper,p.ink,3);
    dot(ctx,X(C[0]),Y(C[1]),12,p.mark,p.paper,3);
    dot(ctx,X(D[0]),Y(D[1]),t===2?6:12,p.other,p.paper,3);
    label(ctx,"C",X(0)-30,Y(1),{size:31,color:p.mark});
    label(ctx,"D",X(4)+30,Y(5),{size:31,color:p.other});
    label(ctx,"t = "+decimal(t,1)+" s",604,134,{size:38,face:"Fraunces",color:p.ink});
    label(ctx,"beide 1 m hoch",604,190,{size:26,color:p.ink});
    if(t===2)label(ctx,"am selben Ort",604,262,{size:29,color:p.mark});
  }});
shortTest({decoration:false,
  lead:"Zwei Tiere laufen auf den Wegen A(t) = (t | 0 | 0) und B(t) = (1 | t − 2 | 0). Beide starten bei t = 0. Die Zeit t zählt in Sekunden, die Orte in Metern.",
  steps:[{title:"Gibt es einen Treffpunkt zur selben Zeit?",question:"Berechne die gemeinsame Stelle der Wege, die Zeit von A dort und die Zeit von B dort. Entscheide, ob die Tiere sich im Modell begegnen.",
    widget:reveal({paper:"meadow",paint:map,duration:7,
      alt:"A läuft nach rechts, B von unten nach oben. Der Ring markiert die Kreuzung.",
      explain:"Nach einer Sekunde steht A auf der Kreuzung. Nach zwei Sekunden erreicht B sie, während A schon einen Meter weiter ist."}),
    fields:[tripleField("place","Gemeinsame Stelle der Wege",hit.point,{wrong:"Auf dem ersten Weg ist y = 0. Auf dem zweiten ist x = 1. Beide haben z = 0."}),
      number("a","Ankunft von A",String(hit.t),{unit:"s",wrong:"Wann hat A die x-Koordinate 1?"}),
      number("b","Ankunft von B",String(hit.s),{unit:"s",wrong:"Löse t − 2 = 0 für das zweite Tier."}),
      choice("when","Begegnung",{yes:"Ja, die Wege haben einen Schnittpunkt.",none:"Nein, die einzige gemeinsame Stelle wird zu verschiedenen Zeiten erreicht.",skew:"Nein, die Wege sind windschief."},"none",{wrong:"Beim Schnitt der Wege darfst du zwei Zeiten verwenden. Für ein Treffen müssen die beiden Zeiten gleich sein."})],
    hint:"Suche zuerst mit A(t) = B(s) die gemeinsame Stelle. Vergleiche erst danach t und s.",
    solution:"Aus x folgt t = 1 und aus y folgt s = 2. Die Höhen stimmen überein. A(1) = B(2) = (1 | 0 | 0). Für ein Treffen müsste dieselbe Zeit zugleich 1 und 2 sein. Das ist unmöglich."}]},
  {title:"Über den Wegen",widget:flights,question:"Zwei Insekten fliegen ab t = 0 nach C(t) = (2t | 1 | 1) und D(t) = (4 | 5 − 2t | 1), in Metern und Sekunden. Berechne die beiden Ankunftszeiten am Schnitt der Flugbahnen und den Schnittpunkt. Wie lautet dein Urteil?",
    fields:[number("c","Ankunft von C",String(meet.t),{unit:"s",wrong:"Wann ist 2t gleich vier?"}),
      number("d","Ankunft von D",String(meet.s),{unit:"s",wrong:"Löse 5 − 2t = 1."}),
      tripleField("cross","Schnittpunkt der Bahnen",meet.point,{wrong:"Setze deine Zeit in alle drei Komponenten ein. Beide Bahnen liegen oberhalb des Bodens."}),
      choice("verdict","Gleiche Uhr",{no:"Sie fliegen zu verschiedenen Zeiten vorbei.",meet:"Sie sind zur selben Zeit am selben Ort.",free:"Man braucht noch die Startzeit."},"meet",{wrong:"Die Uhren beginnen beide bei null. Vergleiche jetzt Ort und Zeit."})],
    hint:"Setze in den beiden freien Koordinaten nacheinander den festen Wert der jeweils anderen Bahn ein.",
    solution:"2t = 4 und 5 − 2s = 1 ergeben beide den Wert 2. C(2) = D(2) = (4 | 1 | 1). Die gemeinsame Höhe ist eins. In diesem Modell treffen sich die beiden Punkte nach genau zwei Sekunden."});
