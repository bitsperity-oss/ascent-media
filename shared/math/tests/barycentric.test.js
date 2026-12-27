import test from "node:test";
import assert from "node:assert/strict";
import { weightedPoint,triangleFrame } from "../models/barycentric.js";
import { rational } from "../models/triple.js";

const vertices=[[0,0],[6,0],[0,3]];
test("Translation error is exactly the excess of the weight sum times the shift",()=>{
  for(const w of [[1,1,1],[1,-1,0],[.5,.5,0],[-1,1,1],["1/3","1/3","1/3"]]){
    const a=weightedPoint(vertices,w),shift=[2,-3];
    const b=weightedPoint(vertices.map(row=>row.map((x,i)=>x+shift[i])),w);
    assert.deepEqual(b.point,a.point.map((x,i)=>x.add(a.sum.mul(shift[i]))));
    assert.equal(b.affine,a.sum.equals(1));
  }
  assert.equal(weightedPoint(vertices,[-1,1,1]).convex,false);
  assert.equal(weightedPoint(vertices,[0,.5,.5]).convex,true);
  assert.throws(()=>weightedPoint(vertices,[1,0]));
});
test("All three medians split exactly at the equal-weight point in 2D and 3D",()=>{
  const base=triangleFrame(...vertices);
  assert.deepEqual(base.centroid.map(String),["2","1"]);
  assert.deepEqual(base.midpoints.map(x=>x.map(String)),[["3","3/2"],["0","3/2"],["3","0"]]);
  assert.ok(base.area2.equals(81));
  for(const points of [vertices,[[1,-2,7],[3,4,0],[0,-1,"5/7"]],[[0,3],[6,0],[0,0]]]){
    const T=triangleFrame(...points);
    for(const [i,p] of points.entries()){
      const q=weightedPoint([p,T.midpoints[i]],["1/3","2/3"]).point;
      assert.deepEqual(T.centroid,q);
    }
    for(const w of [[-1,2,0],[1,0,0],["-2/7","3/7","6/7"]])
      assert.deepEqual(T.weights(T.at(w)),w.map(rational));
    assert.throws(()=>T.at([0,0,0]));
  }
  const T=triangleFrame([0,0,1],[1,0,1],[0,1,1]);
  assert.equal(T.weights([0,0,2]),null);
  assert.throws(()=>T.weights([1,1]));
  assert.throws(()=>triangleFrame([1,1],[2,2],[4,4]));
});
