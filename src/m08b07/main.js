import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group,label,box } from "../../shared/math/view/draw.js";
import { arraySquare } from "../../shared/math/scenes/square.js";
import { glow } from "../../shared/math/material/fireflies.js";
exercise({decoration:false,lead:"Für jede ganze Zahl n ≥ 0 betrachten wir die benachbarten Quadratzahlen n² und (n + 1)².",
 steps:[
  {tag:"Rand",title:"Vom sechsten zum siebten Quadrat",
   question:"Das alte Quadrat hat sechs Steine je Seite. Zähle nur die zusätzlichen Steine im neuen Quadrat. Gib dann einen Term für die Zahl der neuen Steine bei beliebigem n an.",
   widget:reveal({paper:"night",duration:3.4,alt:"Ein Mosaik aus sechs mal sechs Steinen mit einer zusätzlichen Reihe oben und einer Spalte rechts.",
     explain:"Zwei Streifen zu je sechs Steinen und eine gemeinsame Ecke ergeben 13.",
     paint({ctx,p,m,model}){
       arraySquare(ctx,p,6,1,{x:52,y:47,unit:44,grid:1});
       for(let i=0;i<6;i++)for(let j=0;j<2;j++){
         const a=m.stagger(i,.25,0,.7);
         const [x,y]=j?[338,113+i*44]:[74+i*44,69];
         box(ctx,x-21,y-21,42,42,p.mark,4);
         group(ctx,{opacity:a},()=>label(ctx,i+1,x,y,{size:25,color:p.paper}));
       }
       if(model.show){
         group(ctx,{opacity:m.range(1.7,2.4)},()=>{
           glow(ctx,338,69,67,"#ffdd7c");
           label(ctx,"+ 1",559,219,{size:36,color:p.mark});
           label(ctx,"6 + 6",559,153,{size:36,color:p.mark});
         });
         if(m.t>2.65)label(ctx,"= 13",559,297,{size:39,color:p.ink});
       }else{
         label(ctx,"7² − 6²",556,160,{size:46,color:p.ink,face:"Fraunces"});
         label(ctx,"(n + 1)² − n²",556,250,{size:34,color:p.mark});
       }
     }}),
   fields:[number("example","Neue Steine",13,{wrong:"Zähle die obere rechte Ecke genau einmal."}),
     term("all","Neue Steine für n","n","2n+1",{wrong:"Nimm zwei Streifen der Länge n. Fehlt noch etwas?"})],
   hint:"Der obere Streifen hat n Plätze ohne die Ecke, der rechte ebenso. Wie ergänzt du das Quadrat?",
   solution:"49 − 36 = 13. Es kommen 6 + 6 + 1 Steine hinzu. Allgemein sind es n + n + 1 = 2n + 1. Für n = 0 kommt nur die Ecke hinzu."},
  proof({tag:"Beweis",title:"Warum kann der Abstand nie gerade sein?",
   question:"Begründe die Aussage für alle ganzen n ≥ 0. Ordne die tragenden Schritte oder schreibe deinen eigenen Beweis, zum Beispiel mit dem Rand.",
   cards:{
     example:{text:"Die ersten Abstände sind 1, 3, 5 und 7. Deshalb ist jeder Abstand ungerade.",error:"Die Beispiele erfassen nur die ersten vier Fälle. Begründe den Schritt für ein beliebiges n."},
     expand:{text:"Durch Ausmultiplizieren ergibt sich n² + 2n + 1 − n².",needs:["gap"]},
     even:{text:"2n ist durch zwei teilbar, denn n ist ganz."},
     gap:{text:"Für beliebiges ganzes n ≥ 0 ist die Differenz (n + 1)² − n²."},
     cancel:{text:"Die Terme n² und −n² heben sich auf. Übrig bleibt 2n + 1.",needs:["expand"]},
     finish:{text:"Die Differenz lässt bei Division durch zwei den Rest eins. Sie ist also ungerade.",needs:["cancel","even"]}
   },
   hint:"Welche Zahl bleibt nach dem Abziehen des kleineren Quadrats übrig? Begründe, welchen Rest sie bei Division durch zwei hat.",
   solution:"(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1. Zwei n lange Ränder lassen sich paaren, die Ecke bleibt einzeln übrig. Damit ist der Abstand für jedes ganze n ≥ 0 ungerade.",
   criteria:["Ich verwende ein beliebiges ganzes n ≥ 0.","Ich bestimme die Differenz durch Umformen oder durch lückenloses Zählen am Rand.","Ich erkläre den Rest eins bei Division durch zwei."]})],
 ending:"Die siebte Pflanzreihe aus dem Beet hatte 2 · 7 − 1 Plätze. Das sind genau die 13 Randsteine vom sechsten zum siebten Quadrat."});
