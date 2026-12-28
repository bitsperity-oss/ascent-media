import test from "node:test";
import assert from "node:assert/strict";
import { rollCircle } from "../models/roll-circle.js";

test("Berührbogen und Spur sind gleich lang, die Marke steigt und kehrt zurück",()=>{
  for(const r of [0.2,1,78,129]){
    const x0=61,y0=247;
    for(let i=0;i<=120;i++){
      const u=i/120,v=rollCircle(r,u,x0,y0);
      assert.ok(Math.abs((v.x-x0)-2*Math.PI*r*u)<1e-10);
      assert.ok(Math.abs(Math.hypot(v.mark[0]-v.x,v.mark[1]-v.y)-r)<1e-10);
      assert.deepEqual(v.contact,[v.x,y0]);
      assert.equal(Math.abs(v.mark[1]-y0)<1e-12,i===0||i===120);
      if(i===60)assert.ok(Math.abs(y0-v.mark[1]-2*r)<1e-10);
    }
    // Instantaneous velocity of the point in contact with the ground is zero.
    const delta=rollCircle(r,1e-5,x0,y0).mark[0]-x0;
    assert.ok(Math.abs(delta)<1e-11);
  }
  for(const args of [[0,0],[-1,.3],[3,1.01],[3,".25"],[2,0,Infinity,7]])
    assert.throws(()=>rollCircle(...args),RangeError);
});
