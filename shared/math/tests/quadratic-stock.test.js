import test from "node:test";
import assert from "node:assert/strict";
import { quadraticStock } from "../models/quadratic-stock.js";

test("Tangent, stock and areas keep the same clock through a turning point",()=>{
  const process=quadraticStock([6,4,-1],0,3);
  assert.deepEqual(process.corners,[0,2,3]);
  assert.deepEqual([0,1,2,3].map(t=>process.at(t).value),[6,9,10,9]);
  const end=process.at(3);
  assert.equal(end.rate,-2);assert.equal(end.gain,4);assert.equal(end.loss,1);
  assert.equal(end.change,3);assert.equal(end.pieces.length,2);
  assert.equal(process.at(2).pieces.length,1);
  assert.throws(()=>process.at(-1));assert.throws(()=>process.at(3.1));
});
test("A minimum and a constant rate satisfy the same net identity",()=>{
  for(const [coeffs,a,b] of [[[2,0,1],-2,3],[[4,-1],0,4],[[3],-2,5],[[3,0,-1],0,1]]){
    const model=quadraticStock(coeffs,a,b);
    for(let i=0;i<=100;i++){
      const s=model.at(a+(b-a)*i/100);
      assert.ok(Math.abs(s.value-model.stock.value(a)-s.change)<1e-12);
    }
  }
  assert.throws(()=>quadraticStock([-1,0,1],-3,3));
  assert.throws(()=>quadraticStock([1,1,1,1],0,3));
});
