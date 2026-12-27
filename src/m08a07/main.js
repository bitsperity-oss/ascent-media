import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { seedSack,cereal } from "../../shared/math/material/grain.js";
import { bench } from "../../shared/math/material/bench.js";
import { ledger } from "../../shared/math/models/balance.js";
import { book } from "../../shared/math/view/book.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,box } from "../../shared/math/view/draw.js";
const windowSill=bench("dawn");
function season(initial,rate,deposit,tag){
  const [a,b]=ledger({initial,rate,deposit,periods:2});
  const kg=v=>decimal(v.number())+" kg";
  return {tag,title:tag==="Ernte"?"Was steht im Lager?":"Zweite Saatgutbank",
    question:"Start mit "+initial+" kg. Nach jeder Aussaat kehren "+rate+" % mehr zurück als ausgesät wurden. Danach kommen zusätzlich "+deposit+" kg dazu. Der ganze neue Vorrat wird wieder ausgesät.",
    alt:"Ein Sack steht für den Anfangsvorrat, ein zweiter für die Zugabe nach jeder Ernte.",paper:"meadow",
    paint({ctx,p,model}){
      if(!model.done){
        windowSill(ctx,()=>{
          seedSack(ctx,263,331,{text:initial+" kg"});
          seedSack(ctx,515,335,{scale:.77,text:"+"+deposit+" kg"});
          for(let i=0;i<15;i++)cereal(ctx,355+i*9,350+13*Math.sin(i),8,.9*i);
          box(ctx,397,63,273,48,"#153f39",14);
          label(ctx,"nach der Ernte",534,87,{color:"#fff9df",size:28});
        });
      }else{
        book(ctx,p,[["Runde","Rückgabe","danach","Vorrat"],...[a,b].map(r=>[r.period,kg(r.subtotal),"+"+kg(r.transfer),kg(r.value)])],
          {weights:[.75,1.22,1,1.15],y:50,h:74,active:(i,j)=>i===1&&j===3});
        label(ctx,kg(a.value)+" · "+decimal(1+rate/100)+" + "+deposit+" kg = "+kg(b.value),380,332,{color:p.mark,size:32});
      }
    },
    fields:[number("one","Nach der ersten Zugabe",String(a.value),{unit:"kg",wrong:"Prüfe, wann die zusätzliche Menge zur Ernte kommt."}),
      number("two","Nach der zweiten Zugabe",String(b.value),{unit:"kg",wrong:"Welche Saatgutmenge wurde beim zweiten Mal ausgesät?"})],
    hint:"Neuer Vorrat = "+decimal(1+rate/100)+" mal alter Vorrat + "+deposit+" kg. Ab welcher Ernte wächst die erste Zugabe mit?",
    solution:"Aus "+initial+" kg werden "+kg(a.subtotal)+", dann "+kg(a.value)+". Erst bei der zweiten Aussaat ist die erste Zugabe dabei. Die Rückgabe beträgt "+kg(b.subtotal)+", dazu kommen "+deposit+" kg. Im Lager stehen "+kg(b.value)+"."};
}
exercise({decoration:false,lead:"Rechne in Kilogramm. Jede Runde endet nach der Zugabe.",
 steps:[season(100,10,5,"Ernte"),season(80,25,4,"Gegenprobe")],
 ending:"Die zweite Rechnung hat andere Zahlen. Die Reihenfolge der beiden Schritte ist gleich geblieben."});
