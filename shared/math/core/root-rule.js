import { polynomial,OutsideGrammar } from "./expression.js";

// One affine expression inside and outside the principal square root.
// Exact canonical data are the vertex, the sign of the outside factor,
// and both coefficients of its squared radical term.
export function readRootRule(raw,variable="x"){
  if(raw.length>160)throw new OutsideGrammar("Bitte kürze die Eingabe.");
  const text=raw.trim().replace(/sqrt|wurzel/gi,"√");
  const i=text.indexOf("√");
  if(i<0)throw new SyntaxError("Schreibe die Wurzel mit √ oder sqrt und setze den Radikanden in Klammern.");
  const guide="Verwende eine einzige Wurzel mit linearem Radikanden, etwa 3 + 2·√(4x − 1).".replace("4x","4"+variable);
  if(text.includes("§")||i!==text.lastIndexOf("√"))throw new OutsideGrammar(guide);
  const rest=text.slice(i+1).trimStart();
  let end=0;
  if(rest.startsWith("(")){
    let depth=0;
    for(const c of rest){
      end++;depth+=Number(c==="(")-Number(c===")");
      if(!depth)break;
    }
    if(depth)throw new SyntaxError("Schließe die Klammer unter der Wurzel.");
  }else if(rest[0]===variable)end=1;
  else throw new SyntaxError("Setze den ganzen Ausdruck unter der Wurzel in Klammern.");
  const outer=text.slice(0,i)+"§"+rest.slice(end);
  if(outer.includes(variable))throw new OutsideGrammar(guide);
  const inside=polynomial(rest.slice(0,end),variable);
  const form=polynomial(outer,"§");
  if(inside.length!==2||form.length!==2)throw new OutsideGrammar(guide);
  const [offset,scale]=form,[constant,slope]=inside;
  const factor=scale.mul(scale);
  return {offset,sign:scale.n<0n?-1:1,linear:slope.mul(factor),constant:constant.mul(factor),
    endpoint:constant.mul(-1).div(slope)};
}
export function sameRootRule(left,right){
  return left.sign===right.sign&&left.offset.equals(right.offset)
    &&left.linear.equals(right.linear)&&left.constant.equals(right.constant);
}
