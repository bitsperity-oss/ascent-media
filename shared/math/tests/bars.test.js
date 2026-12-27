import assert from "node:assert/strict";
import test from "node:test";
import { scaleBars } from "../view/bars.js";
test("screen and value scales are inverses even when the ratio of bar heights is misleading",()=>{
  for(const min of [0,46]){
    const s=scaleBars({count:2,min,max:51,step:1});
    for(let n=min;n<=51;n++)assert.ok(Math.abs(s.read(s.Y(n))-n)<1e-8);
    const ratio=(s.baseline-s.Y(50))/(s.baseline-s.Y(48));
    assert.ok(Math.abs(ratio-(min===0?50/48:2))<1e-9);
  }
});
