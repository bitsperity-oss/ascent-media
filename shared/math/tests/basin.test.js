import test from "node:test";
import assert from "node:assert/strict";
import { basin } from "../models/basin.js";
import { storage } from "../models/storage.js";
import { Fraction } from "../core/numbers.js";
import { revolution } from "../models/revolution.js";
const close=(v,w)=>assert.ok(Math.abs(v-w)<1e-8,v+" ≠ "+w);
test("The water surface is the derivative of capacity with respect to depth",()=>{
  for(const kind of ["cone","cylinder"]){
    const b=basin(kind,3,12);
    close(b.fill(0).h,0);
    close(b.fill(1).r,3);
    for(let j=1;j<100;j++){
      const u=j/100,s=b.level(u),d=.00001;
      close(s.V,b.fill(s.volume).V);
      close(b.fill(s.volume).h,s.h);
      close(s.A,Math.PI*s.r**2);
      close(s.A,(b.level(u+d).V-b.level(u-d).V)/(2*d*b.H));
      close(s.V,revolution(kind,s.r,s.h).V);
    }
  }
});
test("From the gauge to the clock and back with an exact stock model",()=>{
  const b=basin("cone",6,12);
  for(const [v,h] of [[1/27,4],[8/27,8],[.125,6]])close(b.fill(v).h,h);
  const a=b.level(.5);
  assert.deepEqual([a.radius,a.area,a.volume],[.5,.25,.125]);
  const s=storage({rate:2,capacity:64});
  const amount=b.share(new Fraction(3,4),s.capacity);
  assert.ok(amount.equals(27));
  assert.equal(String(s.when(amount)),"27/2");
  assert.ok(s.limit.equals(32));
  for(let i=0;i<42;i++)close(b.fill(+s.at(i).stock/64).volume,Math.min(1,i/32));
  assert.throws(()=>basin("cone",-1,7));
  assert.throws(()=>basin("sphere",1,7));
  assert.throws(()=>b.fill(1.02));
  assert.throws(()=>b.level(NaN));
  assert.throws(()=>b.share(-1));
});
