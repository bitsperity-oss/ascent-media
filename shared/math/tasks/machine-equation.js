import { equivalent,polynomial,valueOfTerm } from "../core/expression.js";
import { number } from "./answer.js";

// A model and its measured output, before solving for the input.
// Sides commute. Rewriting either side is fine. A correct solution
// alone is separate evidence and cannot replace the original rule.
export function machineEquation(id,label,rule,target,{variable="x",wrong,...options}={}){
  const to=String(target),r=polynomial(rule,variable),goal=polynomial(to)[0];
  if(r.length!==2)throw RangeError("Eine nicht konstante lineare Maschine angeben");
  const solution=goal.add(r[0].mul(-1)).div(r[1]);
  return number(id,label,null,{placeholder:"… = …",...options,check(raw){
    const sides=raw.split("=").map(x=>x.trim());
    if(sides.length!==2||sides.some(x=>!x))throw new SyntaxError("Schreibe genau zwei Seiten mit einem Gleichheitszeichen dazwischen.");
    const [a,b]=sides.map(x=>polynomial(x,variable));
    for(const [left,right] of [sides,[sides[1],sides[0]]]){
      if(equivalent(left,rule,variable)&&equivalent(right,to,variable))return true;
    }
    if(a.length===b.length&&a.every((x,i)=>x.equals(b[i])))return "Diese Gleichung gilt immer. Setze den Term der Maschine mit der vorgegebenen Ausgabe gleich.";
    if(a.length<=2&&b.length<=2&&valueOfTerm(a,solution).equals(valueOfTerm(b,solution)))
      return "Der Startwert passt. Schreibe noch die ursprüngliche Gleichung mit der ganzen Rechenvorschrift auf einer Seite und der Ausgabe auf der anderen.";
    return wrong??"Lies die Eingabe und die Rechenschritte in der angegebenen Reihenfolge.";
  }});
}
