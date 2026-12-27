import { formula } from "../core/formula.js";
import { number } from "./answer.js";

export function expression(id,label,expected,{symbols,nonzero,subject,wrong,...options}){
  const domain={symbols,nonzero};
  const normal=formula(expected,domain);
  return number(id,label,null,{...options,check:(input,values)=>{
    let term=input;
    if(subject&&input.includes("=")){
      const parts=input.split("=").map(v=>v.trim());
      if(parts.length!==2||!parts.includes(subject))throw new SyntaxError("Stelle "+subject+" allein auf eine Seite.");
      term=parts[0]===subject?parts[1]:parts[0];
    }
    return formula(term,domain)===normal||(typeof wrong==="function"?wrong(input,values):wrong??"Prüfe die Umformung.");
  }});
}
