import { Fraction } from "../core/numbers.js";
import { polynomial,valueOfTerm } from "../core/expression.js";

const flipped={"=":"=","<":">",">":"<","≤":"≥","≥":"≤"};
const zero=new Fraction(0);
const satisfies=(d,r)=>r==="="?d.n===0n:r==="<"?d.n<0n:r==="≤"?d.n<=0n:r===">"?d.n>0n:d.n>=0n;
export function linear(left,op,right,variable="x"){
  if(!Object.hasOwn(flipped,op))throw new Error("Relationszeichen prüfen");
  const read=raw=>typeof raw==="string"?polynomial(raw,variable):raw.map(Fraction.from);
  const a=read(left),b=read(right);
  if(!a.length||!b.length||a.length>2||b.length>2)throw new RangeError("Lineare Terme erwartet");
  const coefficient=(a[1]??zero).sub(b[1]??zero),constant=a[0].sub(b[0]);
  const sign=coefficient.n<0n?flipped[op]:op;
  const solution=coefficient.n===0n?{kind:satisfies(constant,op)?"all":"empty"}:
    {kind:op==="="?"point":"ray",op:sign,bound:constant.mul(-1).div(coefficient)};
  const test=x=>satisfies(valueOfTerm(a,x).sub(valueOfTerm(b,x)),op);
  function add(raw){
    const c=read(raw);
    if(!c.length||c.length>2)throw new RangeError("Linearer Summand erwartet");
    const plus=v=>[v[0].add(c[0]),(v[1]??zero).add(c[1]??zero)];
    return linear(plus(a),op,plus(b),variable);
  }
  function scale(raw){
    const f=Fraction.from(raw);
    if(f.n===0n)throw new RangeError("Multiplikation mit null ist nicht umkehrbar.");
    const times=v=>v.map(t=>t.mul(f));
    return linear(times(a),f.n<0n?flipped[op]:op,times(b),variable);
  }
  return {left:a,op,right:b,solution,test,add,scale};
}
