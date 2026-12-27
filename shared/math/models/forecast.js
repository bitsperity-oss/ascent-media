import { Fraction as Q } from "../core/numbers.js";
import { fromTriple } from "./exp.js";

const q=x=>x instanceof Q?x:Q.decimal(x);
export function firstPair(x,y){
  const a=q(x),b=q(y);
  if(a.n<=0n||b.n<=0n)throw RangeError("Zwei positive Startwerte erforderlich.");
  const step=b.sub(a),factor=b.div(a);
  const linear=t=>a.number()+step.number()*t;
  const geometric=t=>a.number()*factor.number()**t;
  return {a,b,step,factor,linear,geometric,linearNext:b.add(step),geometricNext:b.mul(factor)};
}
export function approachLimit(x,y,z){
  const {a,b,q:factor,next}=fromTriple(x,y,z);
  if(a.n>=0n||factor.n>=factor.d)throw RangeError("Wachstum mit abnehmenden positiven Zuwächsen erwartet.");
  return {limit:b,gap:a.mul(-1),factor,share:new Q(1).sub(factor),next,
    value:t=>b.number()+a.number()*factor.number()**t};
}
