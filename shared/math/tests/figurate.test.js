import assert from "node:assert/strict";
import test from "node:test";
import { gnomon,staircase,complement } from "../models/figurate.js";

test("Odd borders are disjoint and a half turn completes each staircase",()=>{
  const seen=new Set();
  for(let n=1;n<=24;n++){
    const layer=gnomon(n);
    assert.equal(layer.length,2*n-1);
    for(const [x,y] of layer){
      assert.equal(Math.max(x,y),n-1);
      seen.add([x,y].join(","));
    }
    assert.equal(seen.size,n*n);
    const stairs=staircase(n);
    assert.equal(2*stairs.length,n*(n+1));
    const both=stairs.flatMap(q=>[q,complement(n,q)]);
    assert.equal(new Set(both.map(String)).size,n*(n+1));
    assert.ok(both.every(([i,j])=>i>=0&&i<=n&&j>=0&&j<n));
  }
  assert.throws(()=>gnomon(0));
});
