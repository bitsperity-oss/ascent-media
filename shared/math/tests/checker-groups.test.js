import test from "node:test";
import assert from "node:assert/strict";
import { checkerGroups } from "../../../tools/checker-groups.js";

test("Every folder reaches the strict checker, and it sees all identical work names together",()=>{
  const inputs=Array.from({length:634},(_,i)=>({folder:"works/w"+i,name:"m"+i}));
  inputs.push({folder:"works/unknown"},{folder:"works/twin",name:"m1"});
  for(const count of [1,2,3]){
    const groups=checkerGroups(inputs,count);
    assert.deepEqual(groups.flat().sort(),inputs.map(x=>x.folder).sort());
    assert.equal(groups.length,count);
    assert.ok(groups.find(g=>g.includes("works/w1")).includes("works/twin"));
  }
  assert.deepEqual(checkerGroups(inputs.slice(0,1),3),[["works/w0"]]);
  assert.throws(()=>checkerGroups(inputs,0));
});
