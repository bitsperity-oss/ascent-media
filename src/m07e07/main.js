import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { difference } from "../../shared/math/models/percent.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { brace,label,box,group } from "../../shared/math/view/draw.js";
import { strip } from "../../shared/math/view/amount.js";

const before=seedbed(10,10,i=>i<40?"green":"seed",{side:27});
const after=seedbed(10,10,i=>i<50?"green":"seed",{side:27});
const up=difference(40,50),down=difference(50,40);
const compare=reveal({paper:"linen",alt:"Links keimen 40 von 100 Samen, rechts 50 von 100. Jede Spalte enthält zehn Plätze.",
 explain:"Rechts ist eine volle Spalte mehr grün. Die Skala beider Beete umfasst je hundert Samen.",
 paint({ctx,p,m,model}){
   for(const [i,x] of [51,430].entries()){
     group(ctx,{x,y:77},()=>[before,after][i].draw(ctx));
     label(ctx,i?"Jetzt  50 %":"Früher  40 %",x+135,43,{size:31,color:p.ink});
     group(ctx,{opacity:m.stagger(i,.4,.1,.7)},()=>{
       box(ctx,x+108,77,27,270,"#fff19846",0,p.paper);
       box(ctx,x+105,74,33,276,null,2,p.mark);
     });
   }
 }});
const fraction=reveal({paper:"tide",alt:"Von vier bisher grünen Zehnergruppen auf fünf. Ein Zuwachs von einer Gruppe.",
 explain:"Vier Zehnergruppen bilden den alten Wert. Eine weitere ist ein Viertel davon.",
 paint({ctx,p,m,model}){
   const x=75,u=121;
   label(ctx,"Bisher",x,51,{size:30,color:p.ink,align:"left"});
   strip(ctx,p,{x,y:95,unit:u,wholes:4,amount:4});
   label(ctx,"Jetzt",x,201,{size:30,color:p.ink,align:"left"});
   strip(ctx,p,{x,y:237,unit:u,wholes:5,amount:4});
   box(ctx,x+4*u,237,u,62,p.mark,2,p.ink);
   for(let i=0;i<5;i++){
     if(i<4)label(ctx,10,x+u*(i+.5),126,{size:31,color:p.paper});
     label(ctx,10,x+u*(i+.5),268,{size:31,color:"#fff9df"});
   }
   group(ctx,{opacity:m.range(.1,1.3)},()=>{
     brace(ctx,x,x+4*u,87,-23,p.ink);
     brace(ctx,x+4*u,x+5*u,306,17,p.mark);
     label(ctx,"1 von 4 alten Gruppen",464,356,{size:31,color:p.mark});
   });
 }});
exercise({decoration:false,lead:"Die Gartenzeitung vergleicht zwei Aussaaten von je 100 Samen. Die Keimquote stieg von 40 % auf 50 %.",
 steps:[{tag:"Abstand",title:"Auf derselben Skala",question:"Wie viele zusätzliche Samen keimen pro hundert? Wie groß ist der Abstand der Prozentangaben in Prozentpunkten?",
   widget:compare,fields:[
     number("extra","Zusätzliche Keimlinge",10,{wrong:"Vergleiche die beiden Beete mit je 100 Plätzen."}),
     number("pp","Prozentpunkte",up.points.number(),{wrong:"Für den Abstand ziehst du die alte Prozentzahl von der neuen ab."})],
   hint:"Ein Prozentpunkt ist der Abstand etwa von 40 % auf 41 %.",
   solution:"50 von 100 statt 40 von 100 sind zehn zusätzliche Keimlinge. 50 % minus 40 % sind 10 Prozentpunkte."},
  {tag:"Vergleich",title:"Im Verhältnis zu früher",question:"Um wie viel Prozent ist die Quote gegenüber der alten Quote gestiegen? Welche Zahl steht im Nenner?",
   widget:fraction,fields:[
     choice("basis","Bezug für den Zuwachs",{all:"100, alle Samen",old:"40, die frühere Prozentzahl",new:"50, die neue Prozentzahl"},"old",
       {wrong:"Verglichen wird die Verbesserung mit dem früheren Wert. Stelle ihn dir als ein neues Ganzes vor."}),
     number("rate","Relativer Anstieg",up.relative.number(),{unit:"%",wrong:"Wie groß ist die zusätzliche Zehnergruppe im Vergleich zu den vier Gruppen von früher?"})],
   hint:"Teile den Abstand durch die frühere Prozentzahl. Gib den Bruch in Hundertsteln an.",
   solution:"10/40 = 1/4 = 25 %. Die Keimquote liegt also um ein Viertel höher als vorher."},
  {tag:"Rückweg",title:"Zwei richtige Überschriften",question:"Formuliere für die Gartenzeitung eine Überschrift mit Prozentpunkten und eine mit Prozent. Erkläre außerdem, um wie viel Prozent die Quote bei einer Rückkehr von 50 % zu 40 % sinken würde.",
   fields:[number("drop","Relativer Rückgang als positiver Betrag",-down.relative.number(),{unit:"%",wrong:"Auf dem Rückweg ist 50 die Bezugszahl. Teile den Abstand durch 50."}),
     writing("titles","Überschriften und Rückweg",{placeholder:"Die Keimquote …"})],
   solution:"„Keimquote um 10 Prozentpunkte gestiegen.“ Ebenso wahr ist „Keimquote um 25 % höher als zuvor.“ Auf dem Rückweg verschwindet ein Fünftel der neuen Quote. 10/50 = 20 %, bei demselben Abstand von zehn Prozentpunkten.",
   criteria:["Meine Überschriften unterscheiden 10 Prozentpunkte und 25 Prozent.","Ich vergleiche den Zuwachs mit 40 und den Rückgang mit 50.","Meine Aussage gilt für die Quote. Die Zahl der gesäten Samen ist in beiden Beeten gleich groß."]}],
 ending:"Absolute Differenz und relative Änderung beantworten verschiedene Fragen. Bei einer Ausgangsquote von null wäre nur die erste Rechnung möglich."});
