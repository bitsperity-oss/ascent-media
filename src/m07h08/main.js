import { exercise } from "../../shared/math/tasks/exercise.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { regular,fan } from "../../shared/math/models/polygon.js";
import { label,dot,polygon,line,group } from "../../shared/math/view/draw.js";

const octagon=regular([235,200],166,8,Math.PI),pieces=fan(octagon);
const oct=reveal({paper:"night",duration:4,
 alt:"Ein konvexes Achteck. Die Ecke ganz links ist als gemeinsamer Start markiert.",
 explain:"Fünf Diagonalen fächern von der Ecke ganz links aus. Es entstehen sechs Dreiecke. Jede der sechs Gegenseiten gehört zu genau einem Dreieck.",
 paint({ctx,p,m,model}){
   polygon(ctx,octagon,p.soft,p.ink,3);
   for(const [j,t] of pieces.entries())group(ctx,{opacity:m.stagger(j,.42,.3,.48)},()=>{
     polygon(ctx,t,j%2?"#695334":"#2b615a",p.ink,2.4);
     line(ctx,[t[1],t[2]],p.mark,6);
     const mid=[0,1].map(k=>.15*t[0][k]+.425*(t[1][k]+t[2][k]));
     label(ctx,j+1,...mid,{color:p.ink,size:26});
   });
   dot(ctx,...octagon[0],11,p.mark,p.ink,2);
   label(ctx,"8 Ecken",570,115,{size:35,color:p.ink});
   label(ctx,model.done?"6 Dreiecke":"? Dreiecke",570,196,{size:33,color:p.mark});
   if(model.done)label(ctx,"1080°",570,279,{size:48,color:p.ink,face:"Fraunces"});
 }});
exercise({decoration:false,lead:"Wir betrachten konvexe Vielecke mit echten Ecken. Jede Diagonale verläuft im Inneren. Zeichne zuerst ein schiefes Viereck ABCD mit der Diagonalen AC.",
 steps:[proof({tag:"Viereck",title:"Warum sind es 360°?",question:"Begründe die Winkelsumme mit der Diagonalen AC. Du kannst einen eigenen Text schreiben oder die tragenden Aussagen auswählen und ordnen.",
    cards:{
     split:{text:"Die Teilwinkel bei A und C ergänzen sich zu den ursprünglichen Innenwinkeln. B und D bleiben unverändert.",needs:["cut"]},
     square:{text:"Bei einem Quadrat sind alle vier Winkel rechte Winkel.",error:"Das Quadrat ist ein Spezialfall. Die Begründung soll auch ein schiefes Viereck erfassen."},
     finish:{text:"Die vier Innenwinkel ergeben somit 2 · 180° = 360°.",needs:["split","sum"]},
     cut:{text:"AC zerlegt das konvexe Viereck lückenlos in die Dreiecke ABC und ACD."},
     sum:{text:"Jedes der beiden Dreiecke hat die Winkelsumme 180°.",needs:["cut"]}
    },
    hint:"Überlege, was beim Einzeichnen der Diagonalen mit dem Winkel bei A passiert.",
    solution:"Die Diagonale AC bildet zwei Dreiecke. Alle Teilwinkel setzen sich an A und C wieder zusammen. B und D bleiben erhalten. Daher ist die Winkelsumme des Vierecks 180° + 180° = 360°.",
    criteria:["Ich zeichne eine Diagonale und benenne beide Dreiecke.","Ich erkläre, wo alle sechs Teilwinkel bleiben.","Ich nutze nur die bereits begründete Winkelsumme des Dreiecks."]}),
  {tag:"Achteck",title:"Immer von derselben Ecke aus",question:"Ziehe von einer Ecke alle möglichen Diagonalen zu den übrigen Ecken eines konvexen Achtecks. Wie viele sind es? Zähle die Dreiecke und bestimme die Winkelsumme.",
    widget:oct,fields:[
     number("d","Diagonalen von dieser Ecke",5,{wrong:"Lass die Startecke selbst und ihre beiden Nachbarn weg."}),
     number("tri","Dreiecke",6,{wrong:"Die erste Diagonale erzeugt schon zwei Bereiche. Jede weitere erhöht die Zahl um eins."}),
     number("sum","Innenwinkelsumme",1080,{unit:"°",wrong:"Multipliziere die Zahl der Dreiecke mit 180."})],
    hint:"Jede Seite, die die gewählte Ecke nicht berührt, wird zur Grundseite genau eines Dreiecks.",
    solution:"8 − 3 = 5 Diagonalen erzeugen 6 Dreiecke. Ihre Winkelsummen ergeben 6 · 180° = 1080°."},
  {tag:"n-Eck",title:"Ersetze acht durch n",question:"Finde für jedes konvexe n-Eck ab n = 3 die Anzahl der Dreiecke und die Innenwinkelsumme. Gib beide Terme mit n an.",
    fields:[
      term("num","Dreiecke","n","n-2",{wrong:"Von n Seiten grenzen genau zwei an die gewählte Ecke. Die übrigen werden zu Grundseiten."}),
      term("total","Innenwinkelsumme in Grad","n","180(n-2)",{wrong:"Jedes der Dreiecke trägt die gleiche Winkelsumme bei. Setze bei Bedarf Klammern."}),
      choice("bound","Warum funktioniert die Zählung?",{a:"Alle Seiten im Vieleck sind gleich lang.",b:"Von n Seiten berühren zwei die gewählte Ecke. Jede übrige Seite gehört zu genau einem Dreieck des Fächers."},"b",
       {wrong:"Die Seitenlängen dürfen verschieden sein. Zähle, wie viele Seiten der gewählten Ecke gegenüberliegen."})],
    hint:"Teste deine Regel auch mit einem Dreieck und einem Viereck.",
    solution:"Die n − 2 Seiten ohne die Startecke sind die Grundseiten der n − 2 Dreiecke. Weil sie das konvexe Vieleck ohne Überlappungen ausfüllen und keine neue Ecke bilden, gilt S = 180° · (n − 2)."}]});
