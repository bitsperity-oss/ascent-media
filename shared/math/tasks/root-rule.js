import { readRootRule,sameRootRule } from "../core/root-rule.js";
import { term } from "./answer.js";

export function rootRule(id,label,variable,answer,{wrong,...options}={}){
  const wanted=readRootRule(answer,variable);
  return term(id,label,variable,answer,{placeholder:"√(…) oder sqrt(…)",...options,
    check:text=>{
      const actual=readRootRule(text,variable);
      if(sameRootRule(actual,wanted))return true;
      if(!actual.endpoint.equals(wanted.endpoint)||actual.linear.n*wanted.linear.n<0n)
        return "Prüfe, wo der Radikand null wird und auf welcher Seite er positiv ist.";
      if(!actual.offset.equals(wanted.offset))return "Prüfe den Wert am Rand. Dort ist die Wurzel null.";
      if(actual.sign!==wanted.sign)return "Dein Startpunkt stimmt. Prüfe, auf welcher Seite des Startwerts die Ergebnisse liegen müssen.";
      return wrong??"Prüfe die Streckung mit einem zweiten Wertepaar.";
    }});
}
