import { monomials } from "../core/formula.js";
import { Fraction } from "../core/numbers.js";
import { number } from "./answer.js";

// Reduce an affine equation to a projective row, up to a nonzero constant
// factor. A single correct example is never proof of an equation.
export function affineRow(raw,symbols){
  const pair=raw.split("=");
  if(pair.length!==2||pair.some(v=>!v.trim()))throw new SyntaxError("Schreibe eine Gleichung mit einer linken und einer rechten Seite.");
  const parts=monomials("("+pair[0]+")-("+pair[1]+")",{symbols});
  const result=Array.from({length:symbols.length+1},()=>new Fraction(0));
  for(const [powers,value] of parts){
    const degree=powers.reduce((a,b)=>a+b,0);
    if(degree>1)throw new SyntaxError("Gesucht ist eine lineare Gleichung. Überprüfe Produkte und Potenzen.");
    if(degree===0)result[symbols.length]=value.mul(-1);
    else result[powers.indexOf(1)]=value;
  }
  return result;
}
export function normalizedRow(source,symbols){
  const a=affineRow(source,symbols);
  const pivot=a.find(x=>x.n);
  if(!pivot)return "all";
  return a.map(v=>v.div(pivot)).join(" ");
}
export function equation(id,label,expected,{symbols=["x","y"],wrong,...options}={}){
  const normal=normalizedRow(expected,symbols);
  return number(id,label,null,{...options,check:(input,values)=>{
    const actual=normalizedRow(input,symbols);
    if(actual===normal)return true;
    if(actual==="all")return "Diese Gleichung gilt für alle Werte. Welche Bedingung schränkt die Wahl ein?";
    return typeof wrong==="function"?wrong(input,values):wrong??"Prüfe, welche Größen auf jeder Seite stehen.";
  }});
}
