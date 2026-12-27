import test from "node:test";
import assert from "node:assert/strict";
import { chain,stretchBy,shiftBy,squareStep,sineStep } from "../models/chain.js";

test("Order changes both output and derivative even for two simple operations",()=>{
  const a=chain([stretchBy(2),squareStep],2),b=chain([squareStep,stretchBy(2)],2);
  assert.deepEqual(a.values,[2,4,16]);assert.deepEqual(a.rates,[2,8]);assert.equal(a.slope,16);
  assert.deepEqual(b.values,[2,4,8]);assert.deepEqual(b.rates,[4,2]);assert.equal(b.slope,8);
});
test("A zero inner derivative or stationary intermediate argument never requires division",()=>{
  const stages=[shiftBy(1),squareStep,sineStep];
  for(const x of [-2,-1,.3,1]){
    const q=chain(stages,x);
    assert.ok(Math.abs(q.value-Math.sin((x+1)**2))<1e-14);
    assert.ok(Math.abs(q.slope-2*(x+1)*Math.cos((x+1)**2))<1e-14);
  }
  assert.throws(()=>chain([shiftBy(-3),{value:Math.log,slope:x=>1/x,domain:x=>x>0}],1));
  assert.throws(()=>chain([],0));
});
