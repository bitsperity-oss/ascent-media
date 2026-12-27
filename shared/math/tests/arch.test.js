import test from "node:test";
import assert from "node:assert/strict";
import { arch,throughHeight } from "../models/arch.js";

test("Tied bank changes move the crown without changing its height or opening",()=>{
  for(let a=-14;a<=-4;a++)for(let b=4;b<=14;b++)for(let h=2;h<=9;h++){
    const m=arch(a,b,h);
    assert.ok(Math.abs(m.point(a)[1])<1e-12&&Math.abs(m.point(b)[1])<1e-12);
    assert.deepEqual(m.point(m.middle),[(a+b)/2,h]);
    assert.ok(m.slope(a)>0&&m.slope(b)<0&&m.slope(m.middle)===0);
    assert.equal(m.point(a-.01),null);
  }
  assert.throws(()=>arch(0,0,2));assert.throws(()=>arch(2,7,-4));
});
test("A single interior observation fixes the remaining parameter with two given roots",()=>{
  const f=throughHeight(0,8,2,3);
  assert.equal(f.height,4);assert.equal(f.f.a,-.25);assert.equal(f.slope(2),1);
  assert.throws(()=>throughHeight(0,8,8,0));
});
