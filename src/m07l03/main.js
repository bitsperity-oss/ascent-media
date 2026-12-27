import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { trough } from "../../shared/math/view/trough.js";
import { cuboidTank } from "../../shared/math/models/catchment.js";
import { convert } from "../../shared/math/core/units.js";

const tank=cuboidTank(30,20),target=tank.level(6).number();
const scale=afterAnswer(pointer,{label:"Höhe der Marke",min:0,max:17,start:6,paper:"tide",
  alt:"Quader mit 30 cm Länge, 20 cm Tiefe und 17 cm nutzbarer Höhe.",
  pick:(x,y)=>(318-y)/13,vertical:true,describe:v=>"Deine Marke liegt "+v+" cm über dem Boden.",
  paint({ctx,p,model,m}){
    trough(ctx,p,{level:target*m.range(.3,2.7),mark:model.pos,inscription:model.done?"6 Liter":model.pos+" cm"});
  }});
exercise({decoration:false,lead:"Das zweite Gefäß ist ein stehender Quader. Seine Innenmaße am Boden sind 30 cm und 20 cm. Die Höhe beginnt bei null.",
 steps:[{tag:"Marke",title:"Markiere den Stand für 6 Liter",widget:scale,
   question:"Rechne zuerst in Kubikzentimeter um. Bestimme die Grundfläche. Ziehe dann die Linie im Gefäß auf die passende Höhe oder nutze den Regler.",
   fields:[number("v","6 Liter in Kubikzentimetern",convert(6,"l","cm³").number(),{unit:"cm³",wrong:"Ein Liter ist ein Würfel mit 10 cm Kantenlänge. Multipliziere seine drei Kantenlängen."}),
     number("area","Grundfläche",tank.base.number(),{unit:"cm²",wrong:"Wie viele Quadratzentimeter passen auf den Boden mit 30 mal 20 cm?"})],
   validate:({position=6},r)=>{
     if(r.last.pending!==-1||position===target)return;
     return "An deiner Marke wären "+tank.volume(position).mul(1000).number()+" cm³ im Gefäß. Teile das Zielvolumen durch die Fläche einer Schicht.";
   },
   hint:"Eine Schicht von 1 cm Höhe fasst 600 cm³. Wie viele Schichten passen in 6 000 cm³?",
   solution:"6 l sind 6 000 cm³. Der Boden misst 30 · 20 = 600 cm². Also liegt die Marke bei 6 000 cm³ ÷ 600 cm² = 10 cm."},
  {tag:"Rückrechnung",title:"Was bedeutet die nächste Kerbe?",paper:"linen",
   alt:"Wasserstand bei 10 cm, neue Kerbe 2 cm höher bei 12 cm. Grundfläche 600 cm².",
   paint({ctx,p}){trough(ctx,p,{level:target,mark:12,inscription:"12 cm"});},
   question:"Prüfe die 10-cm-Marke rückwärts und berechne den Inhalt bei 12 cm. Wie viele Liter fehlen noch bis dorthin?",
   fields:[number("proof","Volumen bei 10 cm",6000,{unit:"cm³",wrong:"Rechne 30 · 20 · 10. Das Ergebnis hat drei Längenfaktoren."}),
    number("full","Volumen bei 12 cm","7,2",{unit:"l",wrong:"600 · 12 liefert Kubikzentimeter. Teile erst danach durch tausend."}),
    number("gap","Zusätzlich nötig","1,2",{unit:"l",wrong:"Die neue Schicht ist nur zwei Zentimeter hoch."})],
   solution:"30 cm · 20 cm · 10 cm = 6 000 cm³. Bei 12 cm sind es 7 200 cm³ oder 7,2 l. Der Zuwachs beträgt 1,2 l."}],
 ending:"Jeder Zentimeter mehr bedeutet hier weitere 0,6 Liter. Dafür muss die waagerechte Querschnittsfläche gleich bleiben."});
