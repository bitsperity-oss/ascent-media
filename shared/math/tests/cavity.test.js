import { test } from "node:test";
import assert from "node:assert/strict";
import { hemisphereComparison } from "../models/cavity.js";
test("the removed cone grows from the bottom and leaves exactly the hemisphere section",()=>{
  for(const r of [.125,1,3,7]){
    const body=hemisphereComparison(r);
    for(let i=0;i<=100;i++){
      const cut=body.slice(i*r/100);
      assert.ok(Math.abs(cut.sphere.area-cut.ringArea)<1e-10);
      assert.ok(Math.abs(cut.inner-cut.z)<1e-10);
    }
    assert.ok(Math.abs(body.cylinder.V-body.cone.V-body.half.V)<1e-10);
  }
});
