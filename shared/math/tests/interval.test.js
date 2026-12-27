import test from "node:test";
import assert from "node:assert/strict";
import { interval,imageRange,solutionRange,commonRange } from "../models/interval.js";
import { linear } from "../models/linear.js";
import { Fraction } from "../core/numbers.js";
test("inequalities retain open ends through reversal, clipping, collapse and intersection",()=>{
  const start=interval(0,null),eq=linear("8+3t","≤","29","t");
  const ok=commonRange(start,solutionRange(eq.solution));
  for(let n=-20;n<100;n++){
    const t=new Fraction(n,7);
    assert.equal(ok.has(t),n>=0&&n<=49);
    assert.equal(imageRange(ok,-2,3).has(t.mul(-2).add(3)),ok.has(t));
  }
  assert.ok(commonRange(interval(null,1),interval(1,2)).has(1));
  assert.ok(commonRange(interval(null,1,{right:false}),interval(1,2)).empty);
  assert.ok(imageRange(interval(3,3,{left:false}),0).empty);
  const a=imageRange(interval(null,3,{right:false}),-2);
  assert.equal(String(a.lo),"-6");
  assert.ok(!a.has(-6)&&a.has(-5)&&a.has(900));
  assert.ok(!interval(null,null).left);
  assert.ok(imageRange(interval(null,null),0,1).has(1));
});
