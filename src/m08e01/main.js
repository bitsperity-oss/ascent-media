import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { supply } from "../../shared/math/models/flow.js";
import { tank } from "../../shared/math/view/tank.js";
import { box,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { linear } from "../../shared/math/core/motion.js";
const rate=3,duration=8,capacity=rate*duration;
function run(count,limit){
  const each=Math.min(rate,limit/count),s=supply(count,each,capacity);
  return reveal({paper:"tide",alt:"Ein leeres Becken mit fünf geschlossenen Hähnen. Die Füllung startet nach deiner Vorhersage.",duration:4.7,
    explain:"Das Becken enthält 24 Liter. Bei "+decimal(s.total)+" Litern je Minute dauert die Füllung "+decimal(s.time)+" Minuten.",
    paint({ctx,p,m,model}){
      const t=m.range(.35,4.1,linear)*s.time;
      tank(ctx,p,{x:411,y:319,w:560,h:154,count,rate,cap:limit,capacity,
        t:m.t,time:t,show:false,parts:.5,open:t>0,markers:model.show?[0,6,12,18,24]:[0]});
      box(ctx,86,14,588,50,p.paper,17);
      label(ctx,model.show?decimal(s.total)+" l/min":"5 Hähne",380,39,{size:31,color:p.ink});
      label(ctx,model.show?decimal(t,2)+" min":"Zeit ab Öffnen",205,362,{size:29,color:p.mark});
      label(ctx,model.show?decimal(s.volume(t),1)+" l":"Inhalt",553,362,{size:29,color:p.other});
    }});
}
exercise({decoration:false,lead:"Ein Hahn liefert gleichmäßig 3 l/min. Er allein füllt ein leeres Becken in 8 min. Wir füllen dasselbe Becken erneut von ganz leer bis ganz voll.",
  steps:[
    {tag:"Vorhersage",title:"Fünf unabhängige Hähne",
      question:"Alle fünf werden gleichzeitig geöffnet. Jeder liefert genauso viel wie der einzelne Hahn. Was geschieht mit der Füllzeit?",
      widget:run(5,Infinity),
      fields:[number("capacity","Wassermenge im vollen Becken",capacity,{unit:"l",wrong:"Ein Hahn liefert acht Minuten lang jede Minute drei Liter."}),
        number("total","Zufluss aller fünf Hähne",15,{unit:"l/min",wrong:"Welche Menge liefern die fünf Hähne zusammen in einer Minute?"}),
        number("duration","Neue Füllzeit","8/5",{unit:"min",wrong:"Der Zufluss verfünffacht sich. Sein Produkt mit der Zeit soll gleich bleiben."}),
        number("seconds","Dieselbe Füllzeit in Sekunden",96,{unit:"s",wrong:"Ein Zehntel einer Minute dauert sechs Sekunden. Wandle auch den ganzen Minutenanteil um."})],
      hint:"Die Beckenfüllung bleibt gleich. Die neue Zeit ist die Wassermenge geteilt durch den gesamten Zufluss.",
      solution:"3 l/min · 8 min = 24 l. Aus fünf Hähnen kommen 15 l/min. Die Füllung dauert 24/15 min = 1,6 min. Das sind 1 min 36 s oder 96 s."},
    {tag:"Gegenprobe",title:"Alle am selben Rohr",
      question:"Diesmal liefert die gemeinsame Leitung bei fünf offenen Hähnen insgesamt nur 6 l/min. Das Wasser verteilt sich gleichmäßig. Was ändert sich?",
      widget:run(5,6),
      fields:[number("each","Durch einen Hahn fließen", "6/5",{unit:"l/min",wrong:"Die Hähne teilen sich die sechs Liter pro Minute."}),
        number("time","Neue Füllzeit",4,{unit:"min",wrong:"Nutze für das ganze Becken den gesamten Zufluss."}),
        choice("law","Was bleibt in beiden Versuchen gleich?",{tap:"Hahnzahl mal Füllzeit",flow:"Gesamtzufluss mal Füllzeit",sum:"Hahnzahl plus Füllzeit in Minuten"},"flow",
          {wrong:"Ein einzelner Hahn liefert jetzt weniger. Was beschreibt in beiden Rechnungen die Beckenfüllung?"})],
      hint:"Die Gesamtmenge ist dieselbe. Welche Rate steht diesmal für alle Hähne zusammen?",
      solution:"6 : 5 ergibt pro Hahn 1,2 l/min. 24 l : 6 l/min ergibt 4 min. In beiden Modellen gilt Gesamtzufluss mal Füllzeit gleich 24 l."}],
  ending:"Die Zeit ist bei festem Becken antiproportional zum gesamten konstanten Zufluss. Zur Hahnzahl ist sie das nur bei gleichbleibendem Zufluss pro Hahn."});
