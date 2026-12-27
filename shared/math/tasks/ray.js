import { number } from "./answer.js";
import { polynomial } from "../core/expression.js";

const flip={"<":">",">":"<","≤":"≥","≥":"≤"};
export function readRay(raw,variable="x"){
  const s=raw.replaceAll("<=","≤").replaceAll(">=","≥").replaceAll("⩽","≤").replaceAll("⩾","≥");
  const parts=s.split(/([<>≤≥])/u).map(x=>x.trim());
  if(parts.length!==3||!parts[0]||!parts[2]||(parts[0]===variable)===(parts[2]===variable))
    throw new SyntaxError("Stelle "+variable+" allein auf eine Seite. Verwende <, >, <= oder >=.");
  const [a,op,b]=parts;
  const bound=polynomial(a===variable?b:a)[0];
  return {op:a===variable?op:flip[op],bound};
}
export function ray(id,label,solution,{variable="x",wrongBound,wrongSide,wrongEdge}={}){
  if(solution.kind!=="ray")throw Error("Halbgerade erwartet");
  return number(id,label,null,{placeholder:"<, >, <= oder >=",check:raw=>{
    const {op,bound}=readRay(raw,variable);
    if(!bound.equals(solution.bound))return wrongBound??"Setze die Grenze ein. Sind beide Seiten dort gleich?";
    if(("<≤".includes(op))!==("<≤".includes(solution.op)))return wrongSide??"Prüfe einen Wert links und einen rechts der Grenze.";
    if(op!==solution.op)return wrongEdge??"Entscheide, ob die Grenze selbst dazugehört.";
    return true;
  }});
}
