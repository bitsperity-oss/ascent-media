import { Fraction } from "../core/numbers.js";
import { OutsideGrammar,polynomial,valueOfTerm } from "../core/expression.js";

// A single previous-row reference, copied relatively. Never execute input.
// The recurrence is compared by coefficients, not just at the initial state.
export function copyRule(raw,ref="B2",parse=polynomialRule){
  if(!/^[A-Z][1-9]\d*$/.test(ref))throw Error("Zelladresse fehlt");
  const source=raw.trim().replace(/^=/,"").trim().toUpperCase();
  if(source.length>140)throw new OutsideGrammar("Bitte kürze die Formel.");
  const parts=source.split(/(\$?[A-Z]+\$?\d+)/u);
  const target=ref.replace(/\d+$/,"");
  const row=Number(ref.slice(1));
  if(!source||parts.length===1)throw new SyntaxError("Verwende den vorigen Stand aus "+ref+".");
  for(const [i,t] of parts.entries()){
    if(i%2){
      if(t.includes("$"+row))throw new SyntaxError("Lass die Zeilennummer beim Kopieren mitwandern.");
      if(t!==ref&&t!=="$"+ref)throw new SyntaxError("Die Vorgängerzelle für diese Formel ist "+ref+".");
    }else if(/[\p{Letter}$]/u.test(t))throw new SyntaxError("Nur Zahlen, Rechenzeichen und "+ref+" sind hier vorgesehen.");
  }
  const expanded=parts.map((s,i)=>i%2?"x":s).join("")
    .replace(/(\d+(?:[.,]\d+)?|[.,]\d+)\s*%/g,"($1/100)");
  const calculation=parse(expanded);
  function next(value){
    const y=calculation.next(Fraction.from(value));
    if(String(y.n).length>145||String(y.d).length>145||Math.abs(y.number())>1e12)
      throw new OutsideGrammar("Der Wert ist zu groß für dieses Tabellenblatt. Prüfe deinen Faktor.");
    return y;
  }
  function at(i){
    if(!Number.isSafeInteger(i)||i<0||i>9999)throw RangeError("Zeile außerhalb der Tabelle");
    return "="+parts.map((s,j)=>j%2?(s.startsWith("$")?"$":"")+target+(row+i):s).join("");
  }
  return {at,next,matches:calculation.matches};
}
function polynomialRule(expanded){
  const coefficients=polynomial(expanded,"x");
  function matches(expected){
    const p=Array.isArray(expected)?expected:polynomial(expected,"x");
    return p.length===coefficients.length&&p.every((v,i)=>coefficients[i].equals(v));
  }
  return {next:value=>valueOfTerm(coefficients,value),matches};
}
export function fill(raw,initial,n,ref,parse){
  if(!Number.isSafeInteger(n)||n<1||n>250)throw RangeError("Zeilenzahl prüfen");
  const rule=copyRule(raw,ref,parse);
  const rows=[{value:Fraction.from(initial),formula:""}];
  for(let i=0;i<n;i++)rows.push({value:rule.next(rows.at(-1).value),formula:rule.at(i)});
  return {rule,rows};
}
