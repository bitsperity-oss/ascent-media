import test from "node:test";
import assert from "node:assert/strict";
import { inspect } from "../models/inspect.js";
import { contacts } from "../models/thales.js";
test("Testing incidences on a replay accepts reversed lines and either order of the contacts",()=>{
  const base={A:[260,200],B:[470,200]},r=126;
  const [u,v]=contacts(base.A,r,base.B);
  const helper=[["line","B","A"],["mid","AB"],["cross",1,0],["circle","C","B"],["radius","A",3],["cross",3,2]];
  const one=inspect(base,[...helper,["line","D","B"]],42);
  assert.ok(one.line(base.B,base.A));
  assert.ok(one.circle(base.A,r)&&one.circle([365,200],105));
  assert.ok(one.point(u)&&one.point(v));
  assert.notEqual(one.tangent(base.A,r,u,base.B),one.tangent(base.A,r,v,base.B));
  const two=inspect(base,[...helper,["line","B","D"],["line","E","B"]],42);
  for(const q of [u,v]){
    assert.ok(two.tangent(base.A,r,q,base.B));
    assert.ok(!two.tangent(base.A,r+1,q,base.B));
    assert.ok(!two.tangent(base.A,r,q,base.A));
  }
});
test("A finite segment or a parallel line at the wrong point cannot count as a normal",()=>{
  const base={A:[0,0],B:[4,0]},mid=inspect(base,[["mid","AB"],["segment","A","B"]]);
  assert.ok(mid.normal(base.A,[2,0]));
  assert.ok(!mid.normal(base.A,base.B));
  assert.ok(!mid.line(base.A,base.B));
  assert.ok(!mid.point([2,0]));
});
