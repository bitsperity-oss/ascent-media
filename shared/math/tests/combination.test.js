import test from "node:test";
import assert from "node:assert/strict";
import { combine,coefficients } from "../models/combination.js";
import { equal3 } from "../models/triple.js";

test("An exact shadow match can still miss in space",()=>{
  const u=[2,1,0],v=[1,2,1],w=[5,4,1];
  const s=coefficients(u,v,w);
  assert.equal(s.rank,2);assert.equal(s.kind,"point");
  assert.ok(s.a.equals(2)&&s.b.equals(1)&&equal3(combine(u,v,s.a,s.b),w));
  const e=coefficients(u,v,[5,4,2]);
  assert.equal(e.kind,"empty");assert.equal(e.witness.axis,2);
  assert.ok(e.witness.error.equals(-1));
  assert.equal(coefficients([2,0,0],[1,0,2],[2,1,0]).kind,"empty");
  assert.equal(coefficients([0,2,0],[0,1,2],[0,1,0]).kind,"point");
});
test("A free parameter is retained, rank and consistency vary independently",()=>{
  const z=[0,0,0],u=[1,1,0];
  for(const [a,b,v,kind,rank] of [[z,z,z,"plane",0],[z,z,u,"empty",0],[u,z,z,"line",1],
    [u,u,[2,2,0],"line",1],[u,u,[2,1,0],"empty",1],[z,u,[0,0,1],"empty",1]]){
    const r=coefficients(a,b,v);
    assert.equal(r.rank,rank);assert.equal(r.kind,kind);
  }
});
