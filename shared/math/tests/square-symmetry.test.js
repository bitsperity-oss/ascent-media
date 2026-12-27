import test from "node:test";
import assert from "node:assert/strict";
import { generatedBy,apply,compose,orbitOf } from "../models/square-symmetry.js";

test("Every combination generates a closed set of distance preserving maps",()=>{
  for(let n=0;n<64;n++){
    const names=["x","y","swap","half","quarter","anti"].filter((_,j)=>n&(1<<j));
    const set=generatedBy(names);
    assert.ok([1,2,4,8].includes(set.length));
    for(const S of set){
      const [x,y]=apply(S,[3,4]);assert.equal(x*x+y*y,25);
      for(const T of set)assert.ok(set.some(R=>String(R)===String(compose(S,T))));
    }
  }
});
test("A fixed point is counted once, even when several operations fix it",()=>{
  const all=generatedBy(["x","swap"]);
  assert.equal(orbitOf([3,5],all).length,8);
  assert.equal(orbitOf([4,0],all).length,4);
  assert.equal(orbitOf([2,2],all).length,4);
  assert.equal(orbitOf([0,0],all).length,1);
  assert.equal(generatedBy(["x","y","half"]).length,4);
  assert.deepEqual(orbitOf([-2,3],generatedBy(["swap"])),[[-2,3],[3,-2]]);
});
