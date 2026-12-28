import assert from "node:assert/strict";
import test from "node:test";
import { onScale,rayTick,readScales } from "../material/set-square.js";

test("Geodreieck · ein Strich, zwei Startseiten",()=>{
  const o=[380,321];
  for(let i=0;i<=180;i++){
    const {outer,inner}=readScales(i);
    assert.equal(outer,i);
    assert.equal(inner,180-i);
    if(i%5===0)assert.equal(rayTick(o,...onScale(o,232,i)),i/5);
  }
  assert.equal(rayTick(o,...o),undefined);
  assert.equal(rayTick(o,181,336),36);
  assert.equal(rayTick(o,440,355),0);
  assert.throws(()=>readScales(181),RangeError);
});
