import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { vectorProducts } from "../../shared/math/models/vector-products.js";
import { float3 } from "../../shared/math/models/triple.js";
import { endView } from "../../shared/math/models/plane-window.js";
import { origin,spaceFrame } from "../../shared/math/models/space-frame.js";
import { rightCorner3 } from "../../shared/math/view/angle-space.js";
import { vector3 } from "../../shared/math/view/space.js";
import { vectorProjection } from "../../shared/math/view/vector-projection.js";
import { dot,label,group,arrow,line } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const u=[1,2,2],v=[2,1,-2],z=[0,0,1];
const pair=vectorProducts(u,v),face=endView(float3(pair.normal).map(t=>-t));
function perspective(ctx,p,k){
  const c=spaceFrame({target:[1,1,0],center:[366,185],unit:66,
    yaw:.39+(face.yaw-.39)*k,pitch:1.29+(face.pitch-1.29)*k});
  vector3(ctx,p,c,origin,u,{name:"u",offset:[-22,-15]});
  vector3(ctx,p,c,origin,v,{name:"v",offset:[22,15],ink:p.other});
  dot(ctx,...c.project(origin),7,p.glow,p.ink,2.4);
  if(k===1)rightCorner3(ctx,p,c,u,origin,v,{mark:.36});
  label(ctx,k===1?"Senkrechter Blick auf beide Äste":"Schrägansicht",380,363,{size:25,color:p.ink});
}
const bothWays=reveal({paper:"night",duration:3,alt:"Der Ast u von der Seite. Die z-Achse ist nach oben und nach unten eingezeichnet, dazu die Winkel α und β.",
  explain:({done})=>done?"Beide Winkel liegen an derselben Geraden. Zusammen sind es 180°.":"Zwei Bezugsrichtungen, zwei Winkel. Welcher ist spitz, welcher stumpf?",
  paint({ctx,p,m,model}){
    const o=[300,205],s=72,up=[300,35],down=[300,375],tip=[o[0]+Math.sqrt(5)*s,o[1]-2*s];
    line(ctx,[[90,o[1]],[560,o[1]]],p.grid,2.5);
    wedge(ctx,p,up,o,tip,{r:66,ink:p.mark,t:model.done?m.range(.2,1.3):1});
    wedge(ctx,p,tip,o,down,{r:92,ink:p.other,t:model.done?m.range(1.3,2.6):1});
    arrow(ctx,o,up,p.other,3,15);
    arrow(ctx,o,down,p.other,3,15,[8,7]);
    arrow(ctx,o,tip,p.mark,6,20);
    dot(ctx,...o,7,p.glow,p.paper,2);
    label(ctx,"u",tip[0]+22,tip[1]-4,{size:33,face:"Fraunces",color:p.mark});
    label(ctx,"+z",264,48,{size:26,color:p.other});
    label(ctx,"−z",264,360,{size:26,color:p.other});
    label(ctx,"α",345,92,{size:33,face:"Fraunces",color:p.mark});
    label(ctx,"β",418,254,{size:33,face:"Fraunces",color:p.other});
    if(model.done){
      label(ctx,"α ≈ 48,19°",620,170,{size:31,color:p.mark});
      label(ctx,"β ≈ 131,81°",620,254,{size:31,color:p.other});
    }
  }});
exercise({decoration:false,lead:"Zwei gerade Äste haben vom gemeinsamen Ansatz aus die Richtungen u = (1 | 2 | 2) und v = (2 | 1 | −2). Die Zeichnung blickt schräg auf sie. Alle drei Achsen sind rechtwinklig und gleich skaliert.",
  steps:[{tag:"Lotprobe",title:"Lass dich vom Blickwinkel nicht täuschen",
    question:"Berechne die drei einzelnen Koordinatenprodukte und gib sie in der Reihenfolge x | y | z an. Addiere sie zum Skalarprodukt. Was bedeutet der Wert für die beiden Äste?",
    ...sealed({alt:"Ein Pfeil zeigt schräg nach oben, der andere nach unten. Der Bildwinkel hängt vom Blickpunkt ab.",
      explain:"Die Kamera dreht sich senkrecht zur Ebene der beiden Vektoren. Die beiden Pfeile bilden einen rechten Winkel.",
      paper:"meadow",duration:3.9,paint({ctx,p,m,model}){perspective(ctx,p,model.open?m.range(.1,3.8):0);}}),
    fields:[tripleField("parts","Drei Produkte in der Reihenfolge x | y | z",[2,2,-4],{wrong:(_,i)=>["In der ersten Koordinate steht 1 · 2.","In der zweiten Koordinate steht 2 · 1.","In der dritten Koordinate steht 2 · (−2)."][i]}),
      number("dot","u · v",String(pair.dot),{wrong:"Addiere alle drei Produkte mit Vorzeichen. Das Skalarprodukt ist eine Zahl."}),
      choice("test","Welche Aussage ist begründet?",{image:"Der Bildwinkel allein beweist, dass die Äste schräg zueinander stehen.",right:"Beide Vektoren haben positive Länge und ihr Skalarprodukt verschwindet. Sie sind orthogonal.",parallel:"Gleiche Vektorlängen bedeuten Parallelität."},"right",
        {wrong:"Prüfe, welche Aussage aus dem Skalarprodukt folgt. Die beiden Längen allein legen den Winkel nicht fest."})],
    hint:"Im räumlichen Skalarprodukt zählen auch die beiden z-Werte. Die Schrägansicht kann einen rechten Winkel verzerren.",
    solution:"Die Produkte sind 2, 2 und −4. Die Summe ist null. Beide Vektoren sind von null verschieden. Also stehen sie senkrecht aufeinander, auch wenn ihre Projektionen auf den Bildschirm zunächst einen anderen Winkel zeigen."},
  {tag:"Senkrechte",title:"Der Winkel zur positiven z-Achse",
    question:"Die Einheitsrichtung nach oben ist e = (0 | 0 | 1). Bestimme |u|, u · e und den exakten Kosinus des Winkels zwischen u und e.",
    widget:reveal({paper:"linen",duration:3.3,alt:"Der zweite Pfeil zeigt als Einheitsvektor senkrecht nach oben. Bestimme den Anteil von u in dieser Richtung.",
      explain:"Der Lotfuß auf der z-Achse liegt bei Höhe 2. Der Pfeil u hat die Länge 3.",
      paint({ctx,p,m,model}){
        const c=spaceFrame({target:origin,center:[162,313],unit:81,pitch:0,yaw:Math.atan2(2,1)});
        const k=model.show?m.range(.1,2):0;
        vectorProjection(ctx,p,c,u,z,{drop:k,show:k,axis:[-.35,3.12],angle:1,r:.64,angleText:"α",
          names:["u","e"],vOffset:[-24,0]});
        if(k)vector3(ctx,p,c,origin,z,{ink:p.other,width:3,head:16});
        arrayMath(ctx,p,[col(u,{ink:p.mark}),"·",col(z,{ink:p.other})],563,136,{size:38,height:162});
        group(ctx,{opacity:k},()=>notation(ctx,p,["cos α =",frac("u · e","|u| · 1")],562,282,{size:33,width:279}));
        label(ctx,"z",160,39,{size:23,color:p.other});
      }}),
    fields:[number("norm","Länge von u",3,{wrong:"Addiere 1², 2² und 2² und ziehe dann die Quadratwurzel."}),
      number("vertical","u · e",2,{wrong:"Die ersten beiden Koordinaten von e sind null."}),
      number("cos","cos α","2/3",{wrong:"Teile das Skalarprodukt durch die beiden Längen. Die vertikale Einheit hat die Länge 1."})],
    hint:"Die dritte Koordinate von u ist die vorzeichenbehaftete Höhe. Für den Kosinus brauchst du noch die Länge des ganzen Pfeils.",
    solution:"|u| = √(1 + 4 + 4) = 3. Es gilt u · e = 2 und |e| = 1. Daher cos α = 2/3. Das Vorzeichen zeigt, dass der Winkel zur positiven z-Achse spitz ist."},
  {tag:"Deutung",title:"Aufwärts oder abwärts?",
    question:"Berechne den Winkel von u zur positiven z-Achse in Grad auf zwei Nachkommastellen. Gib auch den Winkel zur negativen z-Achse an. Für den Arkuskosinus kannst du acos(…) verwenden. Runde erst am Ende.",
    widget:calculation(bothWays,{mode:"deg",example:"acos(…)"}),
    fields:[rounded("up","Zur positiven z-Achse","48,19",{unit:"°",mode:"deg",wrong:"Berechne den Arkuskosinus von 2/3 im Gradmaß. Der Winkel zum waagerechten Boden wäre sein Ergänzungswinkel zu 90°."}),
      rounded("down","Zur negativen z-Achse","131,81",{unit:"°",mode:"deg",wrong:"Drehst du die Bezugsrichtung um, ändert sich das Vorzeichen des Kosinus. Die beiden Winkel ergänzen sich zu 180°."})],
    hint:"Der Winkel zu einer gerichteten Achse liegt zwischen 0° und 180°. Vergleiche acos(2/3) mit acos(−2/3).",
    solution:"Zur positiven z-Richtung gilt α = arccos(2/3) ≈ 48,19°. Zur negativen Richtung ergibt sich arccos(−2/3) = 180° − α ≈ 131,81°. Der Winkel zum Boden wäre dagegen etwa 41,81°."}
  ]});
