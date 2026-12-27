import test from "node:test";
import assert from "node:assert/strict";
import { axisChange } from "../models/axis-change.js";
test("Affine change of variable keeps the direction, even for two reversals",()=>{
  for(const k of [4,"-2/3",-2,1.5]){
    const s=axisChange(k,"1/7");
    assert.ok(s.inverse(s.map("0.2")).mul(5).equals(1));
    for(const [a,b] of [[0,1],[1,-1],[2,2]]){
      const r=s.interval(a,b);
      assert.ok(r.change.mul(s.coefficient).equals(b-a));
      assert.ok(r.change.equals(s.stretch(b-a)));
      assert.ok(r.width.n>=0n);
    }
  }
  const r=axisChange(-2,3).interval(0,1);
  assert.deepEqual([r.from,r.to,r.width,r.change].map(String),["3","1","2","-2"]);
  assert.throws(()=>axisChange(0));
});
