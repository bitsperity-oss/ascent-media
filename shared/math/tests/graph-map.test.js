import assert from "node:assert/strict";
import test from "node:test";
import { graphMap } from "../models/graph-map.js";

test("Point transport uses the inverse inner rule, including negative factors and domain restrictions",()=>{
  for(const a of [-2,1.5])for(const b of [-2,-.5,1,2]){
    const map=graphMap({a,b,h:1,k:3});
    for(const u of [-2,-1,0,1,2])for(const f of [x=>x**3,x=>2**x,Math.sqrt,x=>1/x]){
      const [x,y]=map.point([u,Number.isFinite(f(u))?f(u):0]);
      assert.equal(map.input(x),u);
      assert.equal(map.value(f,x),Number.isFinite(f(u))?y:undefined);
      assert.deepEqual(map.preimage([x,y]),[u,Number.isFinite(f(u))?f(u):0]);
    }
  }
  assert.throws(()=>graphMap({b:0}));
  assert.throws(()=>graphMap({a:NaN}));
});
