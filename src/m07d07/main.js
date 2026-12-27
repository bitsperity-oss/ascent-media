import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { product } from "../../shared/math/view/product.js";
import { tank } from "../../shared/math/view/tank.js";
import { label,box,dot } from "../../shared/math/view/draw.js";

const field=reveal({duration:5,paper:"night",
 alt:"Ein Rechteck mit drei Reihen für die Hähne und acht Spalten für die Minuten.",
 explain:"Vier gleich lange Reihen entstehen aus genau denselben 24 Feldern.",
 paint({ctx,p,m,model}){
   label(ctx,"Ein Feld je Hahn und Minute",380,47,{size:31,color:p.ink});
   product(ctx,p,{total:24,x:410,y:219,unit:48,from:8,to:6,t:m.range(.8,4.5),
     top:n=>n+" min",left:n=>n+" Hähne",
     cell(ctx,p,s,i){
       box(ctx,-22,-22,44,44,p.soft,6);
       dot(ctx,0,0,11,i<12?p.mark:p.other);
     }});
   if(model.done)label(ctx,"3 · 8 = 4 · 6",380,361,{color:p.mark,size:36});
 }});
exercise({decoration:false,lead:"Ein Versuch, dann eine andere Frage. Du kannst einen Hinweis aufrufen und dich anschließend neu prüfen.",
 steps:[{tag:"Zeit",title:"Noch ein Hahn",question:"Drei gleiche Hähne füllen ein leeres Fass in 8 min. Wie lange brauchen vier? Alle laufen gleichzeitig und jeder liefert gleich viel pro Minute wie zuvor.",
  widget:field,fields:[number("t","Zeit mit vier Hähnen",6,{unit:"min",wrong:s=>s==="7"?
   "Ein Hahn mehr spart nicht immer eine Minute. Welche Arbeit leisten vier Hähne in sieben Minuten?":"Die Zahl der Hähne wächst um den Faktor 4/3. Die Zeit sinkt um den umgekehrten Faktor."}),
   choice("invariant","Was bleibt bei diesem Fass gleich?",{q:"Hahnzahl geteilt durch Zeit",p:"Hahnzahl mal Zeit",s:"Hahnzahl plus Minutenwert"},"p",
    {wrong:"Ein Feld steht für eine Minute eines Hahns. Wie zählst du alle Felder?"})],
  hint:"Was bleibt gleich, wenn noch ein Hahn dazukommt? Verteile dieselben Felder auf vier Reihen.",
  solution:"Die vier Hähne leisten gemeinsam in 6 min genauso viel wie drei in 8 min. Das Fass ist gleich groß, und 4 · 6 = 3 · 8 = 24."},
 {tag:"Anzahl",title:"Weniger Zeit am Brunnen",question:"An einem anderen Brunnen füllen zwei Hähne ein leeres Becken in 15 min. Wie viele gleich starke, unabhängige Hähne braucht man insgesamt für genau 5 min?",
   paper:"meadow",alt:"Zwei Hähne brauchen fünfzehn Minuten für das ganze Becken.",
   paint({ctx,p,model}){
     tank(ctx,p,{count:model.done?6:2,rate:1,time:0,capacity:30,show:false,markers:[],open:false});
     label(ctx,model.done?"5 min":"15 min",380,260,{size:41,color:p.mark});
   },fields:[number("n","Anzahl insgesamt",6,{wrong:s=>s==="4"?"Vier zusätzliche Hähne und zwei vorhandene. Gefragt ist die Gesamtzahl.":"Wie viele Fünfergruppen enthält die Arbeit von zwei Hähnen in je 15 min?"})],
   solution:"2 · 15 = 30. Weil jeder Hahn jetzt nur fünf Minuten beiträgt, braucht man 30 : 5 = 6 Hähne. Vier davon kommen neu hinzu."}]});
