import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { book } from "../../shared/math/view/book.js";
import { label } from "../../shared/math/view/draw.js";

const whole=(text,min)=>{
  const x=polynomial(text)[0];
  return x.d===1n&&x.n>=BigInt(min)?x:null;
};
const f=n=>n.mul(n).add(n).add(11);
const factor=(id,name)=>number(id,name,null,{check:text=>!!whole(text,2)||"Ein echter Faktor muss hier eine ganze Zahl größer als 1 sein."});
function given(v,key,min=0){
  try{return whole(v[key]??"",min);}catch{return null;}
}
exercise({decoration:false,
  lead:"Vermutung für n = 0, 1, 2, … Die Zahl f(n) = n² + n + 11 ist immer eine Primzahl. Die ersten zehn Werte sind tatsächlich prim.",
  steps:[{title:"Ein einziger Gegenfall",tag:"Widerlegen",
    question:"Wähle n und gib f(n) als Produkt zweier ganzer Zahlen a und b größer als 1 an. Du kannst einen Wert ausrechnen oder als Term eingeben.",
    alt:"Die Eingaben 0 bis 9 liefern die Primzahlen 11, 13, 17, 23, 31, 41, 53, 67, 83 und 101.",paper:"linen",
    paint({ctx,p,model}){
      notation(ctx,p,["f(n) =",pow("n",2),"+ n + 11"],380,56,{size:41});
      for(let j=0;j<2;j++){
        const xs=Array.from({length:5},(_,i)=>i+j*5);
        book(ctx,p,[["n",...xs],["f(n)",...xs.map(n=>n*n+n+11)]],{weights:[1.3,1,1,1,1,1],y:98+j*120,h:50,size:26});
      }
      const v=model.values;
      label(ctx,model.done?"f("+given(v,"n")+") = "+given(v,"a")+" · "+given(v,"b"):"Für alle weiteren n?",380,362,{size:30,max:703,color:p.mark});
    },
    fields:[number("n","Dein n",null,{check:text=>!!whole(text,0)||"Verwende eine ganze Zahl ab 0."}),
      number("value","Wert f(n)",null,{check(text,v){
        const n=given(v,"n");
        return n?polynomial(text)[0].equals(f(n))||"Setze genau dein n in n² + n + 11 ein.":"Gib zuerst ein zulässiges n an.";
      }}),
      factor("a","Faktor a"),factor("b","Faktor b")],
    validate(v,record){
      if(record.last.pending>=0)return null;
      return given(v,"a").mul(given(v,"b")).equals(given(v,"value"))?null:"Das Produkt deiner Faktoren ist nicht der angegebene Funktionswert. Prüfe die Zerlegung oder versuche ein anderes n.";
    },
    hint:"Schreibe f(n) als n(n + 1) + 11. Wann ist einer der beiden aufeinanderfolgenden Faktoren gleich 11?",
    solution:"Für n = 10 erhalten wir 100 + 10 + 11 = 121 = 11 · 11. Auch n = 11 mit 143 = 11 · 13 funktioniert. Jeder passende Gegenfall widerlegt die Vermutung."},
    {title:"Was folgt daraus?",tag:"Logik",question:"Kreuze die genaue Verneinung der ursprünglichen Vermutung an.",
      fields:[choice("scope","Es gilt nun sicher",{none:"Für kein natürliches n ist f(n) prim.",some:"Für mindestens ein natürliches n ist f(n) nicht prim.",late:"Ab n = 10 sind sämtliche Werte zusammengesetzt."},"some",{wrong:"Eine Zerlegung entscheidet über den einen gewählten Wert. Über alle späteren Werte sagt sie allein nichts."})],
      hint:"Die Verneinung wechselt vom Allquantor zum Existenzquantor und kehrt die Bedingung um.",
      solution:"Ein n mit zusammengesetztem f(n) genügt. Die ersten Werte bleiben prim. Um alle Werte ab einer Grenze zu beurteilen, bräuchte man ein zusätzliches Argument."}
  ]
});
