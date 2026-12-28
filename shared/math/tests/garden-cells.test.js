import test from "node:test";
import assert from "node:assert/strict";
import { overlap } from "../models/garden-cells.js";

test("Moving either boundary agrees with counting the same unit cells",()=>{
  for(let m=1;m<=8;m++)for(let n=1;n<=8;n++){
    for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
      const g=overlap(m,n,i,j);
      for(const key of ["inside","shade","both"])assert.equal(g.cells.filter(s=>s[key]).length,g[key]);
      assert.ok(g.first.ratio.mul(g.second.ratio).equals(g.result.ratio));
      assert.ok(g.second.ratio.mul(g.inside).equals(g.both));
      assert.ok(g.first.ratio.mul(g.shade).equals(g.both));
      assert.equal(overlap(n,m,j,i).both,g.both);
    }
  }
  assert.equal(overlap(4,3,3,2).result.ratio.toString(),"1/2");
  assert.throws(()=>overlap(4,3,5,1));
  assert.throws(()=>overlap(4,3,3,-1));
});
