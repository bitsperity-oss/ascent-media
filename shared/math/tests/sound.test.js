import test from "node:test";
import assert from "node:assert/strict";
import { contacts } from "../stage/sound.js";
import { voices,soundImage } from "../audio/material.js";
import { takes,sampleRate } from "../audio/takes.js";
import { unpack } from "../audio/sample.js";
import { soundtrack } from "../audio/sync.js";

test("four short dry sounds fit into ten kilobytes of ADPCM",()=>{
  let total=0;
  for(const text of Object.values(takes)){
    const a=unpack(text);
    assert.deepEqual(unpack(text),a);
    assert.equal(a.length,2*atob(text).length);
    assert.ok(a.every(v=>Number.isFinite(v)&&Math.abs(v)<1));
    assert.ok(a[0]===0&&a.at(-1)===0);
    total+=a.length;
  }
  assert.equal(total,19692);
  assert.ok(total/2<10000&&total/sampleRate<1.1);
});

test("stereo images are finite and deterministic, bounded even before compression, with silent edges",()=>{
  const keys=new Set();
  for(const key of voices){
    const {rate,channels}=soundImage(key);
    assert.equal(channels.length,2);
    assert.equal(channels[0].length,channels[1].length);
    assert.deepEqual(channels,soundImage(key).channels);
    assert.notDeepEqual(channels[0],channels[1]);
    for(const lane of channels){
      let peak=0,power=0;
      for(const v of lane){peak=Math.max(peak,Math.abs(v));power+=v*v;}
      assert.ok(lane[0]===0&&lane.at(-1)===0,key);
      assert.ok(peak>.03&&peak<.82,key);
      assert.ok(power/lane.length>.000045&&power/lane.length<.004,key);
      assert.ok(lane.length>rate*.2&&lane.length<rate*6,key);
    }
    keys.add(channels[0].length+"-"+channels[0].reduce((n,v)=>n+v*v,0));
  }
  assert.equal(keys.size,voices.length);
  assert.throws(()=>soundImage("kein Ton"),RangeError);
});

test("the film clock schedules once, changes rate and leaves the skipped cues behind",()=>{
  const fired=[],cuts=[];
  const sound={ready:true,stop:layer=>cuts.push(layer),cue:(...args)=>fired.push(args)};
  const score=soundtrack(sound,[[0,"wing"],[.1,"tap",-.3,.35],[.4,"stone"],[.8,"wind"],[3,"drop"]]);
  score.update(0,false);
  assert.equal(fired.length,0);
  score.update(0,true);
  score.update(.03,true);
  assert.deepEqual(fired.map(v=>v[0]),["wing","tap"]);
  assert.deepEqual(fired[1][1],{delay:.1,pan:-.3,to:.35,level:.8,speed:1,layer:"film"});
  score.reset();
  score.update(.2,true,2);
  assert.equal(fired.at(-1)[0],"stone");
  assert.equal(fired.at(-1)[1].delay,.1);
  score.update(.28,true,.5);
  score.update(2.97,true,.5);
  assert.deepEqual(fired.map(v=>v[0]),["wing","tap","stone","drop"]);
  assert.equal(cuts.length,3);
  assert.ok(cuts.every(layer=>layer==="film"));
  sound.ready=false;
  score.update(.1,true);
  assert.equal(cuts.length,4);
  sound.ready=true;
  score.update(.8,true);
  score.update(.1,true);
  assert.deepEqual(fired.slice(-2).map(v=>v[0]),["wind","tap"]);
});

test("with sound blocked, disabled or in the background a lesson needs no Web Audio resources",()=>{
  let attempts=0,hidden=true;
  const sound=contacts({enabled:false,hidden:()=>hidden,create:()=>{attempts++;throw Error("blocked");}});
  sound.tap();
  sound.act("check");
  sound.toggle();
  assert.equal(attempts,0);
  hidden=false;
  assert.equal(sound.enable(),false);
  sound.act("check");
  assert.equal(sound.ready,false);
  assert.equal(attempts,1);
  sound.destroy();
});
