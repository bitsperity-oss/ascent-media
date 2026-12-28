import test from "node:test";
import assert from "node:assert/strict";
import { readout } from "../view/readout.js";
import { axisChange,axisPartition } from "../models/axis-change.js";
test("Affine change of variable keeps the direction, even for two reversals",()=>{
  for(const k of [4,"-2/3",-2,1.5]){
    const s=axisChange(k,"1/7");
    assert.ok(s.inverse(s.map("0.2")).mul(5).equals(1));
    for(const [a,b] of [[0,1],[1,-1],[2,2]]){
      const r=s.interval(a,b);
      assert.ok(r.change.mul(s.coefficient).equals(b-a));
      assert.ok(r.change.equals(s.stretch(b-a)));
      assert.ok(r.width.n>=0n);
    }
  }
  const r=axisChange(-2,3).interval(0,1);
  assert.deepEqual([r.from,r.to,r.width,r.change].map(String),["3","1","2","-2"]);
  assert.throws(()=>axisChange(0));
});
test("Die beiden Bewegungsmarken erfüllen auch auf Zwischenbildern dieselbe Gleichung",()=>{
  for(const [k,b] of [[4,1],[-2,3]]){
    const map=axisChange(k,b),s=axisPartition(map,0,1,8);
    assert.ok(s.dx.mul(k).equals(s.du));
    for(let i=0;i<=4200;i++){
      const {x,u}=s.at(i/4200);
      assert.ok(map.inverse(u).equals(x));
      assert.ok(x.mul(1000).equals(Math.round(i*1000/4200)));
      assert.ok([x,u].every(v=>!readout(v,3).includes("≈")));
    }
    assert.throws(()=>s.at(1.1));
    assert.throws(()=>s.at(NaN));
    for(const args of [[1,1,2],[0,1,-1],[0,1,2,0]])assert.throws(()=>axisPartition(map,...args));
  }
  const {x,u}=axisPartition(axisChange(-2,3),0,1,8).at(13.6/14);
  assert.deepEqual([x,u].map(v=>readout(v,3)),["0,971","1,058"]);
  const thirds=axisPartition(axisChange("-2/3"),-1,2,7);
  assert.equal(readout(thirds.du,3,{name:"Δu"}),"Δu ≈ −0,286");
});
