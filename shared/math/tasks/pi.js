import { equivalent } from "../core/expression.js";
import { term } from "./answer.js";

// Treat pi symbolically. A decimal rounded to a few places cannot
// accidentally pass as an exact multiple. No special keyboard is needed.
export function piTerm(id,label,expected,options={}){
  return term(id,label,"π",expected,{placeholder:"π oder pi",...options,
    check:text=>equivalent(text.replace(/pi/gi,"π"),String(expected),"π")});
}
