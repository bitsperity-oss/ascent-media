import { elementary } from "../core/elementary.js";
import { number,term } from "./answer.js";

export function primitiveTerm(id,label,expected,{variable="x",...options}={}){
  const normal=raw=>elementary(raw,variable,{primitive:true});
  const key=normal(expected);
  return term(id,label,variable,expected,{placeholder:"Stammfunktion, auch mit + C",...options,
    check:text=>normal(text)===key});
}
export function endpointValue(id,label,expected,options={}){
  const key=elementary(expected,"π");
  return number(id,label,expected,{placeholder:"Exakter Wert, π auch als pi",...options,
    check:text=>elementary(text,"π")===key});
}
