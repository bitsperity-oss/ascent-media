import test from "node:test";
import assert from "node:assert/strict";
import { planarColumns } from "../models/vector-map.js";
import { fibrePair } from "../view/fibre-pair.js";

test("Clipped fibres fall on the same target, including vertical, oblique and missing ones",()=>{
  for(const [a,b,y,z] of [[[1,0],[0,0],[2,0],[2,1]],[[0,0],[0,1],[0,2],[1,2]],
    [[1,1],[1,1],[1,1],[1,-1]],[[1,2],[2,4],[3,6],[3,5]]]){
    const T=planarColumns(a,b);
    const board=fibrePair(T,{left:3,right:7});
    assert.equal(board.locate(z).result.kind,"empty");
    assert.deepEqual(board.locate(z).ends,[]);
    const {ends,point}=board.locate(y);
    assert.deepEqual(point,board.target.at(y));
    assert.equal(ends.length,2);
    for(const pixel of ends){
      const q=board.source.local(...pixel);
      const image=T.frame().apply(q);
      assert.ok(image.every((v,i)=>Math.abs(v-y[i])<1e-10));
      assert.ok(q.every(v=>Math.abs(v)<3.00001));
    }
  }
  assert.throws(()=>fibrePair(planarColumns([1,0],[0,1])));
});
