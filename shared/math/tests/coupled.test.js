import test from "node:test";
import assert from "node:assert/strict";
import { coupled } from "../view/coupled.js";

test("A single family of uniforms orders all counts pathwise",()=>{
  const C=coupled(30);
  assert.equal(C.at(.7).count,23);assert.equal(C.at(.8).count,28);
  assert.equal(C.at(0).count,0);assert.equal(C.at(1).count,30);
  for(let i=0;i<100;i++){
    const a=C.at(i/100),b=C.at((i+1)/100);
    assert.ok(a.count<=b.count);
    assert.ok(a.bits.every((hit,k)=>!hit||b.bits[k]));
  }
  assert.throws(()=>C.at(1.2));
});
