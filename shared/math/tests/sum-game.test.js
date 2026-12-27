import test from "node:test";
import assert from "node:assert/strict";
import { sums,allocation } from "../models/sum-game.js";
import { pairs,sum,series } from "../models/outcomes.js";
test("exhaustive check of all 2048 assignments, including fair non-parity games",()=>{
  assert.equal(allocation({2:"A",3:"B"}).open,33);
  let solutions=0;
  for(let i=0;i<2**sums.length;i++){
    const assignment=Object.fromEntries(sums.map((s,k)=>[s,i&(1<<k)?"A":"B"]));
    const game=allocation(assignment);
    const n=pairs().filter(pair=>assignment[sum(pair)]==="A").length;
    assert.equal(game.A,n);
    assert.equal(game.fair,n===18);
    if(game.fair)solutions++;
  }
  assert.ok(solutions>2);
});
test("the observed frequencies shown in the 7K worksheet can be reproduced",()=>{
  const counts=[713,714,715].map(seed=>{
    const data=series({space:["K","Z"],n:2000,seed,test:x=>x==="K"});
    return [20,200,2000].map(n=>data.samples[n-1].hits);
  });
  assert.deepEqual(counts,[[8,93,977],[11,100,1031],[12,93,1000]]);
  const data=series({n:60,seed:162,test:x=>x<=5});
  assert.equal(data.samples[11].hits,9);
  assert.equal(data.hits,46);
});
