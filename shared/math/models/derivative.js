import { schoolPolynomial } from "./polynomial.js";
import { Fraction as Q } from "../core/numbers.js";
const q=x=>x instanceof Q?x:Q.decimal(x);

// f(t) = f(a) + (t-a)q(t). The quotient rule at nonzero h and its
// continuous extension to h = 0 have different domains.
export function polynomialRate(f,at){
  const a=q(at),{quotient,remainder}=f.divide(a);
  const extended=schoolPolynomial(quotient);
  const slope=extended.exact(a);
  const estimate=x=>remainder.add(slope.mul(q(x).sub(a)));
  return {a,value:remainder,extended,slope,estimate,
    change:h=>f.exact(a.add(q(h))).sub(remainder),
    secant:h=>q(h).n?extended.exact(a.add(q(h))):undefined,
    error:x=>f.exact(x).sub(estimate(x))};
}
export function derivative(f){
  return schoolPolynomial(f.coefficients.length===1?[0]:f.coefficients.slice(1).map((a,i)=>a.mul(i+1)));
}
