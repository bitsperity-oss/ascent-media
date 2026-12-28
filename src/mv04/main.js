import { bridge } from "../../shared/math/tasks/bridge.js";
import { number } from "../../shared/math/tasks/answer.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { productOf } from "../../shared/math/core/product.js";
import { glass } from "../../shared/math/view/vessel.js";
import { vessel } from "../../shared/math/models/water.js";
import { group,line,label,brace } from "../../shared/math/view/draw.js";

function measure(parts){
  const large=vessel("cylinder",55,288),small=vessel("cylinder",55,288/parts);
  return ({ctx,p,m,model})=>{
    const unit=288/parts, fraction=parts===6?"¼":"⅜";
    glass(ctx,{model:large,x:150,y:330,height:288,volume:large.capacity});
    for(let i=0;i<=12;i++){
      const y=330-i*24;
      line(ctx,[[94,y],[i%4?108:118,y]],p.ink,2.4);
      if(i%4===0) label(ctx,["0","½","1","1½"][i/4],69,y,{size:31,color:p.ink});
    }
    label(ctx,"Liter",150,373,{size:29,color:p.ink});
    for(let i=0;i<parts;i++){
      const a=m.stagger(i,.32,.2,.6);
      if(i>0&&a===0) continue;
      const x=385+172*(1-a);
      // One horizontal lane per portion. A later glass must not pass
      // through its predecessors or give a count before it has landed.
      const y=330-unit*i;
      group(ctx,{opacity:i===0?1:a},()=>{
        glass(ctx,{model:small,x,y,height:unit,volume:small.capacity,flat:true});
        line(ctx,[[210,y-unit],[x-58,y-unit]],p.mark,2,[7,6]);
        if(i===0) label(ctx,fraction+" l",x,370,{size:32,color:p.mark});
        if(a===1) label(ctx,i+1,x,y-unit/2,{size:26,color:p.ink});
      });
    }
    group(ctx,{opacity:m.range(2.42,3.15)},()=>{
      brace(ctx,330,440,23,-12,p.mark,2.5);
      label(ctx,"1½ l",591,110,{color:p.ink,size:46,face:"Fraunces"});
      label(ctx,"÷ "+fraction+" l",591,171,{color:p.ink,size:40,face:"Fraunces"});
      line(ctx,[[512,210],[670,210]],p.mark,3);
      label(ctx,model.done?parts+" Portionen":"?",591,257,{color:p.mark,size:34});
    });
  };
}
bridge({lead:"Kanne und Glas haben denselben geraden Querschnitt.",decoration:false,
  first:{title:"In Viertellitern",question:"Ein Glas fasst ¼ l. Wie viele volle Gläser erhältst du aus 1½ l? Rechne ohne Rest.",
    fields:[number("cups","Anzahl der Gläser",6,{wrong:"Multiplizieren mit ¼ gäbe den vierten Teil der Kanne. Gesucht ist, wie oft ¼ l in die Kanne passt."})],
    paint:measure(6),paper:"tide",alt:"Eine Kanne mit anderthalb Litern und ein volles Viertelliterglas bilden die Maßstäbe.",
    explain:"Lege Viertelliterhöhen lückenlos vom Boden bis zur Fülllinie an. Bis zu einem Liter sind es vier Höhen, darüber noch zwei.",
    hint:"Zähle vier Viertel für den ganzen Liter und dann die Viertel im halben Liter.",
    solution:"1½ l = 6/4 l. Also (6/4) ÷ (1/4) = 6. Die Liter kürzen sich. Mit jeder Einheit misst du vier Portionen. Deshalb hat Teilen durch ¼ dieselbe Wirkung wie Malnehmen mit 4."},
  retry:{title:"Jetzt in Achteln",question:"Ein anderes Glas fasst ⅜ l. Wie viele volle Gläser füllen die Kanne mit 1½ l? Berechne zur Probe den Inhalt dieser Gläser zusammen.",
    fields:[number("cups","Zahl der Gläser",4,{wrong:"Die Kanne fasst zwölf Achtel. Wie viele Gruppen zu drei Achteln werden daraus?"}),
      number("back","Probe als Produkt","3/2",{unit:"l",placeholder:"Anzahl · Inhalt",check:s=>{
        if(!polynomial(s)[0].equals(polynomial("3/2")[0])) return "Multipliziere deine Anzahl mit 3/8 l.";
        return productOf(s,4,"3/8")||"Das Ergebnis stimmt. Schreibe mit einem Malzeichen genau die beiden Faktoren Anzahl und Inhalt pro Glas.";
      }})],
    paint:measure(4),paper:"linen",alt:"Dasselbe Gefäß mit 1,5 Litern. Ein Glas fasst jetzt drei Achtelliter.",explain:"Das Glas entspricht drei kleinen Teilstrichen. Vier solche Höhen erreichen die obere Marke.",
    hint:"Schreibe auch 1½ als Bruch mit Nenner 8. Bilde dann Gruppen mit je drei Teilen.",
    solution:"(12/8) ÷ (3/8) = 12 ÷ 3 = 4. Die Gegenrechnung lautet 4 · (3/8 l) = 12/8 l = 1,5 l."},
  ending:"Das größere Glas führt zur kleineren Anzahl. Der Gesamtinhalt hat sich nicht geändert."});
