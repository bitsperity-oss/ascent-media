import test from "node:test";
import assert from "node:assert/strict";
import { layerProbe } from "../../../tools/math/layers.js";
import { inkHints } from "../../../tools/math/film-probe.js";

const {count,groups}=layerProbe();
test("only strong glyph pixels behind a later layer count, at half the original signal",()=>{
  const black=[0,0,0,255];
  const white=[255,255,255,255];
  const dark=[...black,...black,...white,...black];
  const light=[...white,80,80,80,255,...white,0,0,0,255];
  assert.deepEqual(count(dark,light,[0,255,4,160,8,255]),{lost:1,core:3});
  assert.deepEqual(count(dark,light,[4,161]),{lost:1,core:1});
  assert.throws(()=>count(dark,white,[]));
  assert.throws(()=>count(dark,light,[16,216]));
});

test("separate passes isolate overlapping or repeated labels",()=>{
  const a={left:0,top:0,right:10,bottom:10};
  const b={...a},c={...a,left:9,right:19},d={...a,left:10,right:20};
  const plan=groups([a,b,c,d]);
  assert.deepEqual(plan,[[a,d],[b],[c]]);
  assert.equal(plan[1][0],b);
});

test("report partial overpainting independently of the original contrast",()=>{
  const mark=(text,l,lost,core)=>({text,l,t:0,r:l+15,b:25,alpha:1,px:24,
    layers:{lost,core},contrast:{low:12,bold:false}});
  const shot=inkHints({ink:[mark("a",0,2,20),mark("b",20,1,1),mark("c",40,3,31)],w:90,h:60,ratio:1,t:10});
  assert.equal(shot.traced,3);
  assert.deepEqual(shot.faint,[]);
  assert.deepEqual(shot.covered,[{text:"a",lost:2,core:20}]);
});
