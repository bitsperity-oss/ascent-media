import { exercise } from "../../shared/math/tasks/exercise.js";
import { segment } from "../../shared/math/tasks/segment.js";
import { number } from "../../shared/math/tasks/answer.js";
import { linear } from "../../shared/math/models/linear.js";
import { solutionRange,commonRange,interval } from "../../shared/math/models/interval.js";
import { beaker } from "../../shared/math/view/amount.js";
import { line,box,label } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";

const sky=landscape(),eq=linear("8+3t","≤","29","t");
const allowed=commonRange(interval(0,null),solutionRange(eq.solution));
const window=segment({min:-2,max:10,from:1,to:5,expected:allowed,unit:"min",
  labelLeft:"A · Start",labelRight:"B · Ende",y:282,
  alt:"Zeitachse von minus zwei bis zehn Minuten. Die Randwerte legst du mit A und B fest.",
  leftHint:"Bei t = 0 sind erst 8 l im Fass. Darf dieser Start dazugehören?",
  rightHint:"Genau voll ist noch nicht übergelaufen. Erst der nächste Tropfen ist zu viel.",
  wrongLeft:"Die Beobachtung beginnt beim ersten Tropfen. Auch der Start mit acht Litern ist erlaubt.",
  wrongRight:"Bis zum Rand fehlen 29 − 8 Liter. Wie viele Minuten braucht der Regen dafür?",
  paint({ctx,p,model}){
    const t=model.positions.b,amount=8+3*t;
    sky(ctx,760,190,"lake",84);
    for(let i=0;i<60;i++){
      const x=(i*111)%780,y=(i*67)%152;
      line(ctx,[[x,y],[x-3,y+14]],"#fefffb95",2);
    }
    box(ctx,12,10,736,169,"#f7f6e8cd",21);
    beaker(ctx,p,{x:196,y:164,unit:4.55,capacity:29,markers:[0,8,29],parts:.2,w:157,
      volume:t<0?8:Math.min(amount,29),size:23});
    label(ctx,"Bei B = "+t+" min",496,56,{color:p.ink,size:30});
    const message=t<0?"vor dem Start":amount>29?amount+" l mit Überlauf":amount+" l im Fass";
    label(ctx,message,496,121,{color:p.other,size:34,max:411});
  }});
exercise({decoration:false,lead:"Ein Fass fasst 29 l und enthält schon 8 l. Vom Start an fließen gleichmäßig 3 l pro Minute hinein.",
 steps:[{title:"Wann passt der Regen noch hinein?",question:"Markiere auf der Zeitachse alle Zeiten ab Beginn, zu denen noch nichts übergelaufen ist. Lege für beide Grenzen fest, ob sie dazugehören. Prüfe deinen letzten Zeitpunkt mit dem Inhalt nach einer weiteren Minute.",
  widget:window.widget,validate:window.validate,fields:[...window.fields,
    number("extra","Übergelaufen nach einer weiteren Minute",3,{unit:"l",wrong:"Die letzte zulässige Zeit füllt das Fass genau. Was kommt danach noch in einer Minute hinzu?"})],
  hint:"t ist die Zeit seit Beginn. Löse 8 + 3t ≤ 29. Denke auch an t ≥ 0. Volle Punkte schließen die Grenze ein.",
  solution:"Es sind noch 21 l frei. Bei 3 l/min reicht das für 7 min. Wegen t ≥ 0 und 8 + 3t ≤ 29 gilt 0 ≤ t ≤ 7. Beide Grenzen sind enthalten. Nach 8 min sind 32 l zusammengekommen. Davon sind 3 l übergelaufen."}],
 ending:"Auch 6,9 min sind erlaubt. Die Linie zwischen den beiden Punkten steht für alle Zwischenzeiten."});
