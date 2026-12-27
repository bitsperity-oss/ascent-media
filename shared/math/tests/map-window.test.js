import test from "node:test";
import assert from "node:assert/strict";
import { mapFlight } from "../models/map-flight.js";
import { showMap,mapTile } from "../view/map-layers.js";
import { mapWindow,mapTiles } from "../models/map-window.js";

test("doubling both lengths quadruples the area, keeping the house centred",()=>{
  const map=mapWindow([4.5,2.5]);
  for(let k=1;k<=6;k++){
    const a=map(k-1),b=map(k);
    assert.equal(b.width,2*a.width);
    assert.equal(b.height,2*a.height);
    assert.equal(b.area,4*a.area);
    assert.deepEqual(b.at(a.world([0,1])),[.25,.75]);
    assert.deepEqual(b.at(a.world([1,0])),[.75,.25]);
    assert.deepEqual(b.at([0,0]),[.5,.5]);
  }
  assert.equal(map(6).area,288*160);
  assert.throws(()=>mapWindow([1,0]),RangeError);
  assert.throws(()=>map(NaN),RangeError);
});

test("neighbouring map resolutions agree on every landmark during a reverse flight",()=>{
  const margin=1.16;
  for(const zoom of [1.1,2,3]){
    const map=mapWindow([4.5,2.5],zoom);
    for(let i=1500;i>=0;i--){
      const z=i/250;
      const pieces=mapTiles(z,6,zoom,margin);
      assert.equal(pieces[0].alpha,1);
      for(const {key,size,alpha} of pieces){
        assert.ok(size>=1-1e-12&&alpha>=0&&alpha<=1);
        // Where a landmark two metres to the east lands in the visible frame.
        const x=2/(map(key).width*margin)*size;
        assert.ok(Math.abs(x-2/map(z).width)<1e-12);
      }
    }
  }
  assert.throws(()=>mapTiles(6.1,6),RangeError);
  assert.throws(()=>mapTiles(.5,6,2,Infinity),RangeError);
});

test("a missing tile never erases an existing map or advances the clock",()=>{
  const journey=mapFlight(0,{last:6});
  const ready=new Set([0]);
  journey.go(6);
  assert.deepEqual(journey.order(),[0,1,2,3,4,5,6]);
  const step=()=>journey.step(20,k=>ready.has(k));
  assert.deepEqual(step(),{level:0,need:[1],ready:false});
  assert.deepEqual(step(),{level:0,need:[1],ready:false});
  ready.add(1);
  const a=step();
  assert.ok(a.level>0&&a.level<.01);
  const camera=mapWindow([4.5,2.5]);
  assert.equal(showMap(null,900,500,camera(.5),()=>undefined,{last:6}),false);
  assert.throws(()=>mapTile(camera,()=>{},3,{resolution:0}),RangeError);
});

test("rapid reversals, direct jumps and reduced motion keep a consistent scale",()=>{
  const journey=mapFlight(0,{last:6});
  const step=dt=>journey.step(dt,()=>true);
  journey.go(6);
  const first=step(600);
  assert.ok(first.level>1&&first.level<3);
  journey.go(0);
  assert.equal(step(0).level,first.level);
  assert.ok(step(200).level<first.level);
  assert.equal(step(2000).level,0);
  journey.go(6,true);
  assert.deepEqual(step(0),{level:6,ready:true,need:[]});
  journey.go(0);
  assert.deepEqual(journey.order(),[6,5,4,3,2,1,0]);
  assert.throws(()=>journey.go(7),RangeError);
});
