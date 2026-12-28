import test from "node:test";
import assert from "node:assert/strict";
import { equalSharing } from "../models/equal-sharing.js";

test("Each portion contains exactly one piece of each loaf, with no piece missing or duplicated",()=>{
  for(let m=1;m<=12;m++)for(let n=1;n<=12;n++){
    const {byLoaf,byOwner,pieces,share}=equalSharing(m,n);
    assert.ok(share.total.mul(n).equals(m));
    assert.deepEqual(new Set(byOwner.flat()),new Set(pieces));
    assert.equal(byOwner.flat().length,m*n);
    for(const [j,row] of byOwner.entries()){
      assert.equal(row.length,m);
      assert.ok(row.every((piece,i)=>piece===byLoaf[i][j]));
    }
    for(const row of byLoaf){
      assert.equal(row[0].from,0);
      assert.equal(row.at(-1).to,1);
      assert.ok(row.slice(1).every((p,i)=>p.from===row[i].to));
    }
  }
  assert.throws(()=>equalSharing(3,0));
});
