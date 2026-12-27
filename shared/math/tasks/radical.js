import { polynomial,OutsideGrammar } from "../core/expression.js";
import { number } from "./answer.js";
import { Fraction as Q } from "../core/numbers.js";
// A single real radical with a rational coefficient. Require explicit
// multiplication after a fractional coefficient to avoid a/b√c ambiguity.
export function readRadical(raw){
  const source=raw.trim().replaceAll("−","-").replace(/[·⋅×]/g,"*")
    .replace(/sqrt|wurzel/gi,"√");
  if(source.length>160)throw new OutsideGrammar("Bitte kürze die Eingabe.");
  const parts=source.split("√").map(s=>s.trim());
  if(parts.length===1)return {factor:polynomial(source)[0],inside:new Q(1),root:false};
  if(parts.length>2||!parts[1])throw new OutsideGrammar("Schreibe einen einzigen Wurzelterm, etwa 2√3 oder 2*sqrt(3).");
  const [a,b]=parts;
  const scale=a.replace(/\*\s*$/,"").trim();
  if(/[/÷:]/.test(a)&&!a.endsWith("*")&&!a.endsWith(")"))throw new SyntaxError("Setze einen Malpunkt vor die Wurzel.");
  if(scale&&!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+|\([^()√]*\)|\d+\s*\/\s*\d+)$/.test(scale)&&!["-","+"].includes(scale))
    throw new OutsideGrammar("Schreibe einen einzelnen Faktor vor die Wurzel.");
  if(a==="*"||/^[+-]\s*\*$/.test(a))throw new SyntaxError("Der Faktor vor dem Malpunkt fehlt.");
  const factor=new Q(1).mul(!scale||scale==="+"?1:scale==="-"?-1:polynomial(scale)[0]);
  const match=b.match(/^(?:\(([^()]*)\)|(\d+(?:[.,]\d+)?|[.,]\d+))(?:\s*\/\s*(\d+))?$/);
  if(!match)throw new OutsideGrammar("Schreibe die Zahl unter der Wurzel in Klammern, zum Beispiel sqrt(3).");
  const inside=polynomial(match[1]??match[2])[0];
  if(inside.n<0n)throw new RangeError("Unter einer reellen Quadratwurzel darf keine negative Zahl stehen.");
  return {factor:factor.div(match[3]?Q.decimal(match[3]):1),inside,root:true};
}
// Compare squares and signs first. Recognize, for example, that 3√8 has
// the right value but is not yet a fully simplified version of √72.
export function radical(id,label,outer,inner,{simplify=true,wrong,...options}={}){
  const f=Q.from(outer),r=Q.from(inner),square=f.mul(f).mul(r);
  if(r.n<0n)throw new RangeError("Negative Wurzel");
  return number(id,label,null,{...options,check:raw=>{
    const {factor,inside,root}=readRadical(raw);
    if(!factor.mul(factor).mul(inside).equals(square)||(square.n!==0n&&((factor.n<0n)!==(f.n<0n))))
      return wrong??"Prüfe das Vorzeichen und quadriere deinen Term.";
    if(simplify&&(r.equals(1)?root:!inside.equals(r)||!factor.equals(f)))
      return "Der Wert stimmt. Ziehe noch alle quadratischen Faktoren aus der Wurzel.";
    return true;
  }});
}
