import test from "node:test";
import assert from "node:assert/strict";
import { quadratic,vertexForm,productForm } from "../models/quadratic.js";
test("Three quadratic forms share points, axis, level sets and turning point",()=>{
  for(const f of [quadratic(2,-8,6),vertexForm(2,2,-2),productForm(2,1,3)]){
    assert.deepEqual([f.a,f.b,f.c,f.h,f.k],[2,-8,6,2,-2]);
    assert.deepEqual(f.intersections(),[1,3]);
    assert.deepEqual(f.intersections(-2),[2]);
    assert.deepEqual(f.intersections(-3),[]);
    for(let i=-5;i<=8;i++){
      assert.equal(f.value(i),2*i*i-8*i+6);
      assert.equal(f.value(f.reflect(i)),f.value(i));
    }
  }
  const f=vertexForm(-2,3,1);
  assert.deepEqual(f.transform([1,1]),[4,-1]);
  assert.deepEqual(f.transform([0,0]),[3,1]);
  assert.throws(()=>quadratic(0,1,3));
});
test("Closed interval honours endpoints, both equal extrema, a single point and an excluded vertex",()=>{
  const f=quadratic(-1,12,0);
  assert.deepEqual(f.extrema(2,10),{min:{value:20,locations:[2,10]},max:{value:36,locations:[6]}});
  assert.deepEqual(f.extrema(0,4).max,{value:32,locations:[4]});
  assert.deepEqual(f.extrema(7,7).min,{value:35,locations:[7]});
  assert.throws(()=>f.extrema(7,6));
  assert.deepEqual(quadratic(1,-2,0).intersections(1),[1-Math.SQRT2,1+Math.SQRT2]);
});
