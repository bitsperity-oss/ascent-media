import { number } from "./answer.js";
import { Fraction as Q } from "../core/numbers.js";

// The writing itself is the evidence. Use an ordinary number field
// if equivalent expressions, fractions and arithmetic should count too.
export function readDecimal(raw){
  const text=String(raw).trim();
  if(text.length>80)return;
  const match=/^([+−-]?)(\d+)[.,](\d+)$/.exec(text);
  if(!match)return;
  const [,sign,before,after]=match;
  const factor=sign==="−"||sign==="-"?-1n:1n;
  return {value:new Q(factor*BigInt(before+after),10n**BigInt(after.length)),places:after.length};
}

export function writtenDecimal(id,label,answer,{places,interval,...options}={}){
  const example=readDecimal(answer);
  if(!example||places!=null&&places!==example.places||interval&&!interval.inside(example.value))
    throw RangeError("Dezimalschreibweise und Beispiel prüfen");
  return number(id,label,answer,{placeholder:"Zahl mit Komma",...options,check(raw){
    const value=readDecimal(raw);
    if(!value)return "Schreibe die Zahl mit einem Komma und mindestens einer Ziffer auf jeder Seite.";
    if(interval?!interval.inside(value.value):!value.value.equals(example.value))return false;
    if(places!=null&&places!==value.places)return "Der Wert stimmt. Schreibe ihn mit genau "+places+" Nachkommastellen.";
    return true;
  }});
}
