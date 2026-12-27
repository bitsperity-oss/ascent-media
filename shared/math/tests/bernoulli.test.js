import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { binomialLaw,patterns,successGroup } from "../models/bernoulli.js";
import { binomial } from "../models/chance.js";

test("Every seed pattern inhabits exactly one group, ranks are dense",()=>{
  for(let n=0;n<10;n++){
    const paths=patterns(n);
    assert.equal(new Set(paths.map(r=>r.bits.join(""))).size,2**n);
    for(const g of binomialLaw(n,new Q(3,4)).groups){
      const rows=paths.filter(r=>r.k===g.k);
      assert.equal(BigInt(rows.length),g.count);
      rows.forEach(({rank},i)=>assert.equal(rank,i));
      assert.ok(g.mass.equals(g.path.mul(rows.length)));
    }
  }
  assert.throws(()=>patterns(13));
});
test("Mass, both inclusive tails and moments agree with independent constructions",()=>{
  for(const [n,p] of [[0,0],[4,1],[4,0],[5,.5],[6,.7],[10,.2],[18,.7],[30,.05]]){
    const law=binomialLaw(n,p),num=binomial(n,p),q=Q.decimal(p);
    for(const [k,g] of law.groups.entries()){
      assert.ok(Math.abs(g.mass.number()-num[k])<1e-14);
      assert.ok(law.from(k).add(law.through(k-1)).equals(1));
      assert.ok(law.through(k).sub(law.through(k-1)).equals(g.mass));
    }
    assert.ok(law.mean.equals(q.mul(n))&&law.variance.equals(q.mul(n).mul(new Q(1).sub(q))));
    assert.ok(law.from(n+1).equals(0)&&law.through(-1).equals(0));
  }
  assert.deepEqual(binomialLaw(5,.5).modes,[2,3]);
  assert.ok(successGroup(6,.7,4).mass.equals(Q.decimal(".324135")));
  assert.throws(()=>successGroup(5,1.1,2));assert.throws(()=>successGroup(5,.7,6));
});
