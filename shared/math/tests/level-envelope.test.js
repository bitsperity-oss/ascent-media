import test from "node:test";
import assert from "node:assert/strict";
import { levelEnvelope } from "../models/level-envelope.js";
import { rational } from "../models/triple.js";

const fmt=({t,lo,hi})=>[t,lo,hi].map(String);
const pair=[{t:0,value:2},{t:2,value:2}];

test("The nearest reading controls the crest, including simultaneous errors at both ends",()=>{
  const E=levelEnvelope(pair.map(r=>({...r,error:".05"})),"3/10");
  assert.ok(E.valid);
  assert.deepEqual(E.vertices.map(fmt),[["0","39/20","41/20"],["1","33/20","47/20"],["2","39/20","41/20"]]);
  assert.deepEqual(fmt(E.peak),fmt(E.trough));
  assert.deepEqual(fmt(E.at("3/4")),["3/4","69/40","91/40"]);
  assert.deepEqual(fmt(E.cone(1,"3/4")),["3/4","63/40","97/40"]);
  assert.ok(levelEnvelope(pair,.4).peak.hi.equals(rational("2.4")));
});
test("A shifted peak and trough, a limiting straight segment and a conflict",()=>{
  const data=[{t:1,value:2},{t:4,value:3}];
  const E=levelEnvelope(data,1);
  assert.deepEqual(E.vertices.map(fmt),[["1","2","2"],["2","1","3"],["3","2","4"],["4","3","3"]]);
  assert.deepEqual(fmt(E.peak),["3","2","4"]);
  assert.deepEqual(fmt(E.trough),["2","1","3"]);
  const tight=levelEnvelope(data,"1/3");
  assert.ok(tight.valid);
  assert.equal(tight.vertices.length,2);
  assert.deepEqual(fmt(tight.at(2)),["2","7/3","7/3"]);
  const bad=levelEnvelope(data,"1/4");
  assert.equal(bad.valid,false);
  assert.deepEqual(fmt(bad.conflict),["1","9/4","2"]);
  assert.equal(bad.peak,null);
  assert.equal(bad.trough,null);
});
test("Every cone matters, even when a closer but less precise reading intervenes",()=>{
  const E=levelEnvelope([{t:-2,value:0},{t:-1,value:2,error:5},{t:1,value:2,error:.5},{t:4,value:2}],1);
  assert.ok(E.valid);
  assert.equal(String(E.at(-1).hi),"1");
  for(let j=-48;j<=96;j++){
    const t=rational(j).div(24),q=E.at(t);
    const cones=E.readings.map((_,i)=>E.cone(i,t));
    assert.ok(cones.some(c=>c.hi.equals(q.hi))&&cones.some(c=>c.lo.equals(q.lo)));
    for(const c of cones)assert.ok(c.hi.sub(q.hi).n>=0n&&c.lo.sub(q.lo).n<=0n);
    assert.ok(E.peak.hi.sub(q.hi).n>=0n&&E.trough.lo.sub(q.lo).n<=0n);
    const a=E.vertices.findLast(v=>v.t.sub(t).n<=0n),b=E.vertices.find(v=>v.t.sub(t).n>=0n);
    if(a!==b)for(const edge of ["hi","lo"]){
      const slope=b[edge].sub(a[edge]).div(b.t.sub(a.t));
      assert.ok(slope.equals(1)||slope.equals(-1));
      assert.ok(a[edge].add(slope.mul(t.sub(a.t))).equals(q[edge]));
    }
  }
});
test("Zero speed takes a common intersection. Invalid scales and extrapolation are rejected",()=>{
  const a={t:0,value:4,error:1},b={t:2,value:6,error:1};
  const E=levelEnvelope([a,b],0);
  assert.deepEqual(fmt(E.at(.5)),["1/2","5","5"]);
  assert.ok(!levelEnvelope([{...a,error:.99},b],0).valid);
  for(const rows of [[a],[b,a],[a,a],[a,{...b,error:-1}]])assert.throws(()=>levelEnvelope(rows,1));
  assert.throws(()=>levelEnvelope(pair,-1));
  assert.throws(()=>E.at(3));
  assert.throws(()=>E.cone(2,1));
});
