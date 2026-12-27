import { schoolPolynomial } from "../models/polynomial.js";
import { number } from "./answer.js";
import { Fraction } from "../core/numbers.js";

const asQ=v=>v instanceof Fraction?v:Fraction.decimal(v);
const print=x=>String(x).replace("-","−").replace(".",",");
// Attribute a failing condition without guessing a single canonical
// expression. Expanded, factored and partially factored forms all work.
export function polynomialWith(id,label,{zeros=[],values=[],degree,lead,variable="x",name="f"}={}){
  if(!zeros.length&&!values.length&&degree==null&&lead==null)throw Error("Mindestens eine Bedingung angeben");
  return number(id,label,null,{check:raw=>{
    let x=raw;
    if(raw.includes("=")){
      const [left,right,...extra]=raw.split("=");
      if(extra.length||!["y",name+"("+variable+")"].includes(left.replaceAll(" ","")))throw SyntaxError("Stelle die Funktion allein auf die linke Seite.");
      x=right;
    }
    const f=schoolPolynomial(x,variable);
    if(f.degree==null)return "Das Nullpolynom hat keinen endlichen Grad und keine isolierten Nullstellen.";
    for(const [a,count] of zeros){
      const k=f.multiplicity(a);
      if(!k)return "Für "+variable+" = "+print(a)+" verschwindet dein Term noch nicht. Prüfe das Vorzeichen in der Klammer.";
      if(count!==undefined&&count!==k)return "Die Nullstelle bei "+print(a)+" ist in deinem Term "+k+"-fach. Prüfe die geforderte Vielfachheit und den Grad.";
    }
    for(const [a,b] of values)if(!f.exact(a).equals(asQ(b)))
      return "Dein Term liefert bei "+variable+" = "+print(a)+" noch nicht den Wert "+print(b)+".";
    if(lead!=null&&!f.lead.equals(asQ(lead)))return "Der Koeffizient der höchsten Potenz ist "+print(f.lead)+". Prüfe den Vorfaktor.";
    if(degree!=null&&f.degree!==degree)return "Dein Polynom hat Grad "+f.degree+". Welche Faktoren sind wirklich erforderlich?";
    return true;
  }});
}
