import test from "node:test";
import assert from "node:assert/strict";
import { random } from "../core/numbers.js";
import { sample,strata } from "../models/sample.js";
test("selection neither duplicates cells nor mutates the sampling frame",()=>{
  const cells=Array.from({length:24},(_,i)=>i);
  const by=i=>i%6<2?"leaf":"grass";
  const chosen=strata(cells,by,{leaf:2,grass:4},random(71));
  assert.equal(new Set(chosen).size,6);
  assert.equal(chosen.filter(i=>by(i)==="leaf").length,2);
  assert.equal(cells[0],0);
  assert.throws(()=>sample(cells,25,random(1)));
  assert.throws(()=>strata(cells,by,{leaf:9},random(1)));
});
