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
test("Rows may be numbered when the strata sizes come from an array",()=>{
  const places=Array.from({length:32},(_,i)=>i);
  for(const n of [1,2,3]){
    const picked=strata(places,i=>Math.floor(i/8),[n,n,n,n],random(251));
    assert.equal(new Set(picked).size,4*n);
    for(let i=0;i<4;i++)assert.equal(picked.filter(k=>Math.floor(k/8)===i).length,n);
  }
});
