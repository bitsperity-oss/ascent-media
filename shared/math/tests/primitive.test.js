import test from "node:test";
import assert from "node:assert/strict";
import { schoolPolynomial } from "../models/polynomial.js";
import { derivative } from "../models/derivative.js";
import { primitive,accumulation,meanStrip } from "../models/primitive.js";

test("Primitives retain every rational coefficient and oriented limits cancel",()=>{
  for(const formula of ["0","-3","2-x","x^2/7-x/3","-3x^6+7x³-2"]){
    const f=schoolPolynomial(formula),v=accumulation(f,"1/7");
    assert.ok(v.F.exact(v.a).equals(0));
    assert.deepEqual(derivative(primitive(f,"-2/9")).coefficients,f.coefficients);
    assert.deepEqual(derivative(v.F).coefficients,f.coefficients);
    assert.ok(v.over(-2,3).add(v.over(3,-2)).equals(0));
    assert.ok(v.over(-2,"1/3").add(v.over("1/3",3)).equals(v.over(-2,3)));
  }
  assert.equal(String(accumulation(schoolPolynomial("x²")).over(0,2)),"8/3");
});
test("Negative steps, negative heights and an extremum inside a strip",()=>{
  const f=schoolPolynomial("x²-2");
  const middle=meanStrip(f,[0],1,-2);
  assert.ok(middle.change.mul(3).equals(10));
  assert.ok(middle.average.mul(3).equals(-5));
  assert.ok(middle.lower.equals(-2)&&middle.upper.equals(-1));
  assert.equal(meanStrip(f,[0],1,0).average,null);
  for(const h of [-2,"-1/10","-1/100","1/100","1/10",2]){
    const s=meanStrip(f,[0],1,h);
    assert.ok(s.average.sub(s.lower).n>=0n&&s.average.sub(s.upper).n<=0n);
    assert.ok(s.change.equals(s.average.mul(s.h)));
  }
});
