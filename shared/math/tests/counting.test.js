import { test } from "node:test";
import assert from "node:assert/strict";
import { factorial,ordered,choose,selections } from "../models/counting.js";
import { choices } from "../view/choices.js";

test("the number of ordered samples equals k! times the unordered count",()=>{
  for(let n=0;n<8;n++)for(let k=0;k<=n+1;k++){
    const items=Array.from({length:n},(_,i)=>i);
    const sorted=selections(items,k),all=selections(items,k,{order:true});
    assert.equal(BigInt(sorted.length),choose(n,k));
    assert.equal(BigInt(all.length),ordered(n,k));
    assert.equal(ordered(n,k),choose(n,k)*factorial(k));
    const key=x=>x.join("-");
    assert.equal(new Set(all.map(key)).size,all.length);
    assert.deepEqual(new Set(sorted.map(key)),new Set(all.map(r=>key([...r].sort()))));
  }
});
test("zero and large counts do not depend on materializing sample lists",()=>{
  assert.equal(choose(100,50),100891344545564193334812497256n);
  assert.equal(choose(7,3)*3n,7n*choose(6,2));
  assert.equal(factorial(0),1n);
  assert.throws(()=>selections(["a","a"],2));
  assert.throws(()=>selections(Array.from({length:10},(_,i)=>i),7,{order:true}));
  assert.throws(()=>choose(-3,0));
});
test("the four-bird tree shows each permuted prefix once",()=>{
  const all=choices(selections([..."ABCD"],4,{order:true}));
  assert.equal(all.count,24);
  const b=all.items.get("B");
  assert.equal(b.count,6);
  assert.equal(b.items.size,3);
  assert.equal(b.items.get("D").count,2);
  assert.deepEqual(b.items.get("D").items.get("A").items.get("C").path,[..."BDAC"]);
  assert.throws(()=>choices([[0,1],[0,1]]));
});
