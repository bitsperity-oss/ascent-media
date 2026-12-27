import test from "node:test";
import assert from "node:assert/strict";
import { sluice } from "../models/sluice.js";
test("Flux parametrisation inverts both narrowing and widening passages",()=>{
  const s=sluice([[0,4],[2,4],[6,1],[9,1],[11,4]]);
  assert.equal(s.area,52);
  for(let i=0;i<=220;i++){
    const [x,y]=s.at(s.swept(i/20),.5);
    assert.ok(Math.abs(x-i/20)<1e-10);
    assert.ok(y>=.499999&&y<2.00001);
  }
  assert.deepEqual(s.at(-8,1),[-1,4]);assert.deepEqual(s.at(60,-1),[12,-4]);
  assert.equal(s.at(2)[0],.25);assert.equal(s.at(s.swept(6)+2)[0],7);
  assert.throws(()=>sluice([[0,0],[1,1]]));
});
