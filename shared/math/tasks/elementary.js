import { elementary } from "../core/elementary.js";
import { term } from "./answer.js";

export function elementaryTerm(id,label,expected,{variable="x",...options}={}){
  const key=elementary(expected,variable);
  return term(id,label,variable,expected,{placeholder:"e^"+variable+", exp(…), sin(…), cos(…)",...options,
    check:text=>elementary(text,variable)===key});
}
