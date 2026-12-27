import { polynomial } from "../core/expression.js";
import { number } from "./answer.js";

// The decimal comma always belongs to a number. The list separator is explicit.
export function readSet(raw,domain="Q"){
  let s=raw.trim().replace(/^[Ll]\s*=\s*/u,"");
  if(!s||s.length>160)throw new SyntaxError("Bitte die Lösungsmenge angeben.");
  if(/^(?:∅|Ø|\{\s*\}|leer(?:e menge)?|keine(?: lösung(?:en)?)?)$/iu.test(s))return {kind:"empty"};
  if(/^(?:alle|grundmenge|alle zahlen)$/iu.test(s))return {kind:"all",domain};
  for(const [name,r] of [["Q",/^(?:Q|ℚ|alle rationalen zahlen)$/iu],["R",/^(?:R|ℝ|alle reellen zahlen)$/iu]]){
    if(r.test(s))return {kind:"all",domain:name};
  }
  if(s.startsWith("{")&&s.endsWith("}"))s=s.slice(1,-1);
  if(/[{}]/.test(s))throw new SyntaxError("Prüfe die Mengenklammern.");
  const parts=s.split(";");
  if(parts.length>16)throw new SyntaxError("Zu viele Werte für dieses Feld.");
  const values=parts.map(part=>String(polynomial(part.trim().replace(/^x\s*=\s*/iu,""))[0]));
  return {kind:"finite",values:[...new Set(values)].sort()};
}

export function solutionSet(id,label,solution,{domain="Q",wrong,...options}={}){
  const wanted=Array.isArray(solution)?readSet("{"+solution.join(";")+"}",domain):
    solution.kind==="point"?readSet(String(solution.bound),domain):{kind:solution.kind,domain};
  if(!["finite","all","empty"].includes(wanted.kind))throw Error("Diskrete Lösungsmenge erwartet");
  return number(id,label,null,{...options,check:s=>{
    const a=readSet(s,domain);
    if(a.kind==="all"&&a.domain!==domain)return "Die Grundmenge dieser Aufgabe ist "+domain+".";
    if(a.kind===wanted.kind&&(a.kind!=="finite"||a.values.join(";")===wanted.values.join(";")))return true;
    if(a.kind==="finite"&&a.values.length===1&&a.values[0]==="0"&&wanted.kind==="empty")
      return "0 ist ein einzelner Zahlenwert. Für die leere Menge schreibe „leer“.";
    return wrong??"Prüfe, welche Werte die Ausgangsgleichung erfüllen.";
  }});
}
