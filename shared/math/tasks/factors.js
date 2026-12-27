import { equivalent,polynomial } from "../core/expression.js";
import { term } from "./answer.js";

// Equivalence and the requested form are distinct. At each top-level
// product or integral power, check that every variable factor is linear.
// The polynomial parser validates syntax and limits the work before this walk.
export function linearProduct(text,variable="x"){
  const normal=polynomial(text,variable);
  if(normal.length<3)return false;
  function split(raw){
    const s=raw.replace(/^[+-]+/,"");
    if(polynomial(s,variable).length<=2)return true;
    let depth=0,from=0;
    const factors=[];
    for(let i=0;i<s.length;i++){
      const c=s[i];
      if(!depth){
        if((c==="+"||c==="-")&&i>from)return false;
        if(c==="*"||c==="/"){
          factors.push(s.slice(from,i));from=i+1;
        }else if(i>from&&(c==="("||c===variable)&&!/[+\-]/.test(s[i-1])){
          factors.push(s.slice(from,i));from=i;
        }
      }
      if(c==="(")depth++;
      if(c===")")depth--;
    }
    if(factors.length)return [...factors,s.slice(from)].every(split);
    if(s.startsWith("(")&&s.endsWith(")"))return split(s.slice(1,-1));
    const base=s.replace(/\^\d+$/,"");
    if(base!==s)return split(base);
    return false;
  }
  return split(text.replace(/\s+/g,"").replaceAll("−","-").replace(/[·⋅×]/g,"*").replace(/[÷:]/g,"/")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>"^"+[...s].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("")));
}
export function factored(id,label,variable,answer,{wrong,...options}={}){
  return term(id,label,variable,answer,{...options,check:(s,v)=>{
    if(!equivalent(s,answer,variable))return typeof wrong==="function"?wrong(s,v):wrong??"Multipliziere zur Probe wieder aus.";
    if(!linearProduct(s,variable))return "Der Wert stimmt. Schreibe ihn jetzt als Produkt linearer Faktoren oder als Potenz eines solchen Faktors.";
    return true;
  }});
}
