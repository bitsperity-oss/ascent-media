import test from "node:test";
import assert from "node:assert/strict";
import { voxelField } from "../models/voxel.js";

test("A height map counts external faces only, including bottom faces",()=>{
  for(const [values,area,volume] of [
    [[0,0,0,0],0,0],[[0,0,1,0],6,1],[[1,1,1,1],16,4],[[2,2,2,2],24,8],[[1,1,1,3],24,6],[[1,0,0,1],12,2]
  ]){
    const s=voxelField(2,values);
    assert.equal(s.height(0,0),values[2]);
    assert.deepEqual([s.area,s.volume],[area,volume]);
  }
  assert.throws(()=>voxelField(2,[1,.2]),RangeError);
});
