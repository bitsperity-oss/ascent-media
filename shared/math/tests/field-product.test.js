import test from "node:test";
import assert from "node:assert/strict";
import { fieldProduct } from "../models/field-product.js";

test("Distributing a product uses every planting square exactly once",()=>{
  for(const a of [[20,3],[7],[1,1,1,4],[10,10]])for(const b of [[10,4],[1],[2,5,8]]){
    const {parts,rows,total,width,height}=fieldProduct(a,b);
    const count=new Uint8Array(total);
    for(const {x,y,w,h,n} of parts){
      assert.equal(n,w*h);
      for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)count[i+j*width]++;
    }
    assert.ok(count.every(n=>n===1));
    assert.deepEqual(rows,b.map(n=>n*width));
    assert.equal(rows.reduce((s,n)=>s+n),width*height);
  }
  assert.deepEqual(fieldProduct([20,3],[10,4]).rows,[230,92]);
  for(const widths of [[],[0],[1.5],[-3],[Number.MAX_SAFE_INTEGER]])assert.throws(()=>fieldProduct(widths,[2]));
});
