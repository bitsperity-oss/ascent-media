import { wave,piLabel } from "../models/wave.js";
import { orbitPoint } from "../view/wave.js";
import { tau } from "../models/rotation.js";
import assert from "node:assert/strict";
import test from "node:test";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9);
test("Peaks, troughs, crossings and signs survive shifts and orientation changes",()=>{
  for(const a of [-2,1.5])for(const b of [3,-4,.5]){
    const f=wave(a,b,tau/12,1);
    near(f.value(f.high),f.max);near(f.value(f.low),f.min);
    near(f.value(f.up),1);near(f.value(f.down),1);
    assert.ok(f.value(f.up+.001)>1&&f.value(f.down+.001)<1);
    for(const x of f.points(-7,9,f.high))near(f.value(x),f.max);
  }
  const f=wave(-2,3,Math.PI/6,1);
  near(f.points(0,Math.PI,f.down)[0],Math.PI/6);
  assert.equal(piLabel(f.period),"2π/3");
  assert.equal(piLabel(-tau*3/8),"−3π/4");
  assert.deepEqual(wave(3,2).points(-Math.PI,Math.PI,0,Math.PI/2).map(piLabel),["−π","−π/2","0","π/2","π"]);
  assert.throws(()=>wave(1,0));
});
test("A screen radius uses signed sine and cosine coordinates",()=>{
  for(const x of [-tau,1,-1.23,Math.PI,5.4]){
    const [u,v]=orbitPoint([200,150],90,x);
    near((u-200)/90,wave(1,1,-tau/4).value(x));
    near((150-v)/90,wave().value(x));
  }
});
