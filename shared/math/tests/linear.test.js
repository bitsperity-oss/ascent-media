import test from "node:test";
import assert from "node:assert/strict";
import { Fraction } from "../core/numbers.js";
import { linear } from "../models/linear.js";

test("identify the solution set by simplifying both coefficients, including empty and full",()=>{
  const eq=linear("3x+2","=","14");
  const solved=eq.add("-2").scale(new Fraction(1,3));
  assert.deepEqual(solved.solution,eq.solution);
  assert.deepEqual(solved.solution,{kind:"point",op:"=",bound:new Fraction(4)});
  assert.equal(eq.test(0),false);
  assert.equal(eq.test(4),true);
  assert.equal(linear("2(x+1)","=","2x+2").solution.kind,"all");
  assert.equal(linear("x+1","=","x+2").solution.kind,"empty");
  assert.equal(linear("3x","<","3x").solution.kind,"empty");
  assert.equal(linear("3x","≤","3x").solution.kind,"all");
  assert.throws(()=>eq.scale(0));
  assert.throws(()=>linear("x^2","=","2x"));
});
test("negative factors reverse the sign and every legal transformation preserves membership",()=>{
  for(const op of ["=","<","≤",">","≥"])for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
    const eq=linear([7,a],op,[3,b]);
    const image=eq.add("2x-1").scale(new Fraction(-3,4));
    assert.deepEqual(image.solution,eq.solution);
    for(let n=-12;n<=12;n++){
      const x=new Fraction(n,3);
      assert.equal(image.test(x),eq.test(x));
    }
  }
  const task=linear("12-2x","≥","4");
  assert.deepEqual(task.solution,{kind:"ray",op:"≤",bound:new Fraction(4)});
  assert.ok(task.test(4));
  assert.ok(!task.test(5));
});
