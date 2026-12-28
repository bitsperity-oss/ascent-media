import test from "node:test";
import assert from "node:assert/strict";
import { meanTransfer } from "../models/mean-transfer.js";

test("Vier Umfüllungen von Freitag und ein regenfreier Tag, der mitzählt",()=>{
  const q=meanTransfer([2,0,4,2,17]);
  assert.deepEqual(q.moves.map(m=>[m.from,m.to,m.amount]),[[4,0,3],[4,1,5],[4,2,1],[4,3,3]]);
  assert.deepEqual(q.at(2).levels,[5,5,4,2,9]);
  assert.deepEqual(q.at(4).levels,[5,5,5,5,5]);
  assert.deepEqual([q.sum,q.mean,q.median,q.range],[25,5,2,17]);
  assert.throws(()=>q.at(5),RangeError);
});
test("Auch ein nicht ganzzahliger Ausgleich erhält die Summe in allen Zwischenständen",()=>{
  for(const a of [[0,0],[4],[2,0,4,2,17],[2,2,4,2,1],[0,2,3],[4,9,10,1,0,0,23]]){
    const q=meanTransfer(a);
    for(let i=0;i<=100;i++){
      const {levels}=q.at(q.moves.length*i/100);
      assert.ok(levels.every(v=>v>=0));
      assert.ok(Math.abs(levels.reduce((x,y)=>x+y,0)-q.sum)<1e-10);
    }
    assert.ok(q.at(q.moves.length).levels.every(v=>v===q.mean));
    assert.deepEqual(q.at(0).levels,a);
  }
  assert.throws(()=>meanTransfer([]),RangeError);
  assert.throws(()=>meanTransfer([-2,2]),RangeError);
});
