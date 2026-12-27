import { schoolPolynomial } from "../models/polynomial.js";
import { Fraction } from "../core/numbers.js";
import test from "node:test";
import assert from "node:assert/strict";

test("Every long division reconstructs the original polynomial, including missing powers",()=>{
  for(const raw of ["0","-1/3","2x-4","x³-3x+2","3x⁵-2x²+17","(x+1)²(x-3)³"]){
    const f=schoolPolynomial(raw);
    for(const a of [-3,0,1,new Fraction(-2,3)]){
      const {steps,quotient,remainder}=f.divide(a);
      assert.ok(remainder.equals(f.exact(a)));
      const q=schoolPolynomial(quotient);
      for(const x of [-4,0,2,5])assert.ok(q.exact(x).mul(new Fraction(x).sub(a)).add(remainder).equals(f.exact(x)));
      let terms=f.coefficients;
      for(const step of steps){
        assert.ok(terms.every((v,i)=>v.sub(step.product[i]).equals(step.rest[i])));
        assert.ok(step.rest.slice(step.power+1).every(v=>v.equals(0)));
        terms=step.rest;
      }
    }
  }
});
test("A zero counts exactly the number of copies of its linear factor",()=>{
  const f=schoolPolynomial("x³-3x+2");
  assert.deepEqual(f.divide(1).quotient.map(String),["-2","1","1"]);
  assert.deepEqual([-2,1,0].map(f.multiplicity),[1,2,0]);
  assert.throws(()=>schoolPolynomial("0").multiplicity(3));
  assert.equal(schoolPolynomial("(2x-1)^6").multiplicity(.5),6);
});
