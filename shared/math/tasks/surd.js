import { number } from "./answer.js";
import { readSurd,sameSurd } from "../core/surd.js";

export function exactRoot(id,label,wanted,{wrong,...options}={}){
  const target=typeof wanted==="string"?readSurd(wanted):wanted;
  return number(id,label,null,{...options,check:value=>{
    const guess=readSurd(value);
    if(sameSurd(guess,target))return true;
    if(target.sign&&!guess.sign&&/[.,]/.test(value))return "Ein gerundeter Wert reicht hier nicht. Schreibe die Wurzel mit √ oder sqrt(…).";
    return wrong??"Prüfe die Verschiebung und das Vorzeichen der Wurzel.";
  }});
}
