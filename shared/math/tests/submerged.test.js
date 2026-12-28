import test from "node:test";
import assert from "node:assert/strict";
import {aquarium} from "../models/aquarium.js";
import {sectionSolid,immersion} from "../models/submerged.js";
import {riverStone} from "../models/river-stone.js";

const stone=riverStone(),tank=aquarium(6,5,10),wide=aquarium(9,5,10);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,x+" ≠ "+y);

test("the visible sections integrate to the displaced volume, also for a partial slice",()=>{
  const n=4200,step=stone.height/n;
  let sum=0;
  for(let i=0;i<n;i++){
    const {offset,rx,rz}=stone.section((i+.5)*step);
    assert.ok(Math.abs(offset)+rx<tank.width/2&&rz<tank.depth/2);
    sum+=Math.PI*rx*rz*step;
    near(stone.below((i+1)*step),sum);
  }
  near(sum,45);
  near(stone.below(-10),0);near(stone.below(12),45);
  assert.throws(()=>stone.section(-.001),RangeError);
  const cylinder=sectionSolid(5,20,[[0,1],[1,1]]);
  for(let i=0;i<=100;i++)near(cylinder.below(i/20),i/5);
});
test("the moving level preserves the water at every depth, including the first contact and the rim",()=>{
  for(const vessel of [tank,wide]){
    const area=vessel.floor.number(),max=vessel.volume.number();
    for(const water of [0,5,150,180,max-20,max]){
      let last=0;
      for(let i=1100;i>=0;i--){
        const bottom=i/100;
        const {level,reading,displaced,spill,remaining,covered}=immersion(vessel,stone,bottom,water);
        near(level*area,reading);
        near(remaining+spill,water);
        near(reading,remaining+stone.below(level-bottom));
        assert.ok(level>=0&&level<=vessel.height+1e-12);
        assert.ok(displaced>=last-1e-12&&displaced<=stone.volume+1e-12);
        if(spill>0)near(level,vessel.height);
        if(covered)near(displaced,stone.volume);
        if(bottom>=water/area)near(displaced,0);
        last=displaced;
      }
    }
  }
});
test("same pebble, different rises and a separately measured spill",()=>{
  for(const vessel of [tank,wide]){
    const {reading,level,covered}=immersion(vessel,stone,.35,180);
    assert.ok(covered);
    near(reading,225);
    near(level-180/vessel.floor.number(),vessel===tank?1.5:1);
  }
  const submerged=immersion(tank,stone,.35,280);
  near(submerged.reading,300);
  near(submerged.spill,25);
  near(immersion(tank,stone,11,submerged.remaining).reading,255);
});
test("the vessel and the profile have to fit",()=>{
  for(const args of [[0,2,[[0,1],[1,1]]],[2,1,[[0,0],[1,0]]],[1,1,[[0,1],[.5,2],[.4,1],[1,1]]],[2,3,[[0,-1],[1,1]]]])
    assert.throws(()=>sectionSolid(...args),RangeError);
  for(const args of [[tank,stone,-.1,120],[tank,stone,0,-1],[tank,stone,1,301],[aquarium(4,4,10),stone,1,110]])
    assert.throws(()=>immersion(...args),RangeError);
});
