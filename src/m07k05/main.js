import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,box,line,group,trace } from "../../shared/math/view/draw.js";
import { die } from "../../shared/math/material/die.js";
import { pebble } from "../../shared/math/material/stone.js";
import { faces } from "../../shared/math/models/outcomes.js";

const history=[6,4,4,2,6,2];
const next=reveal({paper:"linen",alt:"Sechs unabhängige Würfe eines fairen Würfels. 6, 4, 4, 2, 6, 2.",
 explain:"Für den nächsten Wurf sind 1, 2, 3, 4, 5 und 6 wieder gleich wahrscheinlich.",
 // Only the past stands in the middle at first. It makes room for the next roll.
 paint({ctx,p,m,model}){group(ctx,{y:84*(1-m.range(0,.7))},()=>{
   label(ctx,"Schon gefallen",328,50,{color:p.ink,size:30,face:"Fraunces"});
   history.forEach((v,i)=>die(ctx,v,84+i*97,132,34,{tone:"blue"}));
   line(ctx,[[626,77],[626,180]],p.mark,2.4,[7,5]);
   box(ctx,650,95,74,74,p.soft,12);
   label(ctx,"?",687,132,{size:41,color:p.mark});
   label(ctx,model.show?"Ein Wurf · sechs Möglichkeiten":"Nächster Wurf",380,204,{color:p.mark,size:29,read:model.show});
   // The branches are alternatives for one roll. All six emerge together
   // below the common line, never as a continuation of the earlier series.
   line(ctx,trace([[687,170],[687,235],[100,235]],m.range(0,.9)),p.ink,2.4);
   const emerge=m.range(1.1,1.85);
   for(const [i,n] of faces.entries()){
     const x=100+i*112;
     line(ctx,trace([[x,235],[x,268]],m.range(.9,1.2)),p.ink,2.4);
     group(ctx,{opacity:emerge},()=>die(ctx,n,x,310,25+10*emerge,{tone:n%2?"red":"ivory"}));
     if(n%2)group(ctx,{opacity:m.range(1.8,2.4)},()=>line(ctx,[[x-30,352],[x+30,352]],p.mark,4));
   }
   if(model.done)group(ctx,{opacity:m.range(2.4,3.1)},()=>{
     label(ctx,"3 von 6 sind ungerade",380,378,{color:p.ink,size:26});
   });
 });}});
exercise({decoration:false,lead:"„Eine ungerade Zahl ist überfällig“, sagt Nora. Der Würfel ist fair, und kein Wurf beeinflusst den nächsten.",
 steps:[{tag:"Würfel",widget:next,title:"Hat Nora recht?",
  question:"Die letzten sechs Würfe waren 6, 4, 4, 2, 6 und 2. Wie groß ist die Chance auf eine ungerade Zahl im nächsten Wurf?",
  fields:[number("p","Wahrscheinlichkeit als Bruch", "1/2",{wrong:"Prüfe, wie viele Augenzahlen ungerade sind. Werden Seiten nach dem Wurf entfernt?"}),
   choice("why","Meine Begründung",{
    debt:"Die Serie zwingt den Würfel zum Ausgleich.",
    memory:"Die nächsten Würfe sind jetzt eher gerade, weil die bisherigen gerade waren.",
    independent:"Die sechs Seiten bleiben gleich wahrscheinlich. Drei davon zeigen eine ungerade Zahl."},"independent",
    {wrong:"Unabhängigkeit heißt hier, dass die bisherigen Ergebnisse die nächste Chance nicht ändern."})],
  hint:"Schreibe die Menge der ungeraden Augenzahlen auf. Was weißt du über jeden einzelnen neuen Wurf?",
  solution:"Die ungeraden Seiten sind 1, 3 und 5. Auch nach dieser Folge beträgt die Chance genau 3/6 = 1/2. Eine seltene Vorgeschichte ändert die Wahrscheinlichkeit des nächsten unabhängigen Wurfs nicht."},
  {tag:"Steine",paper:"dusk",title:"Wann zählt die Vorgeschichte?",
   alt:"Sechs nummerierte Steine. Die geraden Steine 2 und 4 wurden aus dem Beutel genommen und liegen daneben.",
   question:"In einem undurchsichtigen Beutel liegen die Steine 1 bis 6. Die 2 und die 4 wurden gezogen und bleiben draußen. Jeder noch enthaltene Stein hat die gleiche Chance. Wie groß ist jetzt die Chance auf eine ungerade Zahl?",
   paint({ctx,p}){
     box(ctx,38,53,441,294,p.soft,80,p.other);
     label(ctx,"Im Beutel",257,108,{size:31,color:p.ink,face:"Fraunces"});
     label(ctx,"Draußen",612,108,{size:31,color:p.mark,face:"Fraunces"});
     [1,3,5,6,2,4].forEach((v,i)=>{
       const x=i<4?110+98*i:563+(i-4)*105;
       pebble(ctx,i*8%29+2,x,216,57);
       box(ctx,x-21,195,42,42,"#192e33c4",20);
       label(ctx,v,x,216,{size:32,color:"#fff9df",weight:600});
     });
   },
   fields:[number("count","Wie viele Steine bleiben im Beutel?",4),
    number("p","Chance auf ungerade als Bruch","3/4",{wrong:"Welche drei ungeraden Ergebnisse sind geblieben? Wie viele Möglichkeiten gibt es jetzt insgesamt?"}),
    choice("claim","Was hat sich verändert?",{
      same:"Ziehung und Würfelwurf sind beide zufällig. Also sind ihre Chancen hier gleich.",
      gone:"Zwei gerade Ergebnisse sind weggefallen. Die Auswahl für den nächsten Zug hat sich geändert."},"gone",
      {wrong:"Vergleiche, was vor und nach den beiden Ziehungen im Beutel liegt."})],
   solution:"Übrig bleiben 1, 3, 5 und 6. Drei der vier Steine sind ungerade. Ohne Zurücklegen verändert jede Entnahme die Zusammensetzung."}],
 ending:"Prüfe zuerst, ob der nächste Versuch unabhängig ist. Die bloße Länge einer Glücksserie beantwortet diese Frage nicht."});
