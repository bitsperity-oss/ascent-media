import test from "node:test";
import assert from "node:assert/strict";
import { urn } from "../models/urn.js";
import { Fraction } from "../core/numbers.js";
import { pairs } from "../models/outcomes.js";
test("Replacement changes both support and weights, with unreduced ratios kept for the drawing",()=>{
  const counts={R:2,W:1},withBack=urn(counts,2,{replace:true}),without=urn(counts);
  assert.deepEqual(withBack.leaves.map(x=>x.path.join("")),["RR","RW","WR","WW"]);
  assert.deepEqual(without.leaves.map(x=>x.path.join("")),["RR","RW","WR"]);
  assert.deepEqual(without.leaves.map(x=>x.mass.toString()),["1/3","1/3","1/3"]);
  assert.deepEqual(without.leaves[2].ratio,[2,2]);
  assert.deepEqual(counts,{R:2,W:1});
  assert.equal(urn({R:4,G:3}).event(([a,b])=>a!==b).toString(),"4/7");
  assert.equal(urn({D:2,H:3}).event(([a,b])=>a===b&&b==="D").toString(),"1/10");
  assert.equal(urn({H:3,D:1},2,{replace:true}).event(([a,b])=>a===b).toString(),"5/8");
});
test("Each conditional split conserves mass, including a forced last draw",()=>{
  for(const replace of [false,true])for(const x of [1,2,3])for(const y of [2,3]){
    const model=urn({X:x,Y:y,Z:0},3,{replace});
    for(const n of model.nodes.filter(node=>node.branches.length)){
      const sum=f=>n.branches.reduce((a,b)=>a.add(f(b)),new Fraction(0));
      assert.ok(sum(q=>q.chance).equals(1));
      assert.ok(sum(q=>q.mass).equals(n.mass));
    }
    assert.ok(model.event(()=>true).equals(1));
  }
  assert.throws(()=>urn({x:1}),RangeError);
  assert.throws(()=>urn({x:1.5}),RangeError);
  assert.throws(()=>urn({x:0},1),RangeError);
});
test("The aggregated tree agrees with all 36 ordered dice pairs",()=>{
  const tree=urn({hit:1,miss:5},2,{replace:true});
  for(const threshold of [1,2]){
    const n=pairs().filter(d=>d.filter(x=>x===6).length>=threshold).length;
    assert.ok(tree.event(d=>d.filter(x=>x==="hit").length>=threshold).equals(new Fraction(n,36)));
  }
});
