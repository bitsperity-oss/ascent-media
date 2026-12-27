import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { recover } from "../../shared/math/models/percent.js";
import { reference } from "../../shared/math/view/reference.js";
import { label,box,group,line,brace } from "../../shared/math/view/draw.js";
import { wood } from "../../shared/math/material/wood.js";
import { layer } from "../../shared/math/view/surface.js";

const table=layer(760,400,ctx=>wood(ctx,760,400),1.25);
const yesterday=reveal({paper:"linen",alt:"Im Fass bleiben 40 Liter. Verloren gingen 20 Prozent des ursprünglichen Inhalts.",
 explain:"Vier von fünf gleichen Teilen bilden den Rest von vierzig Litern. Der fünfte fehlt.",
 paint({ctx,p,m,model}){
   ctx.drawImage(table,0,0,760,400);
   box(ctx,19,21,722,358,"#fff9eafb",17);
   if(!model.show){
     label(ctx,"Gestern",181,125,{size:35,color:p.ink});
     label(ctx,"Heute",571,125,{size:35,color:p.ink});
     label(ctx,"? l",181,236,{size:53,color:p.mark,face:"Fraunces"});
     label(ctx,"40 l",571,236,{size:53,color:p.other,face:"Fraunces"});
     line(ctx,[[265,202],[482,202]],p.ink,3);
     label(ctx,"−20 %",375,165,{size:36,color:p.ink});
     return;
   }
   reference(ctx,p,{share:.8,parts:5,whole:model.done?"50 l":"? l",part:"40 l"});
   for(let j=0;j<5;j++)group(ctx,{opacity:m.stagger(j,.34,.2,.6)},()=>{
     label(ctx,"20 %",130+j*125,195,{size:28,color:j===4?p.ink:p.paper});
   });
   if(model.done)label(ctx,"4 · 10 l + 10 l",380,342,{size:33,color:p.ink});
 }});
const later=reveal({paper:"tide",alt:"Der neue Vorrat nach einer Zunahme von 25 Prozent beträgt 60 Liter.",
 explain:"Vier gleiche Teile waren vorhanden. Ein weiterer kommt hinzu. Alle fünf ergeben zusammen sechzig Liter.",
 paint({ctx,p,m,model}){
   label(ctx,"Heute  60 l",380,63,{size:37,color:p.ink});
   brace(ctx,80,680,130,-25,p.ink);
   for(let i=0;i<5;i++){
     const x=80+i*120;
     box(ctx,x,147,120,91,p.other);
     if(model.show)group(ctx,{opacity:m.stagger(i,.3,.2,.5)},()=>{
       box(ctx,x,147,120,91,i===4?p.mark:p.other,0,p.paper);
       label(ctx,"25 %",x+60,193,{size:28,color:p.paper});
     });
   }
   if(model.show)brace(ctx,80,560,253,26,p.mark);
   label(ctx,model.done?"Gestern  48 l":"Gestern  ? l",model.show?320:380,322,{color:p.mark,size:34});
 }});
exercise({decoration:false,lead:"Welcher Anteil ist bekannt? Halte deinen Ansatz fest. Für beide Versuche gibt es eine eigene Auswertung.",
 steps:[{tag:"Verlust",title:"Über Nacht",question:"Ein Fass verliert 20 % seines Wassers. Es bleiben 40 l. Wie viel Prozent der alten Menge sind noch da? Wie viele Liter waren es vorher?",
   widget:yesterday,fields:[
    number("p","Verbliebener Anteil",80,{unit:"%",wrong:"20 % sind verloren. Ergänze auf das ganze Fass von gestern."}),
    number("g","Vorrat gestern",recover(40,80).number(),{unit:"l",wrong:s=>s==="48"?"Du hast 20 % der 40 l addiert. Der Verlust bezieht sich auf den noch unbekannten Vorrat.":"Wenn 40 l vier Fünfteln entsprechen, wie viel enthält ein Fünftel?"})],
   hint:"Welcher Anteil eines ganzen Balkens entspricht den 40 l?",
   solution:"Vier Fünftel, also 80 %, entsprechen 40 l. Ein Fünftel sind 10 l. Gestern waren es fünf Fünftel, also 50 l. Zur Probe 50 l − 10 l = 40 l."},
  {tag:"Zuwachs",title:"Regen in der Nacht",question:"Eine offene Tonne enthält nach einem Zuwachs um 25 % insgesamt 60 l. Wie viel Prozent der Anfangsmenge sind das? Berechne die Anfangsmenge.",
   widget:later,fields:[number("p","Anteil nach dem Regen",125,{unit:"%",wrong:"Zu den ursprünglichen hundert Prozent kommt noch ein Viertel."}),
     number("g","Vor dem Regen",recover(60,125).number(),{unit:"l",wrong:"Teile durch den Wachstumsfaktor. Die 25 % beziehen sich auf die frühere Menge."})],
   solution:"Die 60 l entsprechen 125 %, also fünf Vierteln. Ein Viertel sind 12 l. Vorher waren es vier davon, 48 l. Kontrolle 48 l + 12 l = 60 l."}],
 ending:"Das Ganze von gestern kann kleiner sein als der heutige Vorrat. 100 % bezeichnet die gewählte Bezugsmenge."});
