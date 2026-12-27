import { number } from "./answer.js";
import { polynomial } from "../core/expression.js";
import { Fraction } from "../core/numbers.js";

// The learner supplies a witness. Domain, actual image and discrepancy
// with the asserted rule are checked independently, using exact fractions.
export function counterexample({actual,claim,key="input",output="image",
  inputLabel="Deine Zahl",outputLabel="Wert bei deiner Zahl",outside,agree,wrong}){
  function inspect(raw){
    const x=polynomial(raw)[0],a=actual(x),b=claim(x);
    if(a==null||b==null)return {x,allowed:false};
    const image=Fraction.from(a);
    return {x,allowed:true,image,other:Fraction.from(b),different:!image.equals(b)};
  }
  function read(values){
    try{return inspect(values[key]??"");}
    catch{return undefined;}
  }
  const fields=[
    number(key,inputLabel,null,{check:raw=>{
      const w=inspect(raw);
      if(!w.allowed)return outside??"Diese Eingabe liegt außerhalb des Definitionsbereichs.";
      if(!w.different)return agree??"Beide Seiten ergeben hier denselben Wert. Suche eine andere Eingabe.";
      return true;
    }}),
    number(output,outputLabel,null,{check:(raw,values)=>{
      const w=read(values);
      if(!w?.allowed)return "Wähle zuerst eine erlaubte Eingabe.";
      return polynomial(raw)[0].equals(w.image)||(wrong??"Rechne mit deiner gewählten Zahl nach.");
    }})
  ];
  return {fields,read};
}
