import test from "node:test";
import assert from "node:assert/strict";
import { vectorProducts,projectOnto,footOnLine } from "../models/vector-products.js";
import { spaceLine } from "../models/space-line.js";
import { equal3,inner,squared,mult } from "../models/triple.js";
import { spatialArc } from "../models/spatial-arc.js";
import { dotProduct } from "../models/plane.js";

test("Signs, projection versus coefficient, and Lagrange identity",()=>{
  for(const a of [[1,2,2],[4,1,0],[0,0,0],[-2,1.5,-3],["1/7",2,4]]){
    for(const b of [[3,4,0],[2,1,-2],[1,0,-1]]){
      const r=projectOnto(a,b);
      assert.ok(inner(r.remainder,b).equals(0));
      assert.ok(inner(r.normal,b).equals(0)&&inner(r.normal,a).equals(0));
      assert.ok(r.u2.equals(squared(r.projected).add(r.height2)));
      assert.ok(r.area2.equals(r.u2.mul(r.v2).sub(r.dot.mul(r.dot))));
      assert.ok(equal3(r.normal,mult(vectorProducts(b,a).normal,-1)));
      const s=projectOnto(a,mult(b,-2));
      assert.ok(s.coefficient.mul(-2).equals(r.coefficient));
      assert.ok(equal3(s.projected,r.projected));
      assert.ok(Math.abs(s.signedLength+r.signedLength)<1e-10);
    }
  }
  assert.equal(projectOnto([4,1,0],[3,4,0]).signedLength,3.2);
  assert.equal(vectorProducts([1,2,2],[2,1,-2]).angle,Math.PI/2);
  assert.equal(vectorProducts([-1,0,0],[2,0,0]).angle,Math.PI);
  assert.equal(vectorProducts([-1,0,0],[2,0,0]).acute,0);
  assert.equal(vectorProducts([0,0,0],[1,0,0]).angle,null);
  assert.throws(()=>projectOnto([1,2,3],[0,0,0]));
  const q=footOnLine([0,3,7],spaceLine([1,1,0],[2,0,0]));
  assert.equal(String(q.t),"-1/2");
  assert.ok(equal3(q.foot,[0,1,0])&&equal3(q.image,[0,-1,-7]));
  assert.ok(q.distance2.equals(53));
});

test("An arc remains in the span with equal angular steps, including the antipodal case",()=>{
  for(const b of [[0,2,0],[1,3,4],[-1,0,0],[1,0,0]]){
    const s=spatialArc([1,0,0],b,{towards:[0,1,0]});
    for(let i=0;i<20;i++){
      const v=s.at(i/20);
      assert.ok(Math.abs(Math.hypot(...v)-1)<1e-12);
      assert.ok(Math.abs(dotProduct(v,s.at((i+1)/20))-Math.cos(s.angle/20))<1e-12);
      assert.ok(Math.abs(v[1]*b[2]-v[2]*b[1])<1e-12);
    }
  }
  assert.throws(()=>spatialArc([1,0,0],[-1,0,0]));
  assert.throws(()=>spatialArc([0,0,0],[1,2,3]));
});
