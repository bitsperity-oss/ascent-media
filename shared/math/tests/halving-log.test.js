import { halvingLog,halfBounds,neededHalvings } from "../models/halving-log.js";
import { schoolPolynomial } from "../models/polynomial.js";
import test from "node:test";
import assert from "node:assert/strict";

test("The retained side depends on signs, not on the direction of a crossing",()=>{
  for(const formula of ["x²-2","2-x²"]){
    const f=schoolPolynomial(formula);
    const {steps,brackets,last}=halvingLog(f.exact,1,2,3);
    assert.deepEqual(steps.map(s=>s.keep),["left","right","right"]);
    assert.deepEqual(steps.map(s=>String(s.test.x)),["3/2","5/4","11/8"]);
    assert.equal(String(last.a.x),"11/8");
    assert.equal(String(last.b.x),"3/2");
    for(const [i,s] of brackets.entries()){
      assert.equal(s.width.toString(),halfBounds(1,i).width.toString());
      assert.ok(s.a.y.n*s.b.y.n<0n);
    }
  }
});
test("A zero at an endpoint or midpoint ends the log, even if a larger depth was requested",()=>{
  const f=schoolPolynomial("x−1/2");
  assert.deepEqual(halvingLog(f.exact,"1/2",1,7).steps,[]);
  const log=halvingLog(f.exact,-1,1,70);
  assert.deepEqual(log.steps.map(x=>x.keep),["right","hit"]);
  assert.ok(log.last.width.equals(0));
  assert.equal(halvingLog(f.exact,0,1,0).brackets.length,1);
  assert.throws(()=>halvingLog(f.exact,0,1,-1));
});
test("Least number of halvings for a closed absolute error tolerance",()=>{
  assert.equal(neededHalvings(12,.4).n,4);
  assert.ok(neededHalvings(12,.4).previous.equals(halfBounds(12,3).error));
  assert.equal(neededHalvings(1,"1/2048").n,10);
  assert.equal(neededHalvings(1,"1/2049").n,11);
  assert.equal(neededHalvings(1,.5).previous,null);
  assert.equal(neededHalvings(0,.01).n,0);
  assert.throws(()=>neededHalvings(1,0));
  assert.throws(()=>halfBounds(-1,4));
});
