import { exercise } from "../../shared/math/tasks/exercise.js";
import { factored } from "../../shared/math/tasks/factors.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { arraySquare } from "../../shared/math/scenes/square.js";
import { differenceSquare } from "../../shared/math/models/dissection.js";
import { piece } from "../../shared/math/view/pieces.js";
import { group,label,line } from "../../shared/math/view/draw.js";
import { proofLines } from "../../shared/math/view/reason.js";
exercise({decoration:false,lead:"Schreibe jeden Term als Produkt zweier linearer Faktoren. Gleiche Faktoren darfst du als Quadrat schreiben, zum Beispiel mit ^2.",
 steps:[
  {tag:"Klammern finden",title:"Drei Baupläne",question:"Untersuche das Vorzeichen der 16 und den Term mit x. Überprüfe jedes Ergebnis durch Ausmultiplizieren auf Papier. Die Bilder zeigen x = 8. Das Plus an der doppelt abgezogenen Ecke steht für die Korrektur.",
   widget:reveal({paper:"linen",duration:3.3,alt:"Erstes Bild mit zwei angefügten Streifen, zweites mit zwei abgezogenen Streifen, drittes mit einer fehlenden Ecke.",
     explain:"Zwei gleiche Faktoren mit Plus, dann zwei mit Minus. Im dritten Fall heben sich die gemischten Produkte auf.",
     paint({ctx,p,m,model}){
       for(const [i,t] of ["x² + 8x + 16","x² − 8x + 16","x² − 16"].entries()){
         const x=135+245*i;
         label(ctx,t,x,49,{size:31,color:p.ink,face:"Fraunces"});
         if(i<2){
           arraySquare(ctx,p,i?4:8,4,{x:x-(i?56:84),y:i?114:86,unit:14,
             values:i?["","−","−","+"]:["","+","+","+"]});
         }else{
           const parts=differenceSquare(8,4,m.range(.1,2.4));
           parts.forEach((s,j)=>piece(ctx,p,s,{x:x-56,y:114,unit:14,fill:j?p.glow:p.soft}));
         }
         line(ctx,[[x-92,292],[x+92,292]],p.grid,2);
         if(model.show)group(ctx,{opacity:m.stagger(i,.7,.5,1.3)},()=>{
           label(ctx,["(x + 4)²","(x − 4)²","(x − 4)(x + 4)"][i],x,340,{color:p.mark,size:29,max:222});
         });
       }
     }}),
   fields:[factored("sum","x² + 8x + 16","x","x^2+8x+16",{wrong:"Welche Zahl hat das Quadrat 16 und ergibt verdoppelt +8?"}),
     factored("diff","x² − 8x + 16","x","x^2-8x+16",{wrong:"Zwei gleiche Vorzeichen erzeugen +16. Welches Vorzeichen führt im mittleren Term zu −8x?"}),
     factored("both","x² − 16","x","x^2-16",{wrong:"Wähle die beiden Vorzeichen so, dass sich +4x und −4x aufheben."})],
   hint:"16 ist 4². Prüfe, ob die zwei gemischten Produkte zusammen +8x, −8x oder null ergeben.",
   solution:"x² + 8x + 16 = (x + 4)². Dann x² − 8x + 16 = (x − 4)². Bei x² − 16 = (x − 4)(x + 4) entstehen entgegengesetzte gemischte Produkte."},
  {tag:"Gegenprobe",title:"Minus ist nicht gleich Minus",
   question:"Jemand behauptet, (x − 4)² sei x² − 16. Setze x = 5 ein und erkläre die verschiedenen Ergebnisse.",
   widget:reveal({paper:"clay",alt:"Zwei behauptete gleiche Terme, das Quadrat der Differenz und die Differenz der Quadrate.",
     explain:"Beim Ausmultiplizieren der ersten Klammern entstehen zweimal minus vier x. Bei der Differenz der Quadrate heben sich die beiden gemischten Terme auf.",
     paint({ctx,p,m,model}){
       if(!model.show){
         label(ctx,"(x − 4)²    und    x² − 16",380,146,{size:46,color:p.ink,face:"Fraunces"});
         label(ctx,"x = 5",380,259,{size:40,color:p.mark});
       }else proofLines(ctx,p,m,[[0,"(x − 4)(x − 4)","gleiche Faktoren"],[.56,"= x² − 4x − 4x + 16","bleibt"],
         [1.32,"(x − 4)(x + 4)","verschiedene Faktoren"],[2.05,"= x² + 4x − 4x − 16","hebt sich auf"]],{top:57,gap:89});
     }}),
   fields:[number("left","(5 − 4)²",1),number("right","5² − 16",9),
    choice("why","Beim Quadrat der Differenz",{
      cancel:"heben sich die beiden gemischten Produkte auf.",add:"entstehen zweimal −4x. Außerdem ergibt (−4) · (−4) den Wert +16."},"add")],
   solution:"(5 − 4)² = 1 und 25 − 16 = 9. Ein einziges Gegenbeispiel widerlegt die Behauptung. Beim Quadrat der Differenz ergeben die mittleren Produkte zusammen −8x."}],
 ending:"Ein Produkt verrät auch, wann es null wird. Diese Sicht auf die Klammern hilft später beim Lösen quadratischer Gleichungen."});
