import { schoolPolynomial } from "./polynomial.js";
import { derivative } from "./derivative.js";
import { OutsideGrammar } from "../core/expression.js";

// Sturm variations at the two infinities. No root isolation or sampling
// is needed to detect real poles, including those of even multiplicity.
// Positive scaling keeps remainders small and preserves the sign sequence.
const sign=q=>q.n<0n?-1:1;
function scale(f){
  if(f.degree===null)return f;
  const unit=f.lead.mul(sign(f.lead));
  const terms=f.coefficients.map(x=>x.div(unit));
  if(terms.some(x=>x.n.toString().length>640||x.d.toString().length>640))
    throw new OutsideGrammar("Vereinfache den Nenner für die automatische Prüfung.");
  return schoolPolynomial(terms);
}
function remainder(a,b){
  const c=a.coefficients.slice();
  for(let i=c.length-1;i>=b.degree;i--){
    const q=c[i].div(b.lead);
    for(let k=0;k<=b.degree;k++)c[i-b.degree+k]=c[i-b.degree+k].sub(q.mul(b.coefficients[k]));
  }
  return schoolPolynomial(c.map(x=>x.mul(-1)));
}
export function realZeros(f){
  if(f.degree===null)throw RangeError("Das Nullpolynom verschwindet überall.");
  if(!f.degree)return 0;
  if(f.degree>12)throw new OutsideGrammar("Nenner bis Grad 12 erwartet.");
  const chain=[scale(f),scale(derivative(f))];
  while(chain.at(-1).degree>0){
    const r=scale(remainder(chain.at(-2),chain.at(-1)));
    if(r.degree===null)break;
    chain.push(r);
  }
  function changes(left){
    const signs=chain.map(p=>sign(p.lead)*(left&&p.degree%2?-1:1));
    return signs.slice(1).filter((v,i)=>v!==signs[i]).length;
  }
  return changes(true)-changes(false);
}
