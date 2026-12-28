import test from "node:test";
import assert from "node:assert/strict";
import { stickRow } from "../models/stick-row.js";

test("Every shared side is charged once whichever expression is used",()=>{
  for(let n=1;n<=60;n++){
    const row=stickRow(n);
    const names=row.map(s=>[s.i,s.j,s.vertical].join());
    assert.equal(new Set(names).size,1+3*n);
    assert.equal(row.length,4*n-(n-1));
    assert.equal(row.filter(s=>s.vertical).length,n+1);
    assert.equal(row.filter(s=>s.shared).length,n-1);
    for(let i=0;i<n;i++)assert.equal(row.filter(s=>s.owner===i).length,i===0?4:3);
  }
  assert.throws(()=>stickRow(0));
});
