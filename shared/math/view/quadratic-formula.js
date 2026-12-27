import { pow,parens,root,frac,tint,notation } from "./notation.js";
export const delta=()=>[pow("b",2),"−","4ac"];
export const completed=p=>[pow(parens("2ax + b"),2),"=",tint(delta(),p.mark)];
export function solutionFormula(ctx,p,x,y,{compact=false,sign="±",...options}={}){
  const numerator=["−b",sign,root(tint(compact?"D":delta(),p.mark))];
  return notation(ctx,p,["x","=",frac(numerator,"2a")],x,y,options);
}
