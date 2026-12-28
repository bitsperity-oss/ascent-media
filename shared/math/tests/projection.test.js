import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { binomialLaw,successGroup } from "../models/bernoulli.js";
import { binomial } from "../models/chance.js";

test("exact small tail probabilities still project to finite plot coordinates",()=>{
  const law=binomialLaw(256,.01);
  const reference=binomial(256,.01);
  assert.equal(law.groups[0].mass.toString(),99n**256n+"/"+100n**256n);
  assert.ok(Math.abs(law.groups[0].mass.number()-.0763149839065938)<1e-15);
  for(const {k,mass} of law.groups){
    const value=mass.number();
    assert.ok(Number.isFinite(value)&&value>=0&&value<=1);
    assert.ok(Math.abs(value-reference[k])<1e-13);
    assert.ok(law.through(k).number()>=law.through(k-1).number());
    assert.ok(Math.abs(law.through(k).number()+law.from(k+1).number()-1)<1e-15);
  }
  assert.ok(Number.isFinite(successGroup(30,1/3,10).mass.number()));
  assert.equal(successGroup(1024,.5,0).mass.number(),2**-1024);
});

test("quotients round once, including ties on either side of one",()=>{
  for(const sign of [-1,1]){
    const f=(a,b)=>new Q(BigInt(sign)*a,b).number();
    const u=2n**53n;
    assert.equal(f(u+1n,u),sign);
    assert.equal(f(u+3n,u),sign*(1+2*Number.EPSILON));
    assert.equal(f(2n*u-1n,2n*u),sign);
    assert.equal(f(2n*u-3n,2n*u),sign*(1-Number.EPSILON));
    const big=10n**1537n;
    assert.equal(f(big-1n,3n*big),sign/3);
    assert.equal(f(3n*big-1n,big),sign*3);
  }
});

test("subnormal, halfway, overflow and signed underflow cases preserve IEEE rounding",()=>{
  const d=1n<<1075n;
  assert.equal(new Q(1n,d).number(),0);
  assert.equal(new Q(1n,d-1n).number(),Number.MIN_VALUE);
  assert.equal(new Q(-1n,d+1n).number(),-0);
  assert.equal(new Q(3n,d).number(),2*Number.MIN_VALUE);
  assert.equal(new Q(5n,d).number(),2*Number.MIN_VALUE);
  assert.equal(new Q((1n<<52n)-1n,d/2n).number(),2**-1022-Number.MIN_VALUE);
  const edge=(1n<<1024n)-(1n<<970n);
  assert.equal(new Q(edge-1n).number(),Number.MAX_VALUE);
  assert.equal(new Q(edge).number(),Infinity);
  assert.equal(new Q(-edge).number(),-Infinity);
  assert.equal(new Q(1n<<4000n).number(),Infinity);
  assert.equal(new Q(-1n,1n<<4000n).number(),-0);
});
