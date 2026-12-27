import assert from "node:assert/strict";
import test from "node:test";
import { intervalStrands } from "../view/interval-strands.js";
import { meanProcedure,meanTrials } from "../models/mean-interval.js";

test("Confidence strips use closed endpoints and retain the correct miss pattern at any width",()=>{
  const data=meanTrials(12,meanProcedure(16,2),23,{seed:147});
  assert.deepEqual(data.rows.filter(r=>!r.hit).map(r=>r.i+1),[13,18]);
  for(const w of [95,600]){
    const chart=intervalStrands(data.rows,12,{limits:[9.5,14.5],view:[27,10,w,300]});
    assert.equal(chart.x,27+w/2);
    for(const item of chart.items){
      assert.equal(item.hit,item.row.hit);
      assert.equal(item.hit,item.left<=chart.x&&chart.x<=item.right);
      assert.ok(Math.abs((item.left+item.right)/2-item.mid)<1e-10);
    }
  }
  const spans=[{lo:1,hi:2,value:2},{lo:2,hi:2,value:2},{lo:2,hi:3,value:2.1}];
  assert.ok(intervalStrands(spans,2).items.every(i=>i.hit));
  assert.throws(()=>intervalStrands(spans,1,{limits:[1,2.5]}));
  assert.throws(()=>intervalStrands([{lo:2,hi:3,value:1}],2));
});
