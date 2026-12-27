import test from "node:test";
import assert from "node:assert/strict";
import { circles,lineCircle,circumcircle,trianglePosition,angleBisector } from "../models/loci.js";
import { polar,rad,incircle,crossing,foot } from "../models/geometry.js";
import { distance } from "../models/plane.js";

const A=[0,0],B=[7,0],near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
test("three sides give two, one or no points and only a proper pair gives a triangle",()=>{
  for(const p of circles(A,4,B,5).points){
    near(distance(A,p),4);near(distance(B,p),5);
  }
  assert.equal(circles(A,4,B,5).points.length,2);
  assert.deepEqual(circles(A,2,[5,0],3).points,[[2,0]]);
  assert.equal(circles(A,3,B,4).kind,"tangent");
  assert.equal(circles(A,12,B,5).kind,"tangent");
  assert.equal(circles(A,2,B,4).kind,"apart");
  assert.equal(circles(A,2,B,10).kind,"inside");
  assert.equal(circles(A,3,A,3).kind,"same");
  assert.equal(circles(A,4,A,3).kind,"inside");
});
test("side-side-angle can lead to two noncongruent triangles",()=>{
  const C=polar(A,6,rad(30));
  const n=r=>lineCircle(A,B,C,r,{ray:true}).length;
  assert.equal(n(2),0);assert.equal(n(3),1);assert.equal(n(4),2);assert.equal(n(7),1);
});
test("two different notions of equal distance produce the correct centers",()=>{
  assert.equal(circumcircle(A,B,[4,0]),null);
  for(const [C,where] of [[[2,5],"inside"],[[3,1],"outside"],[[0,3],"edge"]]){
    const o=circumcircle(A,B,C),q=incircle(A,B,C);
    assert.equal(trianglePosition(o.center,[A,B,C]),where);
    assert.equal(trianglePosition(o.center,[B,A,C]),where);
    const i=crossing(...angleBisector(B,A,C),...angleBisector(C,B,A));
    near(distance(i,q.center),0);
    for(const [a,b] of [[A,B],[B,C],[C,A]]){
      near(distance(o.center,a),o.radius);
      near(distance(i,foot(i,a,b)),q.radius);
    }
  }
});
