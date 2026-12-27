import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { notation,parens,sub,frac } from "../../shared/math/view/notation.js";
import { line,label } from "../../shared/math/view/draw.js";

const read=s=>polynomial(s)[0];
const log=t=>[sub("log",2),parens(t)];
const exact=x=>x.d===1n?String(x):frac(String(x.n),String(x.d));
function pair(v){
  try{
    const x=read(v.u),y=read(v.v);
    return x.n>0n&&y.n>0n?{sum:x.add(y),product:x.mul(y)}:null;
  }catch{return null;}
}
const choose=s=>number(s,"Dein "+s,null,{check:raw=>read(raw).n>0n||"Für die rechte Seite muss jede einzelne Zahl positiv sein."});
function term(key,name){
  return number(key,name,null,{check:(raw,v)=>{
    const data=pair(v);
    if(!data)return "Wähle zuerst zwei positive Zahlen.";
    return read(raw).equals(data[key])||(key==="sum"?"Addiere deine beiden Zahlen.":"Die Summe zweier Logarithmen ist der Logarithmus des Produkts ihrer Argumente.");
  }});
}
exercise({decoration:false,lead:"Eine Mitschülerin vermutet für alle u, v > 0 die Regel log₂(u + v) = log₂(u) + log₂(v).",
 steps:[{tag:"Gegenbeispiel",title:"Lass die beiden Seiten auseinanderlaufen",
  question:"Wähle u und v so, dass die Behauptung scheitert. Schreibe jede Seite als einen Logarithmus. Gib nur die beiden Argumente an. Was beweist der Vergleich?",
  paper:"linen",alt:"Links steht der Logarithmus einer Summe. Rechts steht eine Summe von Logarithmen. Das Gleichheitszeichen ist offen.",
  paint({ctx,p,model}){
    notation(ctx,p,[log("u + v"),"  ?  ",log("u"),"+",log("v")],380,70,{size:35,width:687});
    line(ctx,[[67,136],[693,136]],p.grid,2.4);
    const data=model.done?pair(model.values):null;
    const a=data?exact(data.sum):"A",b=data?exact(data.product):"B";
    notation(ctx,p,log(a),177,239,{ink:p.other,size:42,width:274,height:127});
    notation(ctx,p,log(b),584,239,{ink:p.mark,size:42,width:274,height:127});
    label(ctx,data?"≠":"?",380,239,{size:46,color:p.ink});
    label(ctx,data?"Gegenbeispiel":"Argumente vergleichen",380,357,{size:30,color:p.ink,face:"Fraunces"});
  },
  fields:[choose("u"),choose("v"),term("sum","A auf der linken Seite"),term("product","B auf der rechten Seite"),
    choice("reason","Schluss",{exact:"Verschiedene positive Argumente liefern bei gleicher zulässiger Basis verschiedene Logarithmen. Ein solches Paar reicht.",many:"Ich muss alle positiven Zahlen ausprobieren.",always:"Zwei gleiche Ergebnisse bei einem Paar beweisen die Regel."},"exact",{wrong:"Eine Aussage über alle Paare ist bereits widerlegt, wenn sie bei einem einzigen erlaubten Paar nicht stimmt."})],
  validate:v=>{
    const d=pair(v);
    if(d?.sum.equals(d.product))return "Bei diesem Paar sind Summe und Produkt gleich. Es widerlegt die Aussage nicht. Wähle zum Beispiel für u die Eins und ändere die beiden Argumente entsprechend.";
  },
  hint:"Schreibe die rechte Seite mit der Produktregel zu log₂(uv) um. Bei u = v = 1 sind u + v und uv verschieden.",
  solution:"Die rechte Seite ist log₂(uv). Sobald u + v und uv verschieden sind, sind es auch ihre Logarithmen. Beispiel mit 1 und 1. Links steht log₂(2) = 1, rechts log₂(1) + log₂(1) = 0. Die Behauptung ist damit widerlegt."},
 {tag:"Zufallstreffer",title:"Wann passt die falsche Regel?",question:"Setze jetzt u = 3. Finde ein positives v, bei dem beide Seiten ausnahmsweise gleich sind. Welche Gleichung muss dazu gelten?",
  paper:"tide",alt:"Zwei Logarithmen mit den Argumenten 3 + v und 3v.",
  paint({ctx,p,model}){
    notation(ctx,p,[log("3 + v"),"=",log("3v")],380,112,{size:45,width:690});
    notation(ctx,p,model.done?["v","=",frac(3,2)]:["v","=","?"],380,274,{size:48,ink:p.mark});
  },
  fields:[number("hit","v","3/2",{wrong:"Ziehe v von beiden Seiten der Gleichung 3 + v = 3v ab."}),
    choice("why","Bedingung",{equal:"3 + v = 3v",same:"3 = v",one:"3 + v = 1"},"equal",{wrong:"Beide Logarithmen zur Basis zwei sind genau dann gleich, wenn ihre Argumente gleich sind."})],
  hint:"Die Logarithmusfunktion ist eindeutig umkehrbar. Vergleiche die Ausdrücke direkt in der Klammer.",
  solution:"3 + v = 3v ergibt 2v = 3 und damit v = 1,5. Beide Argumente werden 4,5. Dieser Treffer ändert nichts am Gegenbeispiel. Allgemein muss (u − 1)(v − 1) = 1 gelten."}]});
