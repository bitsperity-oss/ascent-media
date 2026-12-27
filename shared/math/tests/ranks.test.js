import test from "node:test";
import assert from "node:assert/strict";
import { ranked } from "../view/ranks.js";
import { statistics } from "../models/chance.js";
test("stable ties and middle pair after reordering",()=>{
  const rank=ranked([4,1,6,2,2]);
  assert.deepEqual(rank.map(a=>a.rank),[3,0,4,1,2]);
  assert.deepEqual(rank.filter(a=>a.middle).map(a=>a.i),[4]);
  const values=[4,31,1,2];
  assert.deepEqual(ranked(values).filter(a=>a.middle).map(a=>a.value),[4,2]);
  assert.equal(statistics(values).median,3);
  assert.equal(statistics([4,1,31,2,2]).mean,8);
});
