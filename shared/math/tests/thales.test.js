import { test } from "node:test";
import assert from "node:assert/strict";
import { diameter,contacts } from "../models/thales.js";
import { distance,dotProduct } from "../models/plane.js";
import { minus } from "../models/geometry.js";
test("the two collapsed triangles have no sight angle, both open arcs have right angles",()=>{
  for(const [a,b] of [[[6,2],[13,-1]],[[2,0],[2,11]],[[186,200],[574,200]]]){
    const locus=diameter(a,b);
    for(let i=-720;i<=720;i++){
      const s=locus.at(i);
      if(i%180===0){
        assert.ok(s.endpoint);
        assert.equal(s.sight,undefined);
      }else{
        assert.ok(Math.abs(s.sight-90)<1e-8);
        assert.ok(Math.abs(s.alpha+s.beta-90)<1e-8);
      }
    }
  }
  assert.throws(()=>diameter([1,1],[1,1]));
});
test("Thales construction returns two, one or no tangency points",()=>{
  const m=[0,0],p=[5,0],q=contacts(m,3,p);
  assert.equal(q.length,2);
  for(const t of q){
    assert.ok(Math.abs(distance(t,m)-3)<1e-10);
    assert.ok(Math.abs(distance(t,p)-4)<1e-10);
    assert.ok(Math.abs(dotProduct(minus(m,t),minus(p,t)))<1e-10);
  }
  assert.deepEqual(contacts(m,3,[3,0]),[[3,0]]);
  assert.deepEqual(contacts(m,3,[2,0]),[]);
});
