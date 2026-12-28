import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { distribute,measureCups } from "../models/cup-measure.js";

test("Six equal shares restore the jug, including very small rational portions",()=>{
  assert.equal(distribute([3,4],6).serving.toString(),"1/8");
  for(let n=0;n<11;n++)for(let d=1;d<13;d++)for(let k=1;k<8;k++){
    const c=distribute([n,d],k);
    assert.ok(c.serving.mul(k).equals(c.stock));
  }
  assert.throws(()=>distribute([3,4],0));
});
test("Leftovers have a litre measure and a different dimensionless cup fraction",()=>{
  for(const [a,b,whole,extra,share] of [
    [[3,4],[2,5],1,"7/20","7/8"],
    [[5,6],[1,4],3,"1/12","1/3"],
    [[0,5],[2,3],0,"0","0"],
    [[3,4],[1,8],6,"0","0"],
    [[1,2],[5,4],0,"1/2","2/5"]
  ]){
    const c=measureCups(a,b);
    assert.equal(c.full,whole);
    assert.equal(c.leftover.toString(),extra);
    assert.equal(c.fraction.toString(),share);
    assert.ok(c.stock.mul(c.inverse).equals(c.fills));
    assert.ok(c.unit.mul(c.inverse).equals(1));
    assert.ok(c.unit.mul(c.full).add(c.leftover).equals(new Q(...a)));
    assert.ok(c.unit.mul(c.fraction).equals(c.leftover));
    assert.ok(c.leftover.n>=0n&&c.leftover.sub(c.unit).n<0n);
  }
  assert.throws(()=>measureCups([1,2],[0,2]));
});
