import { polynomial,valueOfTerm } from "../core/expression.js";
import { Fraction } from "../core/numbers.js";

const zero=new Fraction(0);
const asQ=x=>x instanceof Fraction?x:Fraction.decimal(x);
function trim(p){
  const q=p.map(asQ);
  if(!q.length)throw RangeError("Leere Koeffizientenliste");
  while(q.length>1&&!q.at(-1).n)q.pop();
  return q;
}
// Coefficients in ascending powers throughout. Every stage stores the
// complete subtrahend and remainder so the view can reveal any column.
export function divideLinear(coefficients,root){
  const a=asQ(root),initial=trim(coefficients),rest=initial.slice(),steps=[];
  const quotient=Array(initial.length-1).fill(zero);
  for(let k=initial.length-2;k>=0;k--){
    const q=rest[k+1],product=Array(initial.length).fill(zero);
    quotient[k]=q;
    product[k+1]=q;product[k]=a.mul(q).mul(-1);
    rest[k+1]=zero;rest[k]=rest[k].sub(product[k]);
    steps.push({power:k,coefficient:q,product,rest:rest.slice()});
  }
  return {a,initial,quotient:trim(quotient.length?quotient:[zero]),remainder:rest[0],steps};
}
export function schoolPolynomial(source,variable="x"){
  const coefficients=typeof source==="string"?polynomial(source,variable):trim(source);
  const c=coefficients.map(x=>x.number()),lead=coefficients.at(-1);
  const degree=lead.n===0n?null:c.length-1;
  const exact=x=>valueOfTerm(coefficients,asQ(x));
  const value=x=>c.reduceRight((v,a)=>v*x+a,0);
  const divide=x=>divideLinear(coefficients,x);
  function multiplicity(x){
    if(degree===null)throw RangeError("Beim Nullpolynom ist die Vielfachheit nicht endlich");
    let n=0,f=coefficients;
    while(f.length>1){
      const step=divideLinear(f,x);
      if(step.remainder.n)break;
      n++;f=step.quotient;
    }
    return n;
  }
  return {coefficients,degree,lead,exact,value,divide,multiplicity};
}
