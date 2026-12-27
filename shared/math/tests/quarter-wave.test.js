import test from "node:test";
import assert from "node:assert/strict";
import { quarterWave } from "../models/quarter-wave.js";

test("Quarter samples on the wheel fix a unique drawing within the chosen trigonometric family",()=>{
  for(const a of [-2,0,1,2])for(const b of [-2,0,1,2])for(const c of [-2,0,1,2])for(const d of [-2,0,1,2]){
    const f=quarterWave([a,b,c,d]);
    for(const [j,y] of [a,b,c,d,a].entries())assert.ok(Math.abs(f.value(j*Math.PI/2)-y)<1e-14);
    for(const x of [-1,0,.2,Math.PI,4,5,6]){
      if(!f.cos&&!f.double&&f.sin===1)assert.ok(Math.abs(f.rate(x)-Math.cos(x))<1e-14);
      assert.ok(Math.abs((f.value(x+.00001)-f.value(x-.00001))/.00002-f.rate(x))<2e-8);
    }
  }
  assert.throws(()=>quarterWave([1,2,3]));
});
