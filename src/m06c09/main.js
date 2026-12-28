import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { twoPortions } from "../../shared/math/models/two-portions.js";
import { beanDays } from "../../shared/math/scenes/two-portions.js";
import { notation } from "../../shared/math/view/notation.js";

const plan=fromRest=>twoPortions(24,[1,3],[1,2],{fromRest});
const a=plan(false),b=plan(true);
function view(q){
  return reveal({duration:3.7,requireAnswer:true,height:357,
    alt:"24 Bohnen in zwölf Spalten zu je zwei. "+(q.fromRest?"Morgen die Hälfte des Rests.":"Morgen die Hälfte des Anfangsvorrats."),
    explain:"Heute acht, morgen "+q.next+" Bohnen. Es bleiben "+q.rest+" für Freitag.",
    paint({ctx,p,m,model}){
      const progress=model.show?m.range(0,2.4):0;
      const name=q.fromRest?"B · Hälfte des Rests":"A · Hälfte des Anfangsvorrats";
      beanDays(ctx,p,q,143,{progress,name:progress>.4?null:name});
      const row=progress===1?[q.first,"+",q.next,"=",q.used]:
        q.fromRest?[24,"−",24,":",3,"=","?"]:[24,":",3,"+",24,":",2];
      notation(ctx,p,row,380,293,{size:41,width:633});
    }});
}
exercise({decoration:false,steps:[
  {title:"Plan A · vom Anfangsvorrat",tag:"Plan A",
    question:"Du hast 24 Bohnen. Heute säst du ein Drittel aus, morgen die Hälfte des Anfangsvorrats. Wie viele sind es an jedem Tag? Welchen Bruchteil aller 24 Bohnen säst du zusammen aus?",
    widget:view(a),
    fields:[number("today","Heute",a.first,{unit:"Bohnen",wrong:"Teile 24 Bohnen in drei gleich große Gruppen."}),
      number("next","Morgen",a.next,{unit:"Bohnen",wrong:v=>+v===8?"Du hast den Rest halbiert. Auf diesem Zettel steht Anfangsvorrat.":"Bei Plan A bezieht sich die Hälfte auf alle 24 Bohnen."}),
      writtenFraction("used","Anteil beider Tage zusammen",a.used,a.total,{wrong:"Addiere beide Tagesmengen. Der ganze Vorrat zählt 24 Bohnen."})],
    hint:"Beide Brüche beziehen sich auf dieselbe Menge. Addiere in Sechsteln oder zähle die beiden Portionen.",
    solution:"Heute 24 : 3 = 8, morgen 24 : 2 = 12. Zusammen sind das 20 von 24 Bohnen. 20/24 = 5/6. Auch 1/3 + 1/2 = 2/6 + 3/6 = 5/6. Es bleiben vier Bohnen."},
  {title:"Plan B · vom Rest",tag:"Plan B",
    question:"Starte wieder mit allen 24 Bohnen. Heute säst du ein Drittel aus, morgen die Hälfte des Rests. Wie viele sind vor der zweiten Aussaat noch da? Wie viele nimmst du dann? Welchen Anteil aller Bohnen säst du an beiden Tagen zusammen aus?",
    widget:view(b),
    fields:[number("start","Am zweiten Morgen vorhanden",b.base,{unit:"Bohnen",wrong:"Ziehe die erste Aussaat vom Anfangsvorrat ab."}),
      number("next","Am zweiten Tag gesät",b.next,{unit:"Bohnen",wrong:v=>+v===12?"Das ist die Hälfte aller 24. Halbiere diesmal die Bohnen, die noch da sind.":"Auf diesem Zettel steht Rest. Teile den Vorrat vom Morgen durch zwei."}),
      writtenFraction("used","Anteil beider Tage zusammen",b.used,b.total,{wrong:"Am ersten Tag gehen acht Bohnen ab. Addiere deine zweite Portion und beziehe die Summe auf 24."})],
    hint:"Streiche zuerst acht Bohnen auf einer Zeichnung. Halbiere nur die übrigen.",
    solution:"Heute gehen wieder acht Bohnen ab, 16 bleiben. Morgen säen wir davon die Hälfte, also acht. 8 + 8 = 16. Insgesamt sind das 16/24 = 2/3 der ursprünglichen Bohnen. Es bleiben acht Bohnen."},
  {title:"Am Freitag sollen sechs da sein",tag:"Nachricht",
    question:"Vergleiche, wie viele Bohnen bei beiden Plänen bis Freitag übrig bleiben. Welchen Plan empfiehlst du? Schreibe einen Satz, der bei der zweiten Aussaat jedes Missverständnis über die Hälfte ausschließt.",
    height:450,alt:"Erste Zeile nach Plan A, zweite Zeile nach Plan B. In jeder Zeile sind die Bohnen für heute, für morgen und der Rest getrennt.",
    paint({ctx,p}){
      for(const [i,q] of [a,b].entries())beanDays(ctx,p,q,117+218*i,{name:i?"B · vom Rest":"A · vom Anfangsvorrat"});
    },
    fields:[number("diff","Unterschied der Restmengen",b.rest-a.rest,{unit:"Bohnen",wrong:"Wie viele fehlen bei A bis zu den acht Bohnen von B?"}),
      choice("plan","Für Freitag reicht",{both:"jeder Plan.",only:"nur Plan B.",none:"keiner der beiden Pläne."},"only",{wrong:"Prüfe für jede Restmenge einzeln, ob mindestens sechs Bohnen da sind."}),
      writing("instruction","Eindeutiger Satz für morgen")],
    hint:"Sag dazu, wovon ihr die Hälfte nehmt. Vergleiche anschließend den Rest mit sechs.",
    solution:"Nur B reicht. Bei Plan B sind es acht statt vier Bohnen, also vier mehr. Für Freitag bleiben zwei Bohnen über den Bedarf hinaus. Eine klare Anweisung wäre „Nimm morgen die Hälfte der 16 Bohnen, die nach der ersten Aussaat übrig sind, also acht.“",
    criteria:["Ich nenne für morgen die Hälfte des Rests und die dazugehörige Anzahl.",
      "Ich kann erklären, weshalb die Hälften in beiden Plänen verschieden groß sind.",
      "Ich vergleiche die verbliebenen vier und acht Bohnen mit dem Bedarf von sechs."]}
],ending:"Bevor du Anteile addierst, kläre die Frage „Wovon?“. Erst wenn sich beide auf dasselbe Ganze beziehen, kannst du sie direkt zusammenzählen."});
