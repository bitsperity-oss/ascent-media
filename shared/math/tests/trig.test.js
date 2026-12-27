import test from "node:test";
import assert from "node:assert/strict";
import { incline,ratios,slopeByLength } from "../models/trig.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10);
test("Similarity preserves acute ratios and the other angle exchanges sine and cosine",()=>{
  for(const [a,b] of [[4,3],[12,5],[.3,1],[5,2]]){
    const t=ratios(a,b),s=t.other();
    near(t.angle+s.angle,90);near(t.sine,s.cosine);
    near(t.sine**2+t.cosine**2,1);near(t.tangent,t.sine/t.cosine);
    near(t.tangent*s.tangent,1);
    for(const k of [.1,2.4,11])near(t.angle,ratios(a*k,b*k).angle);
  }
  assert.throws(()=>ratios(0,1));assert.throws(()=>ratios(1,0));
});
test("A signed hill angle round trips through length and the horizontal and vertical components",()=>{
  for(const angle of [-74,-12,0,12,30,89.999]){
    const s=slopeByLength(18,angle);
    near(incline(s.run,s.rise).angle,angle);
    near(s.distance,18);
  }
  const trip=slopeByLength(18,12);
  assert.deepEqual([trip.rise.toFixed(2),trip.run.toFixed(2)],["3.74","17.61"]);
  assert.throws(()=>slopeByLength(2,90));
});
