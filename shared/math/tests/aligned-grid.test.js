import test from "node:test";
import assert from "node:assert/strict";
import { alignedGrid } from "../models/aligned-grid.js";

test("Covering every subdivision and finding a common multiple agree",()=>{
  for(let a=1;a<=10;a++)for(let b=1;b<=10;b++){
    const hits=[];
    for(let n=1;n<=120;n++){
      const g=alignedGrid(a,b,n);
      assert.equal(g.fits,n%a===0&&n%b===0);
      if(g.fits)hits.push(n);
      for(const row of [g.first,g.second]){
        for(const m of row.marks){
          if(m.hit)assert.equal(m.index*row.d,m.j*n);
          else assert.equal(m.index,null);
        }
      }
    }
    assert.equal(hits[0],alignedGrid(a,b,1).least);
  }
  assert.equal(alignedGrid(4,6,6).first.marks[2].hit,true);
  assert.equal(alignedGrid(4,6,6).fits,false);
  assert.equal(alignedGrid(4,6,24).least,12);
  assert.throws(()=>alignedGrid(4,6,0));
});
