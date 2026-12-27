import { quotientTerm } from "../core/quotient.js";
import { term } from "./answer.js";

export function rationalTerm(id,label,expected,{variable="x",exclude=[],...options}={}){
  const domain={variable,exclude};
  const reference=quotientTerm(expected,domain);
  if(reference.holes)throw Error("Definitionsbereich der Lösung prüfen");
  return term(id,label,variable,expected,{placeholder:"(Zähler)/(Nenner)",...options,
    check(text){
      const q=quotientTerm(text,domain);
      if(q.holes)return "Dein Nenner hat eine Nullstelle im geforderten Bereich. Kürzen würde diese Lücke verdecken.";
      return q.equal(reference);
    }});
}
