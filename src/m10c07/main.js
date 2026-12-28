import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { board } from "../../shared/math/tasks/board.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { exactRoot } from "../../shared/math/tasks/surd.js";
import { inspect } from "../../shared/math/models/inspect.js";
import { samePoint } from "../../shared/math/models/sketch.js";
import { included } from "../../shared/math/models/oblique.js";
import { oblique } from "../../shared/math/view/oblique.js";
import { notation,frac } from "../../shared/math/view/notation.js";
import { wedge } from "../../shared/math/view/angles.js";
import { label,dot,polygon,box } from "../../shared/math/view/draw.js";
import { gorge } from "../../shared/math/material/gorge.js";

const data=included(5,8,60),unit=23;
const {A,B,C}=data.project([288,200],unit),base={A,B};
const creek=gorge(537);
const sketch=board({base,operations:["circle","radius","cross","line","segment"],unit,radii:[5,8],paper:"linen",
 alt:"AB ist eine waagerechte Strecke von acht Zentimetern. Das Ziel ist oberhalb der Grundseite zu konstruieren.",
 offsets:{A:[-16,26],B:[17,25]},
 overlay({ctx,p,record}){
   label(ctx,"Karte · 1 cm",84,34,{color:p.ink,size:22});
   label(ctx,"Natur · 1 m",84,69,{color:p.ink,size:22});
   if(!record.done)return;
   polygon(ctx,[A,B,C],p.glow+"93",p.ink,4.2);
   wedge(ctx,p,B,A,C,{r:32,ink:p.mark});
 }});
function verify({steps=[]}){
  const graph=inspect(base,steps,unit);
  if(!graph.point(C))return "Der gesuchte Schnittpunkt liegt oberhalb von AB, fünf Zentimeter von A entfernt. Konstruiere die 60°-Richtung zum Beispiel mit einem gleichseitigen Dreieck.";
  const has=(p,q)=>graph.items.some(t=>t.op==="segment"&&
    ((samePoint(t.a,p)&&samePoint(t.b,q))||(samePoint(t.a,q)&&samePoint(t.b,p))));
  if(!has(A,C))return "Der Punkt ist da. Zeichne die Strecke von A zum Zielpunkt. Eine unbeschränkte Hilfsgerade allein genügt noch nicht.";
  if(!has(B,C))return "Verbinde noch B mit demselben Zielpunkt durch eine Strecke.";
}
const field=data.project([137,335],58);
exercise({decoration:false,lead:"Von Station A misst du 8 m bis B und 5 m zum Ziel C. Der Winkel BAC misst 60°. Gesucht sind die Strecke BC und die Richtung von B aus.",
 steps:[
 {tag:"Karte",title:"Die Peilung mit dem Zirkel",question:"Konstruiere im Maßstab 1 zu 100 den Zielpunkt oberhalb von AB. Das Brett vergibt Buchstaben in der Reihenfolge der Konstruktion. Der Zielpunkt kann dort zum Beispiel F heißen. Zeichne die Strecken von A und B zum Ziel. Wie sichert ein gleichseitiges Hilfsdreieck die Richtung?",
   widget:sketch,validate:verify,fields:[choice("direction","Winkel bei A",{half:"Ein gleichseitiges Dreieck halbiert den gestreckten Winkel bei A.",third:"Seine drei Winkel sind gleich groß. Die Winkelsumme liefert je 60°.",right:"Der Umkreis über AB als Durchmesser sorgt für 60° bei A."},"third",
    {wrong:"Bei drei gleich langen Seiten sind die drei Innenwinkel gleich groß. Teile ihre Summe durch drei."})],
   hint:"Zeichne den Kreis um A durch B und den um B durch A. Schneide beide. Lege eine Gerade von A durch den oberen Schnitt. Zeichne um A den Kreis mit 5 cm Radius. Schneide ihn mit der Geraden und verbinde den oberen neuen Schnitt mit A und B.",
   solution:"Beide großen Kreise haben Radius AB. Ihr oberer Schnitt bildet mit A und B ein gleichseitiges Dreieck. Auf dem Strahl von A durch diesen Schnitt liegt genau ein Punkt mit Abstand 5 cm. Er steht auf der Karte für das Ziel C. Zusammen mit den beiden Strecken ist das Dreieck festgelegt."},
 {tag:"Seite",title:"Die Strecke über den Bach",question:"Kehre zu Metern zurück. Bestimme zuerst das Quadrat von a = BC und dann die Länge a selbst. Welcher Satz lässt sich direkt anwenden?",
  paper:"night",alt:"A und B liegen auf einer Bachseite. AC ist 5 m, AB ist 8 m lang. Der eingeschlossene Winkel ist 60 Grad.",
  paint({ctx,p,model}){
    creek(ctx);box(ctx,0,0,760,400,"#091c19b8");
    const {A,B,C}=field;
    polygon(ctx,[A,B,C],"#ffe1a030",p.ink,4);
    wedge(ctx,p,B,A,C,{r:49,text:"60°",offset:30,halo:p.paper});
    for(const [i,t] of [A,B,C].entries()){
      dot(ctx,...t,8,p.glow,p.ink,2.4);
      label(ctx,"ABC"[i],t[0],t[1]+(i===2?-28:28),{size:31,color:p.ink});
    }
    label(ctx,"8 m",370,366,{size:31,color:p.ink});
    label(ctx,"5 m",168,186,{color:p.ink,size:30});
    label(ctx,model.done?"7 m":"a = ?",513,174,{size:35,color:p.mark});
  },
  fields:[choice("rule","Wähle die direkte Beziehung",{sin:"Sinussatz, denn α liegt der bekannten Seite b gegenüber.",pyth:"Pythagoras, denn der Winkel bei A ist recht.",cos:"Kosinussatz, denn die beiden bekannten Seiten schließen α ein."},"cos",{wrong:"Die Seite gegenüber von α ist noch unbekannt. Welche Gleichung braucht nur b, c und α?"}),
   number("square","a²",49,{unit:"m²",wrong:"Berechne 5² + 8² − 2 · 5 · 8 · cos(60°). Der Kosinus beträgt 1/2."}),
   exactRoot("distance","a","7",{unit:"m",wrong:"Die Länge ist die positive Quadratwurzel aus dem Quadrat der Seite."})],
  hint:"Der Korrekturterm bei 60° ist genau 5 · 8. Ziehe ihn von der Summe der beiden Quadrate ab.",
  solution:"Der Kosinussatz ergibt a² = 25 + 64 − 2 · 5 · 8 · 1/2 = 49 m². Daher ist BC = 7 m. Das passt zur konstruierten Länge von 7 cm auf der Karte."},
 {tag:"Winkel",title:"Zwei Winkel mit demselben Sinus",question:"Berechne β bei B mit dem Sinussatz und auch den zweiten Winkel in (0°, 180°) mit demselben Sinus. Runde auf Zehntelgrad oder nutze asin(…). Begründe, warum β spitz ist.",
  paper:"tide",alt:"Der Seite BC von sieben Metern liegt der Winkel α von sechzig Grad gegenüber. Dem Winkel β liegt die kürzere Seite AC gegenüber.",
  paint({ctx,p,model}){
    oblique(ctx,p,data.project([159,272],49),{alpha:"α",beta:"β",side:false});
    label(ctx,"5 m",162,157,{color:p.ink,size:26});
    label(ctx,"7 m",456,137,{color:p.ink,size:26});
    label(ctx,"α = 60°",591,50,{color:p.mark,size:29});
    if(model.done)label(ctx,"β ≈ 38,2°",591,93,{color:p.other,size:29});
    label(ctx,"8 m",359,299,{color:p.ink,size:26});
    notation(ctx,p,[frac("sin β",5),"=",frac("sin 60°",7)],380,355,{height:72,size:34});
  },
  fields:[measured("angle","β",data.beta,{unit:"°",tolerance:.05,wrong:"Prüfe sin β = 5 · sin(60°)/7 im Gradmodus. Gegenüber von β liegt die kürzere der beiden Seiten."}),
   measured("other","Zweiter Winkel",180-data.beta,{unit:"°",tolerance:.05,wrong:"Der Ergänzungswinkel zu 180° hat denselben Sinus."}),
   choice("order","Seiten und Gegenwinkel",{large:"BC > AC bedeutet β > α, weil β auf BC liegt.",small:"AC ist kürzer als BC. Demnach ist β kleiner als α = 60° und deshalb spitz.",both:"Beide Winkel passen, da sich ihr Sinus nicht unterscheidet."},"small",
    {wrong:"Vergleiche die gegenüberliegenden Seiten. Die Seite AC liegt gegenüber von B."})],
  hint:"Berechne asin(5*sin(60)/7). Vergleiche den spitzen Winkel und seinen Ergänzungswinkel mit 60°.",
  solution:"sin β = 5 · sin(60°)/7. Im Gradmodus folgt β ≈ 38,2°. Auch 141,8° hat gerundet denselben Sinuswert. Aber AC < BC erzwingt β < α. Außerdem würden 141,8° und 60° bereits mehr als 180° ergeben. Der dritte Winkel misst rund 81,8°."}
 ]});
