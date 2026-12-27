import test from "node:test";
import assert from "node:assert/strict";
import { scoreProcedure,scoreCoverage } from "../models/wilson.js";
import { binomialLaw } from "../models/bernoulli.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-12,[x,y].join(" ≠ "));

test("Wilson inversion retains candidate p inside the standard error",()=>{
  const P=scoreProcedure(100),interval=P.interval(80);
  near(P.predict(.8).lo,.7216);near(P.predict(.8).hi,.8784);
  near(interval.lo,.7111690380734976);near(interval.hi,.8666340774409013);
  near(interval.center,.7889015577571994);
  assert.notEqual(interval.center,.8);
  assert.ok(P.estimate(1e-12).lo>0);
  assert.equal(P.interval(0).lo,0);assert.equal(P.interval(100).hi,1);
  assert.equal(P.predict(0).se,0);
  assert.ok(P.predict(.99).hi>1);
  for(const n of [1,3,20,51,100,253]){
    const p=scoreProcedure(n);
    for(let k=0;k<=n;k++){
      const a=p.interval(k),b=p.interval(n-k);
      assert.ok(0<=a.lo&&a.lo<=a.h&&a.h<=a.hi&&a.hi<=1);
      near(a.lo,1-b.hi);near(a.hi,1-b.lo);
      near(a.center-a.half,a.lo);near(a.center+a.half,a.hi);
      near(a.cost(a.lo),0);near(a.cost(a.hi),0);
      near(p.predict(a.lo).hi,a.h);near(p.predict(a.hi).lo,a.h);
    }
  }
  assert.throws(()=>P.interval(1.5));
  for(const v of [-1,1.01,NaN,Infinity]){
    assert.throws(()=>P.estimate(v));assert.throws(()=>P.predict(v));
  }
  assert.throws(()=>scoreProcedure(0));assert.throws(()=>scoreProcedure(1,0));
});
test("Actual coverage counts exact binomial events, including endpoint ties",()=>{
  for(const p of [0,.03,.24,.5,.75,.8,.99,1]){
    const law=binomialLaw(100,p),c=scoreCoverage(law),P=scoreProcedure(100);
    const inside=law.groups.filter(({k})=>{
      const {lo,hi}=P.interval(k);
      return lo<=p&&p<=hi;
    }).map(g=>g.k);
    assert.deepEqual(inside,c.hits);
    assert.ok(c.mass.equals(law.through(c.hi).sub(law.through(c.lo-1))));
    if(p===.8){
      assert.deepEqual([c.lo,c.hi],[73,87]);
      near(c.mass.number(),.9405196171395281);
    }
    if(p===.75)near(c.mass.number(),.951294814244816);
    if(p===0||p===1)assert.ok(c.mass.equals(1));
  }
  const law=binomialLaw(1,.5);
  assert.deepEqual(scoreCoverage(law,1).hits,[0,1]);
  const empty=scoreCoverage(law,"0.999999999");
  assert.deepEqual([empty.lo,empty.hi],[null,null]);assert.ok(empty.mass.equals(0));
  assert.throws(()=>scoreCoverage(binomialLaw(0,.5)));
  assert.throws(()=>scoreCoverage(law,0));
});
