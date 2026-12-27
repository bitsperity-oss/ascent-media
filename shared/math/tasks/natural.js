import { factors } from "../models/groups.js";
import { polynomial } from "../core/expression.js";
import { number } from "./answer.js";

// An answer can have the correct value but still fail the requested factorization.
// Limit the school notation explicitly and allow any order and repeated powers.
export function primeProduct(id,label,target){
  const wanted=factors(target);
  if(!wanted.length)throw new RangeError("Kein Primfaktor für 1");
  return number(id,label,target,{placeholder:"Malpunkte oder Potenzen",check:raw=>{
    const value=polynomial(raw)[0];
    if(!value.equals(target))return "Prüfe durch Multiplizieren. Das Produkt muss "+target+" ergeben.";
    const pieces=raw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>"^"+[...s].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""))
      .replace(/\s/g,"").split(/[·×⋅*]/);
    for(const piece of pieces){
      const pair=/^(\d+)(?:\^(\d+))?$/.exec(piece);
      if(!pair||pair[2]!==undefined&&Number(pair[2])===0)
        return "Der Wert stimmt. Schreibe einzelne Primzahlen mit Malzeichen oder positiven Exponenten, ohne Klammern.";
      const n=Number(pair[1]);
      if(n===1)return "1 ist keine Primzahl. Lass diesen Faktor weg.";
      if(!wanted.includes(n))return "Der Wert stimmt, aber "+n+" ist noch keine Primzahl. Teile diesen Faktor weiter.";
    }
    return true;
  }});
}
export function whole(text,min=1,max=1000){
  if(text==null||text==="")return null;
  try {
    const x=polynomial(String(text))[0];
    if(x.d!==1n||x.n<min||x.n>max)return null;
    return Number(x.n);
  }catch{return null;}
}
