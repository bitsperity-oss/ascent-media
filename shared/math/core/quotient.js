import { schoolPolynomial } from "../models/polynomial.js";
import { realZeros } from "../models/real-zeros.js";
import { Fraction as Q } from "./numbers.js";
import { OutsideGrammar } from "./expression.js";

// One rational function in quotient form. Use the existing polynomial
// grammar separately on both sides. Check domain BEFORE multiplying
// across, as equal products alone do not rule out an extra hole.
function split(text){
  let s=text.trim().replace(/[÷:]/gu,"/");
  if(s.length>160)throw new OutsideGrammar("Bitte kürze die Eingabe.");
  for(;;){
    let depth=0,bar=-1,outer=s.startsWith("("),operator=false;
    for(let i=0;i<s.length;i++){
      const c=s[i];
      if(c==="(")depth++;
      if(c===")")depth--;
      if(depth<0)throw new SyntaxError("Öffnende Klammer fehlt.");
      if(depth)continue;
      if(i<s.length-1)outer=false;
      if(c==="/"){
        if(bar!==-1)operator=true;
        bar=i;
      }else if(i>0&&(/[+−-]/u.test(c)||bar>=0&&/[*·×⋅]/u.test(c)))operator=true;
    }
    if(depth)throw new SyntaxError("Schließende Klammer fehlt.");
    if(outer){s=s.slice(1,-1).trim();continue;}
    if(bar===-1)return [s,"1"];
    const bottom=s.slice(bar+1).trim();
    if(bottom.startsWith("(")){
      let level=0;
      for(let i=0;i<bottom.length;i++){
        if(bottom[i]==="(")level++;
        if(bottom[i]===")")level--;
        if(!level){
          if(!/^(?:\s*(?:\^\s*\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?\s*$/u.test(bottom.slice(i+1)))operator=true;
          break;
        }
      }
    }else if(!/^(?:\p{L}|(?:\d+[.,]?)?\d+)(?:\s*(?:\^\s*\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?$/u.test(bottom))operator=true;
    if(operator)throw new OutsideGrammar("Schreibe einen einzigen Bruch. Setze mehrteilige Zähler und Nenner in Klammern.");
    return [s.slice(0,bar),s.slice(bar+1)];
  }
}
function multiply(a,b){
  const terms=Array(a.coefficients.length+b.coefficients.length-1).fill(new Q(0));
  for(const [i,x] of a.coefficients.entries())
    for(const [j,y] of b.coefficients.entries())terms[i+j]=terms[i+j].add(x.mul(y));
  return schoolPolynomial(terms).coefficients;
}
export function quotientTerm(text,{variable="x",exclude=[]}={}){
  const [p,q]=split(text).map(part=>schoolPolynomial(part,variable));
  if(q.degree===null)throw RangeError("Der Nenner ist überall null.");
  let residual=q;
  for(const x of exclude){
    while(residual.degree>0){
      const step=residual.divide(x);
      if(step.remainder.n)break;
      residual=schoolPolynomial(step.quotient);
    }
  }
  const holes=realZeros(residual);
  return {p,q,holes,equal(other){
    if(holes||other.holes)return false;
    const a=multiply(p,other.q),b=multiply(q,other.p);
    return a.length===b.length&&a.every((x,j)=>x.equals(b[j]));
  }};
}
