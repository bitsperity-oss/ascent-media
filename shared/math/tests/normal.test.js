import test from "node:test";
import assert from "node:assert/strict";
import { normal } from "../models/normal.js";
import { normalSample } from "../models/normal-sample.js";
import { classify } from "../models/classed-sample.js";

const near=(x,y,tol=2e-14)=>assert.ok(Math.abs(x-y)<=tol,""+x+" ≈ "+y);
test("direct interval masses at shifted scales and a single point",()=>{
  const X=normal(40,3),Y=normal(45,4),Z=normal();
  near(X.between(37,46),.8185946141203637);
  near(Y.between(40,48),.6677228739562765);
  near(normal(0,2).between(-.5,.5),.19741265136584743);
  near(X.height(43)*3,Z.height(1));
  assert.equal(X.standard(37),-1);
  assert.equal(X.raw(2),46);
  assert.equal(X.between(40,40),0);
  assert.equal(X.between(-Infinity,Infinity),1);
  assert.equal(X.cdf(40),.5);
  for(const z of [-8,-3,-1,0,.2,2,6]){
    near(X.tail(X.raw(z)),Z.cdf(-z));
    near(Z.cdf(z)+Z.tail(z),1);
  }
  for(const s of [0,-1,NaN,Infinity])assert.throws(()=>normal(0,s),RangeError);
  assert.throws(()=>X.between(2,1),RangeError);
  assert.throws(()=>X.height(NaN),RangeError);
  assert.throws(()=>X.quantile(2),RangeError);
});
test("tail mass survives tiny probabilities, short intervals and inversion",()=>{
  const z=normal();
  for(const [x,p] of [[1,.15865525393145707],[4,3.1671241833119965e-5],[8,6.220960574271819e-16],
    [15,3.6709661993128594e-51],[20,2.7536241186063314e-89]]){
    near(z.tail(x)/p,1,1e-12);
    near(z.quantile(p),-x,3e-13);
  }
  near(z.between(9,9.00001)/z.height(9.000005),.00001,1e-14);
  near(z.quantile(.975),1.959963984540054);
  near(z.quantile(.5),0);
  assert.equal(z.quantile(1),Infinity);
});
test("reproducible simulation and unequal-width classes each preserve total area",()=>{
  const a=normalSample(normal(),23);
  assert.deepEqual(normalSample(normal(),17),a.slice(0,17));
  const q=classify([0,1,2,2,6],[0,2,6]);
  assert.deepEqual(q.counts,[2,3]);
  assert.deepEqual(q.rows.map(r=>r.rank),[0,1,0,1,2]);
  assert.deepEqual(q.bars.map(b=>b.height),[.2,.15]);
  near(q.bars.reduce((s,b)=>s+b.height*b.width,0),1);
  assert.throws(()=>classify(a,[0,1]),RangeError);
  assert.throws(()=>classify([2],[0,2,2]),RangeError);
});
