import test from "node:test";
import assert from "node:assert/strict";
import { schoolPolynomial } from "../models/polynomial.js";
import { derivative,polynomialRate } from "../models/derivative.js";
import { Fraction as Q } from "../core/numbers.js";

test("Synthetic division and formal polynomial differentiation give the same local slope",()=>{
  for(const formula of ["0","11","x","2x²","x^5 + 2x³ − 1/3","(2x−3)^6"]){
    const f=schoolPolynomial(formula);
    for(const a of [-2,0,1.5,4]){
      const r=polynomialRate(f,a);
      assert.ok(derivative(f).exact(a).equals(r.slope));
      assert.equal(r.secant(0),undefined);
      assert.ok(r.error(a).equals(0));
      for(const h of [new Q(1,10n**20n),new Q(-1,37),new Q(-3),new Q(8)]){
        assert.ok(r.change(h).equals(r.secant(h).mul(h)));
      }
    }
  }
});
test("A quadratic has a signed first order slope error but a quadratic position error",()=>{
  const r=polynomialRate(schoolPolynomial("2x²"),1);
  assert.ok(r.slope.equals(4));
  for(const h of [new Q(-1,10),new Q(1,10)]){
    assert.ok(r.secant(h).sub(4).equals(h.mul(2)));
    assert.ok(r.error(h.add(1)).equals(h.mul(h).mul(2)));
  }
});
