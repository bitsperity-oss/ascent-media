import test from "node:test";
import assert from "node:assert/strict";
import { cargoCrossings } from "../models/cargo-crossings.js";

test("Every kit is on exactly one bank or aboard, including at the landings",()=>{
  for(const count of [1,20,21,39,40,41,97]){
    const p=cargoCrossings(count,240,5000,7);
    assert.equal(p.trips,Math.ceil(count/20));
    assert.equal(p.duration,(2*p.trips-1)*7);
    for(let i=0;i<=p.duration*10;i++){
      const s=p.at(i/10);
      assert.equal(s.waiting+s.aboard+s.delivered,count);
      assert.ok(s.aboard*240<=5000&&s.waiting>=0);
      assert.ok(s.position>=0&&s.position<=1);
      if(s.back)assert.equal(s.aboard,0);
    }
    const last=p.at(p.duration);
    assert.equal(last.position,1);
    assert.equal(last.delivered,count);
    assert.equal(last.aboard,0);
  }
  const p=cargoCrossings(21,240,5000,7);
  assert.equal(p.at(7).delivered,20);
  assert.equal(p.at(14).aboard,1);
  assert.equal(p.at(20).delivered,20);
  assert.equal(p.at(21).delivered,21);
  assert.throws(()=>cargoCrossings(20,301,300,3));
});
