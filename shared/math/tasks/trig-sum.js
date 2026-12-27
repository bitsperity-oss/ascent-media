import { trigSum } from "../core/trig-sum.js";
import { term } from "./answer.js";

export function trigTerm(id,label,expected,options={}){
  const reference=trigSum(expected);
  return term(id,label,"x",expected,{placeholder:"x, sin(x), cos(x)",...options,
    check:text=>trigSum(text)===reference});
}
