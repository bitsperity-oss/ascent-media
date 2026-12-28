import test from "node:test";
import assert from "node:assert/strict";
import { rainSection } from "../scenes/rain-gable.js";
import { catchment } from "../models/catchment.js";

test("Senkrechter Regen trifft zwischen den Traufen bei jedem gezeigten First auf 1,5 m Breite",()=>{
  for(let i=0;i<=200;i++){
    const {hit,left,right,eave,scale}=rainSection(.18+.211*i/200);
    assert.equal((right-left)/scale,1.5);
    assert.equal(hit(left-.001),null);
    assert.equal(hit(right+.001),null);
    for(const x of [left,right])assert.equal(hit(x),eave);
    for(let x=left;x<=right;x++)assert.ok(hit(x)<=eave&&hit(x)>=hit(380));
    assert.ok(catchment({area:2*(right-left)/scale,depth:8}).gross.equals(24));
  }
});
