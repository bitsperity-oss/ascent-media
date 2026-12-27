import test from "node:test";
import assert from "node:assert/strict";
import { flightRig,waterImage,contact,overWater } from "../models/dragonfly-flight.js";
import { dotProduct,distance } from "../models/plane.js";

test("The four hinged wings stay rigid through the stroke and clear the water at contact",()=>{
  for(let i=0;i<94;i++){
    const rig=flightRig([0,0,0],{phase:i/9});
    for(const d of [-1,1])for(const hind of [true,false]){
      const {at,base,chord,span}=rig.wing(d,hind);
      assert.ok(Math.abs(dotProduct(chord,span))<1e-10);
      assert.ok(Math.abs(distance(base,at(1,0))-1)<1e-10);
      for(const s of [0,1.13])for(const t of [-.22,.22]){
        const q=at(s,t),image=waterImage(q);
        assert.ok(q[2]>0);
        assert.ok(Math.abs(distance(base,q)-distance(waterImage(base),image))<1e-10);
        assert.deepEqual(waterImage(image),q);
      }
    }
  }
});
test("The tail meets its image exactly at the start of the first ring",()=>{
  for(const calm of [false,true])for(let i=0;i<=710;i++){
    const t=i/10,{tail,mirror,foot,ring}=overWater(t,calm);
    assert.ok(tail[2]>=0);
    assert.equal(tail[2]===0,t===contact);
    assert.equal(ring===null,t<contact);
    assert.equal(distance(mirror,foot),distance(tail,foot));
    assert.equal(distance(tail,mirror),2*tail[2]);
  }
});
