import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { commonUnit } from "../../shared/math/tasks/common-unit.js";
import { productOf } from "../../shared/math/core/product.js";
import { strip,beaker } from "../../shared/math/view/amount.js";
import { label,brace,line,box } from "../../shared/math/view/draw.js";

function strips(a,b,subtract=false){
  return ({ctx,p,model})=>{
    const help=model.done||model.assisted;
    for(const [i,[n,d]] of [a,b].entries()){
      const y=76+i*143;
      label(ctx,n+"/"+d+" l",77,y-26,{align:"left",color:p.ink,size:30});
      strip(ctx,p,{y,amount:n/d,parts:d,fine:12,reveal:help?1:0,paint:i?p.mark:p.other});
    }
    label(ctx,subtract?"−":"+",380,182,{size:41,color:p.ink});
    if(help)label(ctx,"Feine Einteilung in Zwölftel",380,344,{color:p.ink,size:27});
  };
}
function split({ctx,p,model}){
  strip(ctx,p,{y:110,amount:.75,parts:4});
  brace(ctx,77,527,84,-20,p.mark,3);
  label(ctx,"¾ l",302,36,{size:34,color:p.ink});
  for(let i=0;i<3;i++){
    box(ctx,77+150*i,207,147,71,model.done&&i<2?p.mark:p.soft,5,p.ink);
    label(ctx,model.done?"¼ l":"?",150+150*i,243,{size:30,color:model.done&&i<2?p.paper:p.ink});
  }
  if(model.done||model.assisted)label(ctx,"Drei gleich große Portionen",301,334,{color:p.ink,size:31});
}
function serve({ctx,p,model}){
  const show=model.assisted||model.done;
  beaker(ctx,p,{x:172,y:332,w:105,unit:272,capacity:1,parts:4,refine:8,reveal:show?1:0,volume:.75});
  const count=model.done?6:1;
  for(let i=0;i<count;i++){
    beaker(ctx,p,{x:386+(i%3)*129,y:210+100*Math.floor(i/3),unit:272,w:105,capacity:.125,volume:.125,scale:false});
  }
  label(ctx,"⅛ l je Glas",514,86,{size:35,face:"Fraunces",color:p.ink});
  line(ctx,[[318,346],[690,346]],p.grid,2);
}
const result=()=>number("amount","Ergebnis","7/12",{unit:"l",wrong:"Verrechne die neuen Zähler. Die gemeinsame Teilgröße bleibt dieselbe."});
exercise({decoration:false,lead:"Für zwei Gäste bereitest du Kräuterlimonade vor. Löse jede Frage für sich.",
  steps:[{tag:"Mischen",title:"Wasser und Saft",question:"Mische 1/3 l Kräuterwasser und 1/4 l Apfelsaft. Wähle eine gemeinsame Einteilung. Wie viel ergibt das zusammen?",
    paint:strips([1,3],[1,4]),paper:"tide",alt:"Ein Drittel und ein Viertel auf zwei gleich langen Literstreifen.",
    fields:[...commonUnit([1,3],[1,4]),result()],
    hint:"Sowohl Drittel als auch Viertel lassen sich in Zwölftel unterteilen. Du kannst auch mit Vierundzwanzigsteln arbeiten.",
    solution:"1/3 + 1/4 = 4/12 + 3/12 = 7/12. Es sind 7/12 l, etwas mehr als ein halber Liter."},
    {tag:"Abgießen",title:"Ein Rest zum Aufheben",question:"Von 3/4 l gießt du 1/6 l ab. Zeige die gemeinsame Teilung und bestimme den Rest.",
     paint:strips([3,4],[1,6],true),paper:"linen",alt:"Drei Viertelliter vor dem Abgießen, ein Sechstelliter wird weggenommen.",
     fields:[...commonUnit([3,4],[1,6]),result()],
     hint:"Suche ein gemeinsames Vielfaches von vier und sechs. Ziehe nur gleich große Teile voneinander ab.",
     solution:"3/4 − 1/6 = 9/12 − 2/12 = 7/12. Trotz anderer Ausgangsmengen und anderer Rechenart bleiben wieder 7/12 l."},
    {tag:"Anteil",title:"Zwei von drei Portionen",question:"Für zwei Gäste brauchst du 2/3 von 3/4 l. Wie groß ist ein Drittel des Vorrats und wie viel bekommen beide zusammen?",
     paint:split,paper:"meadow",alt:"Drei Viertel eines Liters über drei gleichen Portionsfeldern.",
     fields:[number("one","Ein Drittel des Vorrats","1/4",{unit:"l",wrong:"Teile drei Viertel in drei gleich große Portionen. Jede besteht aus genau einem Viertel."}),
       number("both","Zwei Drittel des Vorrats","1/2",{unit:"l",wrong:"Nimm zwei deiner einzelnen Portionen."})],
     hint:"Der Vorrat ist das Ganze für die Aufteilung. Er umfasst nur drei Viertelliter.",
     solution:"Ein Drittel von drei Vierteln ist ein Viertel. Zwei Portionen sind 2/4 l = 1/2 l. Als Produkt (2/3) · (3/4) = 6/12 = 1/2."},
    {tag:"Ausschenken",title:"Kleine Probiergläser",question:"Verteile 3/4 l auf Gläser zu je 1/8 l. Wie viele volle Gläser sind das? Schreibe die Probe als Anzahl mal Glasinhalt.",
     paint:serve,paper:"tide",alt:"Drei Viertel eines Liters in der Kanne. Ein Probierglas misst ein Achtel Liter.",
     fields:[number("cups","Volle Gläser",6,{wrong:"Schreibe 3/4 als Achtel. Für jedes Achtel reicht es zu einem Glas."}),
       number("proof","Probe als Produkt","3/4",{unit:"l",check:s=>productOf(s,6,"1/8")||"Zeige beide Faktoren mit einem Malpunkt oder *. Die gesamte Menge muss wieder 3/4 l sein."})],
     hint:"In jedem Viertelliter stecken zwei Achtelliter.",
     solution:"3/4 l = 6/8 l. Sechs volle Gläser ergeben zusammen 6 · (1/8 l) = 3/4 l."}],
  ending:"Beim Anteil war die Antwort eine Menge in Litern. Beim Messen in Probiergläsern war sie eine Anzahl."});
